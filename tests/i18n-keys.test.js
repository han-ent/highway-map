const assert = require("assert");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const ko = require(path.join(root, "src/i18n/ko.js"));
const en = require(path.join(root, "src/i18n/en.js"));

const NOTE_KEYS = [
  "광주~대구선",
  "무안~광주선",
  "중부선",
  "통영~대전선",
  "함양~울산선",
  "새만금~포항선",
  "동해선",
  "세종~포천선",
  "평택~영월선",
  "광주~원주선",
  "익산~평택선",
  "평택~파주선",
  "당진~청주선",
  "서산~영덕선",
  "수도권제1순환선",
];

function lookup(pack, keyPath) {
  let node = pack;
  for (const part of keyPath.split(".")) {
    if (node == null) return undefined;
    node = node[part];
  }
  return node;
}

function leaves(value, prefix, out) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => leaves(item, `${prefix}.${index}`, out));
    return;
  }
  if (value && typeof value === "object") {
    for (const key of Object.keys(value)) {
      leaves(value[key], prefix ? `${prefix}.${key}` : key, out);
    }
    return;
  }
  out.push(prefix);
}

const koLeaves = [];
const enLeaves = [];
leaves(ko, "", koLeaves);
leaves(en, "", enLeaves);
const enSet = new Set(enLeaves);
const koSet = new Set(koLeaves);
const missingInEn = koLeaves.filter((key) => !enSet.has(key));
const missingInKo = enLeaves.filter((key) => !koSet.has(key));

assert.deepStrictEqual(missingInEn, [], `en is missing keys: ${missingInEn.join(", ")}`);
assert.deepStrictEqual(missingInKo, [], `ko is missing keys: ${missingInKo.join(", ")}`);

for (const key of koLeaves) {
  const koValue = lookup(ko, key);
  const enValue = lookup(en, key);
  assert.strictEqual(typeof koValue, "string", `${key} should be a string in ko`);
  assert.strictEqual(typeof enValue, "string", `${key} should be a string in en`);
  assert.notStrictEqual(koValue.trim(), "", `${key} is empty in ko`);
  assert.notStrictEqual(enValue.trim(), "", `${key} is empty in en`);
  assert.strictEqual(/[\uac00-\ud7af]/.test(enValue), false, `en.${key} still contains Korean: ${enValue}`);
}

assert.ok(ko.loadError.includes("{error}"), "ko loadError needs an {error} placeholder");
assert.ok(en.loadError.includes("{error}"), "en loadError needs an {error} placeholder");

for (const key of NOTE_KEYS) {
  assert.strictEqual(typeof ko.notes[key], "string", `ko note missing: ${key}`);
  assert.strictEqual(typeof en.notes[key], "string", `en note missing: ${key}`);
}
assert.deepStrictEqual(Object.keys(ko.notes).sort(), [...NOTE_KEYS].sort());
assert.deepStrictEqual(Object.keys(en.notes).sort(), [...NOTE_KEYS].sort());

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const htmlKeys = [];
for (const match of html.matchAll(/data-i18n="([^"]+)">([^<]*)</g)) {
  const key = match[1];
  const text = match[2];
  htmlKeys.push(key);
  assert.strictEqual(lookup(ko, key), text, `index.html Korean text for ${key} does not match src/i18n/ko.js`);
}
assert.ok(htmlKeys.length > 10, "expected data-i18n strings in index.html");

const ariaKeys = [];
for (const match of html.matchAll(/data-i18n-aria="([^"]+)"\s+aria-label="([^"]*)"/g)) {
  ariaKeys.push(match[1]);
  assert.strictEqual(lookup(ko, match[1]), match[2], `aria-label for ${match[1]} does not match ko.js`);
}
assert.deepStrictEqual(ariaKeys.sort(), ["langLabel", "mapLabel"]);

assert.ok(html.includes("<html lang=\"ko\">"));
assert.ok(html.includes(`<title>${ko.meta.title}</title>`));
assert.ok(html.includes('src="src/i18n/ko.js"'));
assert.ok(html.includes('src="src/i18n/en.js"'));
assert.ok(html.includes('src="src/i18n/names-en.js"'));

console.log(`ok i18n keys=${koLeaves.length} html=${htmlKeys.length}`);
