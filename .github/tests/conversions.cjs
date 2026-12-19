// Run with node .github/tests/conversions.cjs. Exercise the actual embedded engine.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname, '../../index.html'), 'utf8');
const engine = html.slice(html.indexOf('const categories ='), html.indexOf('function read(key'));
const { queryResult, categories, number } = vm.runInNewContext(engine + '\n({queryResult,categories,number})');

for (const [query, expected] of Object.entries({
  "5'11 to cm": '180.34 cm',
  '5 ft 11 in to cm': '180.34 cm',
  '72f to c': '22.22222 °C',
  '165 lbs to kg': '74.84274 kg',
  '1/2 inch to mm': '12.7 mm',
  '2 hours 35 minutes to seconds': '9300 s',
  '2 hours and 2 min to seconds': '7320 s',
  '120v 15a to watts': '1800 W',
  '120 W 12 V to amps': '10 A',
  '12 x 18 ft to sqm': '20.06706 m²',
  '1,000 m to ft': '3280.84 ft',
  '1 GB to MB': '1000 MB',
  '1 GiB to MiB': '1024 MiB',
  '32°F in °C': '0 °C',
  '-1 1/2 kg to g': '-1500 g',
  '1 ft2 to square inches': '144 in²'
})) {
  const result = queryResult(query);
  assert.equal(result && result.value + ' ' + result.symbol, expected, query);
}
for (const input of ['12abc','1/0','1,00','1.2.3','--2','']) {
  assert.ok(!Number.isFinite(number(input)),input);
}
for (const query of ['1 kg to ft','2/0 km to m','1,00 m to ft','1 W 0 A to V','1 ft x 3 to m','1 Mb to MB']) {
  assert.equal(queryResult(query),undefined,query);
}
for (const {units} of categories) {
  for (const unit of units) {
    const result = queryResult('12 ' + unit.symbol + ' to ' + units[0].symbol);
    assert.equal(result?.symbol, units[0].symbol, unit.symbol);
    assert.ok(Math.abs(unit.fromBase(unit.toBase(12))-12) < 1e-9,unit.symbol);
  }
}
console.log('Conversion tests passed');
