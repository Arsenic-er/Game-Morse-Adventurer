import test from "node:test";
import assert from "node:assert/strict";
import { aidLabels, aidLanguage, normalizeCopiedText, practiceMatches } from "../src/screens/ChapterOneListeningAidModel.js";

test("listening drill checks the received clip, not a guessed callsign or a substring", () => {
  assert.equal(practiceMatches("  ｓｉｍ２ｄｘ  ", "SIM2DX"), true);
  assert.equal(practiceMatches("SIM2", "SIM2DX"), false);
  assert.equal(practiceMatches("SIM2DX/P", "SIM2DX"), false);
  assert.equal(practiceMatches("sim2dx", "SIM2DX/P"), false);
  assert.equal(practiceMatches("  ", ""), false);
  assert.equal(practiceMatches(undefined, undefined), false);
  assert.equal(normalizeCopiedText(" DE  SIM2DX\n"), "DE SIM2DX");
});

test("localized UI distinguishes private practice from sending and explicit text help", () => {
  for (const locale of ["zh-CN", "zh-TW", "en"]) {
    assert.equal(aidLanguage(locale), locale);
    const t = aidLabels[locale];
    assert.ok(t.liveNote && t.drillNote && t.warning);
    assert.notEqual(t.practice, t.reveal);
    assert.notEqual(t.replay, t.slow);
  }
  assert.equal(aidLanguage("ja"), "en");
  assert.equal(aidLanguage(undefined), "en");
});
