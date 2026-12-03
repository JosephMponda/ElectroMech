import test from "node:test";
import assert from "node:assert/strict";
import { nearestSlideIndex } from "../lib/carousel.mjs";

test("nearestSlideIndex rounds to the closest slide and stays in range", () => {
  assert.equal(nearestSlideIndex(0, 300, 5), 0);
  assert.equal(nearestSlideIndex(140, 300, 5), 0);
  assert.equal(nearestSlideIndex(170, 300, 5), 1);
  assert.equal(nearestSlideIndex(5000, 300, 5), 4);
  assert.equal(nearestSlideIndex(-20, 300, 5), 0);
  assert.equal(nearestSlideIndex(100, 0, 5), 0);
  assert.equal(nearestSlideIndex(100, 300, 0), 0);
});
