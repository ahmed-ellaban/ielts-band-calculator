/** IELTS Listening: correct answers out of 40 to band score, as published by IDP IELTS. */
export const LISTENING_BANDS = [
  { min: 39, max: 40, band: 9 },
  { min: 37, max: 38, band: 8.5 },
  { min: 35, max: 36, band: 8 },
  { min: 32, max: 34, band: 7.5 },
  { min: 30, max: 31, band: 7 },
  { min: 26, max: 29, band: 6.5 },
  { min: 23, max: 25, band: 6 },
  { min: 18, max: 22, band: 5.5 },
  { min: 16, max: 17, band: 5 },
  { min: 13, max: 15, band: 4.5 },
  { min: 11, max: 12, band: 4 },
];

/** The estimated band, or null below 11 correct answers, where the published table stops. */
export function listeningBand(correct) {
  if (!Number.isInteger(correct) || correct < 0 || correct > 40) {
    throw new RangeError("correct must be a whole number from 0 to 40");
  }
  return LISTENING_BANDS.find((row) => correct >= row.min && correct <= row.max)?.band ?? null;
}

/** The next band and how many more correct answers reach it, or null at band 9. */
export function nextBand(correct) {
  const row = [...LISTENING_BANDS].reverse().find((entry) => entry.min > correct);
  return row ? { band: row.band, more: row.min - correct } : null;
}

/** The overall band: the mean of the skill bands, with .25 and .75 rounded up. */
export function overallBand(bands) {
  if (bands.length === 0) throw new RangeError("overallBand needs at least one band");
  const mean = bands.reduce((sum, band) => sum + band, 0) / bands.length;
  return Math.round(mean * 2) / 2;
}
