const assert = require("assert");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "data.json"), "utf8"));
const names = require(path.join(root, "src/i18n/names-en.js"));

function commonName(nm) {
  let s = nm, tail = "";
  if (s.endsWith("의 지선")) { s = s.slice(0, -4); tail = " 지선"; }
  s = s.replace(/~/g, "");
  if (!s.endsWith("지선") && s.endsWith("선")) s = s.slice(0, -1);
  return s + "고속도로" + tail;
}

const hangul = /[\uac00-\ud7af]/;
const routeKeys = [...new Set(data.R.map((route) => route[1]))];
const missingRoutes = routeKeys.filter((key) => !names.routes[key]);
const missingCities = data.cities.map((city) => city[0]).filter((key) => !names.cities[key]);
assert.deepStrictEqual(missingRoutes, [], `English route names missing: ${missingRoutes.join(", ")}`);
assert.deepStrictEqual(missingCities, [], `English city names missing: ${missingCities.join(", ")}`);

for (const [key, value] of Object.entries(names.routes)) {
  assert.strictEqual(typeof value, "string", key);
  assert.notStrictEqual(value.trim(), "", key);
  assert.strictEqual(hangul.test(value), false, `${key} English name still has Hangul: ${value}`);
  assert.ok(value.endsWith("Expressway") || value.endsWith("Branch"), `${key} should read as an expressway name`);
}
for (const [key, value] of Object.entries(names.cities)) {
  assert.strictEqual(typeof value, "string", key);
  assert.notStrictEqual(value.trim(), "", key);
  assert.strictEqual(hangul.test(value), false, `${key} English name still has Hangul: ${value}`);
}

const routeValues = Object.values(names.routes);
assert.strictEqual(new Set(routeValues).size, routeValues.length, "English route names must be unique");

for (const key of Object.keys(names.gaps)) {
  assert.ok(names.routes[key], `gap note has no English name: ${key}`);
  assert.notStrictEqual(String(names.gaps[key]).trim(), "", key);
}

assert.strictEqual(names.routes["경부선"], "Gyeongbu Expressway");
assert.strictEqual(names.cities["서울"], "Seoul");
assert.strictEqual(names.cities["부산"], "Busan");
assert.strictEqual(commonName("경부선"), "경부고속도로");

const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
assert.ok(!html.includes("Gyeongbu Expressway"), "Korean HTML must not bake in English route names");

console.log(`ok names routes=${routeKeys.length} cities=${data.cities.length} gaps=${Object.keys(names.gaps).length}`);
