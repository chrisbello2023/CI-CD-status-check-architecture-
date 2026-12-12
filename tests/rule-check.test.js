const test = require("node:test");
const assert = require("node:assert/strict");
test("deliberate failure to check the merge rule", () => {
  assert.equal(1, 2);
});
