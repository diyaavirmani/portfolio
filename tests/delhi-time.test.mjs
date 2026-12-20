import assert from "node:assert/strict";
import test from "node:test";
import { clockText, day, delhiSun, indiaDate, indiaMinute, lighting } from "../src/app/_desk/delhi-time.ts";

const ist = iso => indiaMinute(Date.parse(iso));
const winter = delhiSun(Math.floor(ist("2026-12-20T00:00:00+05:30") / day));
const summer = delhiSun(Math.floor(ist("2026-06-21T00:00:00+05:30") / day));

test("Delhi dates and 24-hour clocks roll over at 18:30 UTC", () => {
  const next = ist("2026-12-31T18:30:00Z");
  assert.equal(clockText((next - 1) % day), "23:59");
  assert.equal(clockText(next % day), "00:00");
  assert.equal(clockText(ist("2026-12-20T09:49:00Z") % day), "15:19");
  assert.deepEqual(indiaDate(Math.floor(next / day)), { year: 2027, month: 0, day: 1, weekday: 5 });
});

test("New Delhi solstice times follow the season within two minutes", () => {
  for (const [sun, rise, set] of [[winter, 429, 1048], [summer, 324, 1162]]) {
    assert.ok(Math.abs(sun.sunrise - rise) <= 2);
    assert.ok(Math.abs(sun.sunset - set) <= 2);
  }
});

test("winter at 15:19 is golden while summer is still bright", () => {
  const minutes = 15 * 60 + 19;
  assert.ok(lighting(minutes, winter).amber > .4);
  assert.ok(lighting(minutes, summer).daylight > .85);
  assert.equal(lighting(minutes, winter).night, 0);
  assert.equal(lighting(winter.sunset, winter).amber, 1);
  assert.equal(lighting(winter.sunrise, winter).dawn, 1);
  assert.equal(lighting(0, winter).night, 1);
  assert.equal(lighting(12 * 60, winter).night, 0);
});

test("exposures stay continuous over 24 hours, including midnight and leap day", () => {
  const leap = delhiSun(Math.floor(ist("2028-02-29T12:00:00+05:30") / day));
  for (const sun of [winter, summer, leap]) {
    let previous = lighting(day - 1, sun);
    for (let t = 0; t < day; t++) {
      const current = lighting(t, sun);
      for (const [key, value] of Object.entries(current)) {
        assert.ok(value >= 0 && value <= 1);
        assert.ok(Math.abs(value - previous[key]) < .03, key + " jumps at " + clockText(t));
      }
      previous = current;
    }
  }
});
