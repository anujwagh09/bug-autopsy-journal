import test from "node:test";
import assert from "node:assert/strict";
import { normalizeTags, validateTags } from "../src/models/bugValidation.js";
import { escapeRegex } from "../src/utils/search.js";

test("normalizes tags by trimming whitespace and lowercasing", () => {
  assert.deepEqual(normalizeTags([" React ", "MONGODB"]), ["react", "mongodb"]);
});

test("accepts at most five unique tags", () => {
  assert.equal(validateTags(["react", "node", "mongo", "css", "api"]), null);
  assert.match(validateTags(["a", "b", "c", "d", "e", "f"]), /at most 5/);
});

test("rejects duplicate tags regardless of case", () => {
  assert.match(validateTags(["React", " react "]), /duplicates/);
});

test("rejects non-array tag values", () => {
  assert.match(validateTags("react"), /array/);
});

test("escapes regex metacharacters in search text", () => {
  const search = new RegExp(escapeRegex("bug.*(fix)"), "i");
  assert.equal(search.test("bug.*(fix)"), true);
  assert.equal(search.test("bug anything fix"), false);
});

