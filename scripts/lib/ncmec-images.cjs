/**
 * Build the ordered, labelled list of images for one NCMEC case.
 *
 * Two NCMEC sources describe a case's images, and neither is complete alone:
 *
 * 1. The childDetail JSON (api.missingkids.org JSONDataServlet) has a
 *    `photoMap` such as "c1e1a1". Each code names a file at
 *    api.missingkids.org/photographs/<org><case><code>.jpg, and the letter says
 *    what it is: c = photo of the child, e = age progression, a = companion or
 *    suspect (described in `otherCsawList`), x = extra photo (often a vehicle).
 *    This is the only source that says what an image shows.
 *
 * 2. The poster page lists every image as /bin/ncmec/poster/image?...&md5=<hash>,
 *    where the hash is the md5 of the image file. It includes further photos of
 *    the child that the photoMap leaves out, with no label.
 *
 * So the photoMap images come first, labelled, and any poster image whose md5
 * matches none of them is added as an "Additional photo". The caller fetches
 * the photoMap files and passes their md5s in; everything here is pure.
 */

const PHOTOGRAPHS_BASE = 'https://api.missingkids.org/photographs';

// Display order: the child's own photos, then age progressions, then further
// photos of the child, then extra photos, then other people.
const TYPE_ORDER = ['photo', 'age-progression', 'additional-photo', 'extra', 'companion'];
const CODE_TYPES = { c: 'photo', e: 'age-progression', x: 'extra', a: 'companion' };

/** "c1e1a1" -> [{ letter: 'c', n: 1, code: 'c1' }, ...]. Unknown letters are kept out. */
function parsePhotoMap(photoMap) {
  const out = [];
  const re = /([a-z])(\d+)/gi;
  let m;
  while ((m = re.exec(String(photoMap || ''))) !== null) {
    const letter = m[1].toLowerCase();
    if (!CODE_TYPES[letter]) continue;
    out.push({ letter, n: parseInt(m[2], 10), code: `${letter}${m[2]}` });
  }
  return out;
}

function photographUrl(orgPrefix, caseNumber, code) {
  return `${PHOTOGRAPHS_BASE}/${orgPrefix}${caseNumber}${code}.jpg`;
}

function decodeEntities(s) {
  return String(s || '')
    .replace(/&#(\d+);/g, (_m, d) => String.fromCharCode(parseInt(d, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

/** Ages named in "shown age-progressed to 22 years", in order of appearance. */
function ageProgressionAges(circumstances) {
  const text = decodeEntities(circumstances);
  return [...text.matchAll(/age[-\s]progressed\s+to\s+(\d{1,3})/gi)].map((m) => parseInt(m[1], 10));
}

/**
 * Pull the image list out of a poster page: [{ type, md5, url }], in page
 * order, one entry per distinct image (the carousel repeats the main one).
 */
function parsePosterImages(html) {
  const seen = new Set();
  const out = [];
  const re = /https:\/\/www\.missingkids\.org\/bin\/ncmec\/poster\/image\?([^"'\s<>]+)/g;
  let m;
  while ((m = re.exec(String(html || ''))) !== null) {
    const query = m[1].replace(/&amp;/g, '&');
    const params = new URLSearchParams(query);
    const md5 = (params.get('md5') || '').toLowerCase();
    if (!/^[a-f0-9]{32}$/.test(md5) || seen.has(md5)) continue;
    seen.add(md5);
    out.push({
      type: params.get('type') || '',
      md5,
      url: `https://www.missingkids.org/bin/ncmec/poster/image?${query}`,
    });
  }
  return out;
}

function personName(p) {
  return [p?.firstName, p?.middleName, p?.lastName]
    .map((v) => (v || '').trim())
    .filter(Boolean)
    .join(' ');
}

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/**
 * @param {object} opts
 * @param {string} opts.name              The missing person's name, for alt text.
 * @param {string} opts.orgPrefix         "NCMC".
 * @param {string} opts.caseNumber        "1407744".
 * @param {object|null} opts.childBean    childDetail JSON `childBean`, or null if unavailable.
 * @param {Object<string,string|null>} opts.photoHashes  code -> md5 of the fetched file;
 *                                        null (or absent) when the file did not load.
 * @param {Array} opts.posterImages       From parsePosterImages; may be empty.
 * @param {string} opts.circumstances     Case text, used to read age-progression ages.
 * @returns {Array<{url,type,label,alt,code?,person?,role?}>}
 */
function buildCaseImages({
  name,
  orgPrefix = 'NCMC',
  caseNumber,
  childBean,
  photoHashes = {},
  posterImages = [],
  circumstances = '',
}) {
  const who = (name || '').trim() || 'the missing person';
  const firstName = (childBean?.firstName || who.split(' ')[0] || '').trim();
  const codes = parsePhotoMap(childBean?.photoMap);
  const ages = ageProgressionAges(circumstances || childBean?.circumstance);
  const companions = Array.isArray(childBean?.otherCsawList) ? childBean.otherCsawList : [];
  const counts = codes.reduce((acc, c) => ((acc[c.letter] = (acc[c.letter] || 0) + 1), acc), {});

  const images = [];
  const knownMd5 = new Set();

  for (const c of codes) {
    // A code whose file did not load is left out rather than shown broken.
    if (!(c.code in photoHashes) || !photoHashes[c.code]) continue;
    knownMd5.add(String(photoHashes[c.code]).toLowerCase());

    const type = CODE_TYPES[c.letter];
    const entry = { url: photographUrl(orgPrefix, caseNumber, c.code), type, code: c.code };

    if (type === 'photo') {
      entry.label = counts.c > 1 ? `Photo ${c.n}` : 'Photo';
      entry.alt = `Photo of ${who}`;
    } else if (type === 'age-progression') {
      const age = ages[c.n - 1];
      if (age) {
        entry.label = `Age progressed to ${age}`;
        entry.alt = `Age-progressed image of ${who} at age ${age}`;
      } else {
        entry.label = 'Age-progressed image';
        entry.alt = `Age-progressed image of ${who}`;
      }
    } else if (type === 'extra') {
      entry.label = counts.x > 1 ? `Extra photo ${c.n}` : 'Extra photo';
      entry.alt = `Extra photo published by NCMEC with the case of ${who}. NCMEC does not describe what it shows.`;
    } else {
      const p = companions[c.n - 1] || {};
      const person = personName(p);
      const role = (p.companionType || '').trim().toLowerCase() || 'companion';
      entry.role = role;
      if (person) entry.person = person;
      entry.label = person ? `${capitalize(role)}: ${person}` : capitalize(role);
      if (role === 'suspect') {
        entry.alt = `Photo of ${person || 'a person'}, named by NCMEC as a suspect in the case of ${who}`;
      } else if (role === 'companion') {
        entry.alt = `Photo of ${person || 'a companion'}, who is missing with ${firstName || who}`;
      } else {
        entry.alt = `Photo of ${person || 'a person'}, listed by NCMEC with the case of ${who}`;
      }
    }
    images.push(entry);
  }

  // Further photos of the child that only the poster lists.
  const extraParticipants = posterImages.filter(
    (p) => p.type === 'participant' && !knownMd5.has(p.md5)
  );
  if (images.length === 0) {
    // No usable photoMap: fall back to the poster alone. Its first participant
    // image is NCMEC's main photo; the rest are further photos.
    extraParticipants.forEach((p, i) => {
      images.push({
        url: p.url,
        type: i === 0 ? 'photo' : 'additional-photo',
        label: i === 0 ? 'Photo' : 'Additional photo',
        alt: i === 0 ? `Photo of ${who}` : `Additional photo of ${who}`,
      });
    });
  } else {
    for (const p of extraParticipants) {
      images.push({
        url: p.url,
        type: 'additional-photo',
        label: 'Additional photo',
        alt: `Additional photo of ${who}`,
      });
    }
  }

  // Number repeated additional photos so each caption is distinct.
  const additional = images.filter((i) => i.type === 'additional-photo');
  if (additional.length > 1) {
    additional.forEach((img, i) => {
      img.label = `Additional photo ${i + 1}`;
    });
  }

  // Stable sort by type; codes within a type keep their photoMap order.
  return images
    .map((img, i) => ({ img, i }))
    .sort((a, b) => TYPE_ORDER.indexOf(a.img.type) - TYPE_ORDER.indexOf(b.img.type) || a.i - b.i)
    .map(({ img }) => img);
}

module.exports = {
  parsePhotoMap,
  parsePosterImages,
  ageProgressionAges,
  photographUrl,
  buildCaseImages,
};
