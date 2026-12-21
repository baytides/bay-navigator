/**
 * Live Bay Area conditions — air quality, weather, and sports.
 *
 * These come from Azure Blob rather than the site, because the syncs that
 * produce them publish straight to blob and never commit. That makes them the
 * freshest thing Carl can offer: air quality is regenerated continuously, and
 * "is it safe to be outside in Oakland today" is a question with real stakes for
 * someone with asthma, working outdoors, or sleeping rough during a smoke event.
 *
 * Blob is also not behind Cloudflare, so unlike the site data these need no
 * fallback chain — see sources.mjs for why that matters.
 */

import { fetchJSON } from './sources.mjs';

export const BLOB_BASE = (
  process.env.CARL_CONDITIONS_BASE || 'https://baytidesstorage.blob.core.windows.net/api-data'
).replace(/\/+$/, '');

/**
 * Per-feed cache lifetimes, deliberately not one number.
 *
 * A single TTL forces a bad trade: short enough for air quality means
 * needlessly re-fetching the forecast, and long enough for the forecast means
 * stale air quality. They are weighted opposite to their size, which is why
 * splitting them wins twice.
 *
 *   air-quality (37 KB)  — smallest payload, fastest to change, and the one
 *                          with real stakes. During a wildfire, an hour-old AQI
 *                          is worse than no AQI. Stays short.
 *   weather     (167 KB) — largest payload by far, and a 3-day forecast does
 *                          not meaningfully change within an hour. Longest
 *                          practical TTL, which is where most of the saving is.
 *   sports      (67 KB)  — records move after games, not minutes. Hours is fine.
 *
 * Together these cut worst-case fetch volume by roughly 70% versus a flat 15
 * minutes, without making the safety-critical feed any staler.
 *
 * CARL_CONDITIONS_TTL_MS overrides all three, for anyone who wants one knob.
 */
const TTL_OVERRIDE = Number(process.env.CARL_CONDITIONS_TTL_MS) || null;
const TTL_MS = {
  'air-quality': 15 * 60 * 1000, // 15 min
  'weather-forecast': 60 * 60 * 1000, // 1 hour
  'sports-data': 6 * 60 * 60 * 1000, // 6 hours
};
const DEFAULT_TTL_MS = 30 * 60 * 1000;

export function ttlFor(name) {
  return TTL_OVERRIDE || TTL_MS[name] || DEFAULT_TTL_MS;
}

const cache = new Map(); // name -> { at, value }

async function load(name) {
  const hit = cache.get(name);
  if (hit && Date.now() - hit.at < ttlFor(name)) return hit.value;

  try {
    const value = await fetchJSON(`${BLOB_BASE}/${name}.json`);
    cache.set(name, { at: Date.now(), value });
    return value;
  } catch (err) {
    // Serve a stale copy rather than nothing. A forecast from earlier today
    // still answers the question; an error does not. The caller surfaces the
    // feed's own `generated` timestamp, so staleness stays visible.
    if (hit) return hit.value;
    throw err;
  }
}

/** Case-insensitive, punctuation-tolerant city match. */
function normalize(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
}

function findCity(cities, query) {
  const want = normalize(query);
  if (!want) return null;
  return (
    cities.find((c) => normalize(c.name) === want) ||
    cities.find((c) => normalize(c.name).startsWith(want)) ||
    cities.find((c) => normalize(c.name).includes(want)) ||
    null
  );
}

/**
 * US AQI bands, with the guidance that actually matters to someone deciding
 * whether to go outside. Deliberately plain-language: the official category
 * names ("Unhealthy for Sensitive Groups") do not tell a person what to do.
 */
function aqiAdvice(aqi) {
  if (aqi == null || Number.isNaN(aqi))
    return { label: 'Unknown', advice: 'No reading available.' };
  if (aqi <= 50) return { label: 'Good', advice: 'Fine to be outside.' };
  if (aqi <= 100)
    return {
      label: 'Moderate',
      advice: 'Fine for most people. If you have asthma or heart or lung problems, take it easy.',
    };
  if (aqi <= 150)
    return {
      label: 'Unhealthy for sensitive groups',
      advice:
        'Children, older adults, pregnant people, and anyone with asthma or heart or lung problems should limit time outdoors.',
    };
  if (aqi <= 200)
    return {
      label: 'Unhealthy',
      advice:
        'Everyone should limit time outdoors. Sensitive groups should stay inside. Clean-air centers may open — call 2-1-1 to ask.',
    };
  if (aqi <= 300)
    return {
      label: 'Very unhealthy',
      advice:
        'Stay indoors with windows closed if you can. Call 2-1-1 to ask about clean-air centers and respite locations.',
    };
  return {
    label: 'Hazardous',
    advice: 'Stay indoors. This is an emergency for anyone without shelter — call 2-1-1.',
  };
}

/**
 * Air quality and forecast for one city, as data.
 * Throws only when both feeds are unreachable.
 */
export async function conditionsData(city) {
  const [air, weather] = await Promise.all([
    load('air-quality').catch(() => null),
    load('weather-forecast').catch(() => null),
  ]);

  if (!air && !weather) {
    throw new Error('Neither the air-quality nor weather feed is reachable');
  }

  const airCity = air && findCity(air.cities || [], city);
  const wxCity = weather && findCity(weather.cities || [], city);

  if (!airCity && !wxCity) {
    const known = (air?.cities || weather?.cities || []).map((c) => c.name);
    return { found: false, query: city, coveredCities: known };
  }

  // Feeds occasionally omit a field; NaN must never reach a client as a number.
  const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? Math.round(v) : null);
  const days = (wxCity?.daily || []).slice(0, 3).map((d) => ({
    date: String(d.date || ''),
    description: String(d.description || ''),
    lowF: num(d.low),
    highF: num(d.high),
    precipProbability: num(d.precipProbability),
  }));

  // Heat and cold are the two conditions that most often need a referral.
  const high = wxCity?.daily?.[0]?.high;
  const low = wxCity?.daily?.[0]?.low;
  const alert = high != null && high >= 95 ? 'heat' : low != null && low <= 40 ? 'cold' : null;

  const c = wxCity?.current;
  return {
    found: true,
    city: airCity?.name || wxCity?.name,
    airQuality: airCity ? { aqi: num(airCity.aqi), ...aqiAdvice(airCity.aqi) } : null,
    current: c
      ? {
          temperatureF: num(c.temperature),
          description: String(c.description || ''),
          windMph: num(c.windSpeed),
          humidity: num(c.humidity),
        }
      : null,
    forecast: days,
    alert,
    generated: air?.generated || weather?.generated || null,
    source: 'Open-Meteo',
  };
}

/** Render conditionsData() as text an assistant can read aloud. */
export function renderConditions(d) {
  if (!d.found) {
    const known = d.coveredCities || [];
    return [
      `No readings for "${d.query}".`,
      '',
      known.length
        ? `Covered cities include: ${known.slice(0, 25).join(', ')}${known.length > 25 ? `, and ${known.length - 25} more` : ''}.`
        : '',
      'Readings from a nearby city are not a substitute: smoke and inversion layers vary block to block.',
    ]
      .filter(Boolean)
      .join('\n');
  }

  const lines = [`# Conditions in ${d.city}`, ''];
  if (d.airQuality) {
    lines.push(
      `**Air quality:** AQI ${d.airQuality.aqi}, ${d.airQuality.label}`,
      d.airQuality.advice,
      ''
    );
  }
  if (d.current) {
    const c = d.current;
    lines.push(
      `**Now:** ${c.temperatureF ?? '?'}°F, ${c.description}` +
        (c.windMph != null ? ` · wind ${c.windMph} mph` : '') +
        (c.humidity != null ? ` · humidity ${c.humidity}%` : ''),
      ''
    );
  }
  if (d.forecast.length) {
    lines.push('**Next few days:**');
    for (const f of d.forecast) {
      lines.push(
        `- ${f.date}: ${f.description}, ${f.lowF}–${f.highF}°F` +
          (f.precipProbability != null ? ` · ${f.precipProbability}% chance of rain` : '')
      );
    }
    lines.push('');
  }
  if (d.alert === 'heat') {
    lines.push(
      '_It is dangerously hot. Cooling centers open during heat waves. 2-1-1 can name the nearest one._'
    );
  } else if (d.alert === 'cold') {
    lines.push(
      '_It is cold enough to be dangerous without shelter. 2-1-1 can name warming centers and shelter beds._'
    );
  }
  if (d.generated) lines.push('', `_Readings from ${d.generated}. Source: ${d.source}._`);
  return lines.join('\n');
}

/** Air quality and forecast for one city, as text. Kept for library callers. */
export async function localConditions(city) {
  return renderConditions(await conditionsData(city));
}

/** Bay Area pro team records and next games. */

/**
 * The feed carries first-pitch time, home/away, broadcaster and a gameday link.
 * All of it was being discarded — the line read `Next game: <date> vs <opponent>`
 * and nothing else, so a host model could not answer "what time?" and had to
 * tell the user to go and look it up.
 *
 * "vs" was the worse half of that bug: it was printed unconditionally, so an
 * AWAY game read as a home game and implied the wrong stadium.
 */
function nextGameLines(t) {
  const g = t.nextGame;
  const out = [];
  const where = g.home ? 'vs' : 'at';
  const when = [g.date, g.time].filter(Boolean).join(' ');
  out.push(`Next game: ${when} ${where} ${g.opponent || 'TBD'}${g.home ? '' : ' (away)'}`);

  const extras = [];
  if (g.venue) extras.push(g.venue);
  else if (g.home && t.homeVenue) extras.push(t.homeVenue);
  if (g.network) extras.push(`on ${g.network}`);
  if (extras.length) out.push(`  ${extras.join(' · ')}`);
  if (g.gameUrl) out.push(`  ${g.gameUrl}`);
  return out;
}

/** Team records and games as data. */
export async function sportsData(team) {
  const data = await load('sports-data');
  const entries = Object.entries(data.teams || {});
  const wanted = normalize(team);
  const chosen = wanted
    ? entries.filter(([key, t]) => normalize(key) === wanted || normalize(t.name).includes(wanted))
    : entries;
  return {
    query: team || null,
    covered: entries.map(([, t]) => t.name),
    // Rosters are large and nobody asked; only what the text answer uses.
    teams: chosen.map(([, t]) => ({
      name: t.name,
      sport: t.sport,
      record: t.record || null,
      streak: t.streak || null,
      standings: t.standings
        ? {
            divisionRank: t.standings.divisionRank ?? null,
            gamesBack: t.standings.gamesBack ?? null,
          }
        : null,
      nextGame: t.nextGame || null,
      lastGame: t.lastGame || null,
      homeVenue: t.homeVenue || null,
    })),
    generated: data.generated || null,
  };
}

/** Render sportsData() as Markdown. */
export function renderSports(d) {
  if (d.covered.length === 0) return 'No team data is available right now.';
  if (d.teams.length === 0) {
    return `No Bay Area team matching "${d.query}". Covered: ${d.covered.join(', ')}.`;
  }
  const lines = ['# Bay Area teams', ''];
  for (const t of d.teams) {
    lines.push(`### ${t.name} (${t.sport})`);
    if (t.record)
      lines.push(
        `Record: ${t.record.wins}-${t.record.losses}` + (t.streak ? ` · streak ${t.streak}` : '')
      );
    if (t.standings?.divisionRank)
      lines.push(
        `Division rank: ${t.standings.divisionRank}` +
          (t.standings.gamesBack ? ` (${t.standings.gamesBack} back)` : '')
      );
    if (t.nextGame) lines.push(...nextGameLines(t));
    else lines.push('Next game: none scheduled (off-season or not yet announced)');
    if (t.lastGame?.result)
      lines.push(
        `Last game: ${t.lastGame.date} ${t.lastGame.home ? 'vs' : 'at'} ` +
          `${t.lastGame.opponent}, ${t.lastGame.result}`
      );
    lines.push('');
  }
  if (d.generated) lines.push(`_Updated ${d.generated}._`);
  return lines.join('\n');
}

/** Team records as text. Kept for library callers. */
export async function sports(team) {
  return renderSports(await sportsData(team));
}

export const __testing = { aqiAdvice, findCity, normalize };
