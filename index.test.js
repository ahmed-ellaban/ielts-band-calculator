import assert from "node:assert/strict";
import { test } from "node:test";
import { LISTENING_BANDS, listeningBand, nextBand, overallBand } from "./index.js";

test("listening bands", () => {
  assert.equal(listeningBand(40), 9);
  assert.equal(listeningBand(30), 7);
  assert.equal(listeningBand(11), 4);
  assert.equal(listeningBand(10), null);
  assert.throws(() => listeningBand(41), RangeError);
});

test("the table covers 11 to 40 with no gaps", () => {
  for (let n = 11; n <= 40; n += 1) {
    assert.equal(LISTENING_BANDS.filter((row) => n >= row.min && n <= row.max).length, 1);
  }
});

test("next band", () => {
  assert.deepEqual(nextBand(30), { band: 7.5, more: 2 });
  assert.deepEqual(nextBand(5), { band: 4, more: 6 });
  assert.equal(nextBand(39), null);
});

test("overall band rounding", () => {
  assert.equal(overallBand([6.5, 6.5, 5, 7]), 6.5);
  assert.equal(overallBand([6.5, 6.5, 7, 7]), 7);
  assert.equal(overallBand([6, 6, 6, 6.5]), 6);
});
