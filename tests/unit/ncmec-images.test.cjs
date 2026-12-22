/**
 * Unit tests for scripts/lib/ncmec-images.cjs
 *
 * Inputs are trimmed from real NCMEC responses (cases 1407744, 1475974,
 * 1360069, 1214160). No network.
 *
 * Run with: node --test tests/unit/ncmec-images.test.cjs
 */

const { describe, it } = require('node:test');
const assert = require('node:assert');

const {
  parsePhotoMap,
  parsePosterImages,
  ageProgressionAges,
  buildCaseImages,
} = require('../../scripts/lib/ncmec-images.cjs');

const posterImg = (caseId, type, md5) =>
  `<img class="thumbnail" src="https://www.missingkids.org/bin/ncmec/poster/image?org=NCMC&caseId=${caseId}&type=${type}&md5=${md5}"/>`;

const MD5 = {
  c1: '23ce4e4af211e2bb688419d7d1921308',
  e1: '4f640f89219ef6839af8b2771859e7fe',
  extra: '5491ad9e16d25b3f5c3c542d59f3c494',
};

describe('parsePhotoMap', () => {
  it('splits codes in order and drops unknown letters', () => {
    assert.deepStrictEqual(
      parsePhotoMap('c1e1a1z9x2').map((c) => c.code),
      ['c1', 'e1', 'a1', 'x2']
    );
  });
  it('handles empty input', () => {
    assert.deepStrictEqual(parsePhotoMap(undefined), []);
  });
});

describe('ageProgressionAges', () => {
  it('reads ages through HTML entities', () => {
    assert.deepStrictEqual(
      ageProgressionAges('Sydney&#39;s photo is shown age-progressed to 22 years.'),
      [22]
    );
  });
});

describe('parsePosterImages', () => {
  it('dedupes the repeated main image and keeps page order and type', () => {
    const html = [
      posterImg(1407744, 'participant', MD5.c1),
      posterImg(1407744, 'participant', MD5.c1),
      posterImg(1407744, 'participant', MD5.extra),
      posterImg(1407744, 'companion', MD5.e1),
    ].join('\n');
    const out = parsePosterImages(html);
    assert.deepStrictEqual(
      out.map((p) => [p.type, p.md5]),
      [
        ['participant', MD5.c1],
        ['participant', MD5.extra],
        ['companion', MD5.e1],
      ]
    );
  });
});

describe('buildCaseImages', () => {
  it('labels photo and age progression, then adds poster-only photos', () => {
    const images = buildCaseImages({
      name: 'Sydney West',
      caseNumber: '1407744',
      childBean: { firstName: 'Sydney', photoMap: 'c1e1', otherCsawList: [] },
      photoHashes: { c1: MD5.c1, e1: MD5.e1 },
      posterImages: parsePosterImages(
        [MD5.c1, MD5.extra, MD5.e1].map((m) => posterImg(1407744, 'participant', m)).join('')
      ),
      circumstances: 'Sydney&#39;s photo is shown age-progressed to 22 years.',
    });
    assert.deepStrictEqual(
      images.map((i) => [i.type, i.label]),
      [
        ['photo', 'Photo'],
        ['age-progression', 'Age progressed to 22'],
        ['additional-photo', 'Additional photo'],
      ]
    );
    assert.strictEqual(images[0].url, 'https://api.missingkids.org/photographs/NCMC1407744c1.jpg');
    assert.match(images[1].alt, /Sydney West at age 22/);
    assert.match(images[2].url, /md5=5491ad9e/);
  });

  it('names a suspect and a companion from otherCsawList', () => {
    const suspect = buildCaseImages({
      name: 'German Vigil-Lazo',
      caseNumber: '1475974',
      childBean: {
        firstName: 'German',
        photoMap: 'c1a1',
        otherCsawList: [
          { companionType: 'suspect', firstName: 'Yessica', lastName: 'Robles-Salmeron' },
        ],
      },
      photoHashes: { c1: 'a'.repeat(32), a1: 'b'.repeat(32) },
    });
    assert.strictEqual(suspect[1].label, 'Suspect: Yessica Robles-Salmeron');
    assert.match(suspect[1].alt, /named by NCMEC as a suspect/);

    const companion = buildCaseImages({
      name: 'Richard Lamson',
      caseNumber: '1214160',
      childBean: {
        firstName: 'Richard',
        photoMap: 'c1a1',
        otherCsawList: [
          {
            companionType: 'companion',
            firstName: 'Peter',
            middleName: 'Joseph',
            lastName: 'Bonick',
          },
        ],
      },
      photoHashes: { c1: 'a'.repeat(32), a1: 'b'.repeat(32) },
    });
    assert.strictEqual(companion[1].label, 'Companion: Peter Joseph Bonick');
    assert.strictEqual(
      companion[1].alt,
      'Photo of Peter Joseph Bonick, who is missing with Richard'
    );
  });

  it('orders extra photos after the child and before companions', () => {
    const images = buildCaseImages({
      name: 'Jonathan B',
      caseNumber: '1360069',
      childBean: { photoMap: 'a1x1e1c1', otherCsawList: [] },
      photoHashes: {
        c1: '1'.repeat(32),
        e1: '2'.repeat(32),
        x1: '3'.repeat(32),
        a1: '4'.repeat(32),
      },
    });
    assert.deepStrictEqual(
      images.map((i) => i.type),
      ['photo', 'age-progression', 'extra', 'companion']
    );
    assert.strictEqual(images[1].label, 'Age-progressed image');
  });

  it('leaves out photoMap files that did not load', () => {
    const images = buildCaseImages({
      name: 'A B',
      caseNumber: '1',
      childBean: { photoMap: 'c1e1' },
      photoHashes: { c1: '1'.repeat(32), e1: null },
    });
    assert.deepStrictEqual(
      images.map((i) => i.code),
      ['c1']
    );
  });

  it('falls back to the poster when the JSON is unavailable', () => {
    const images = buildCaseImages({
      name: 'A B',
      caseNumber: '1',
      childBean: null,
      posterImages: parsePosterImages(
        [MD5.c1, MD5.e1].map((m) => posterImg(1, 'participant', m)).join('')
      ),
    });
    assert.deepStrictEqual(
      images.map((i) => [i.type, i.label]),
      [
        ['photo', 'Photo'],
        ['additional-photo', 'Additional photo'],
      ]
    );
  });
});
