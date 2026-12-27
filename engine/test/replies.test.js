import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { CASES, NOT_PULLED } from "./reply-cases.js";
const T = createRequire(import.meta.url)("../../app/tailor.js");

test("replies read the way a person would read them", () => {
  const wrong = CASES.filter(([want, subj, body]) => T.readReply(subj, body) !== want).map(([want, subj, body]) => `${want} <- ${T.readReply(subj, body)}: ${body}`);
  assert.deepEqual(wrong, []);
});

test("the company answering the person's own no never reads as a pulled offer", () => {
  assert.deepEqual(NOT_PULLED.filter(([subj, body]) => T.readReply(subj, body) === "pulled"), []);
});
