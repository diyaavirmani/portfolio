// A single Indian calendar for the room, independent of the visitor's timezone.
const istOffset = 330;
export const day = 1440;

export function indiaMinute(timestamp: number) {
  return Math.floor(timestamp / 60_000) + istOffset;
}

export function indiaDate(dayNumber: number) {
  const date = new Date(dayNumber * 86_400_000);
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth(),
    day: date.getUTCDate(),
    weekday: date.getUTCDay(),
  };
}

export function clockText(minutes: number) {
  return String(Math.floor(minutes / 60)).padStart(2, "0") + ":" + String(minutes % 60).padStart(2, "0");
}

// NOAA's approximate solar equations evaluated at local noon in New Delhi.
// https://gml.noaa.gov/grad/solcalc/solareqns.PDF
export function delhiSun(dayNumber: number) {
  const { year } = indiaDate(dayNumber);
  const start = Date.UTC(year, 0, 1) / 86_400_000;
  const daysInYear = Date.UTC(year + 1, 0, 1) / 86_400_000 - start;
  const angle = 2 * Math.PI * (dayNumber - start) / daysInYear;
  const { cos, sin, tan, acos } = Math;
  const equation = 229.18 * (.000075 + .001868 * cos(angle) - .032077 * sin(angle)
    - .014615 * cos(2 * angle) - .040849 * sin(2 * angle));
  const declination = .006918 - .399912 * cos(angle) + .070257 * sin(angle)
    - .006758 * cos(2 * angle) + .000907 * sin(2 * angle)
    - .002697 * cos(3 * angle) + .00148 * sin(3 * angle);
  const rad = Math.PI / 180;
  const latitude = 28.6139 * rad, longitude = 77.209;
  const noon = 720 + istOffset - 4 * longitude - equation;
  const halfDay = 4 / rad * acos(cos(90.833 * rad) / (cos(latitude) * cos(declination))
    - tan(latitude) * tan(declination));
  return { sunrise: noon - halfDay, noon, sunset: noon + halfDay };
}

function smooth(value: number) {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
}

export function lighting(minutes: number, sun: ReturnType<typeof delhiSun>) {
  const morning = minutes < sun.noon;
  const insideDay = morning ? minutes - sun.sunrise : sun.sunset - minutes;
  // Dawn clears faster. In winter even mid-afternoon is close enough to
  // sunset for the warm exposure to come through.
  const elevation = smooth(insideDay / (sun.noon - sun.sunrise));
  const daylight = smooth(insideDay / (morning ? 180 : 270)) * (.86 + .14 * elevation);
  const night = smooth(-insideDay / 60);
  const warmth = (1 - daylight) * (1 - night);
  // Deepen the sky gradually through the night, continuous at midnight.
  const midnight = night * ((1 + Math.cos(minutes * 2 * Math.PI / day)) / 2) ** 2;
  return { daylight, night, dawn: morning ? warmth : 0, amber: morning ? 0 : warmth, midnight };
}
