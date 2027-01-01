import assert from "node:assert/strict";
import { test } from "node:test";
import {
  displayName,
  heatLevel,
  longestRun,
  nextId,
} from "../src/lib/logic.ts";

test("displayName reads a person's name from an email", () => {
  assert.equal(displayName("arvind.shelke@devdynamics.ai"), "Arvind Shelke");
  assert.equal(displayName("rishi@devdynamics.ai"), "Rishi");
});

test("longestRun finds the longest unbroken stretch", () => {
  assert.deepEqual(longestRun([1, 1, 0, 2, 3, 4, 0]), { start: 3, length: 3 });
  assert.deepEqual(longestRun([0, 0]), { start: 0, length: 0 });
  assert.deepEqual(longestRun([]), { start: 0, length: 0 });
});

test("heatLevel spans 0 to 4", () => {
  assert.equal(heatLevel(0, 14), 0);
  assert.equal(heatLevel(1, 14), 1);
  assert.equal(heatLevel(14, 14), 4);
  assert.equal(heatLevel(3, 0), 0);
});

test("nextId never reuses a live id after a removal", () => {
  assert.equal(nextId([{ id: 1 }, { id: 3 }, { id: 4 }]), 5);
  assert.equal(nextId([]), 1);
});
