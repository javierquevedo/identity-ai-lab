import assert from "node:assert/strict";
import { test } from "node:test";
import { ClassificationSchema, type Classification } from "./classifications.js";

const valid: Classification = {
  domain: "authorization",
  topic: "PKCE",
  intent: "explain",
  confidence: 0.95,
};

test("accepts every supported domain and intent", () => {
  for (const domain of ["authentication", "authorization", "federation", "identity_management", "session_management", "other"]) {
    assert.equal(ClassificationSchema.parse({ ...valid, domain }).domain, domain);
  }
  for (const intent of ["explain", "compare", "generate", "validate", "retrieve", "execute"]) {
    assert.equal(ClassificationSchema.parse({ ...valid, intent }).intent, intent);
  }
});

test("accepts null topic and intent for an out-of-scope question", () => {
  const input = { ...valid, domain: "other", topic: null, intent: null };
  assert.deepEqual(ClassificationSchema.parse(input), input);
});

test("accepts both confidence boundaries", () => {
  for (const confidence of [0, 1]) {
    assert.equal(ClassificationSchema.parse({ ...valid, confidence }).confidence, confidence);
  }
});

test("excludes routing flags from the parsed classification", () => {
  const input = { ...valid, inScope: false, requiresTools: true };
  assert.deepEqual(ClassificationSchema.parse(input), valid);
});

for (const field of Object.keys(valid)) {
  test(`requires ${field} even when the field is nullable`, () => {
    const input = { ...valid };
    Reflect.deleteProperty(input, field);
    assert.equal(ClassificationSchema.safeParse(input).success, false);
  });
}

for (const [field, values] of Object.entries({
  domain: ["banana", null],
  intent: ["unknown", 42],
  topic: [false],
  confidence: [-0.01, 1.5, "0.95", null, NaN],
})) {
  for (const value of values) {
    test(`rejects ${field} = ${String(value)}`, () => {
      const result = ClassificationSchema.safeParse({ ...valid, [field]: value });
      assert.equal(result.success, false);
      assert.deepEqual(result.error.issues[0].path, [field]);
    });
  }
}
