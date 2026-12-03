import test from "node:test";
import assert from "node:assert/strict";
import { QSO_PHASES, createQso, createQsoLogEntry, onNpcPlaybackFinished, restartQso } from "../src/qso/qsoEngine.js";
import { lessonReplayWpm, receiveLessonPacket, rememberLessonHelp } from "../src/qso/chapterOneListeningAid.js";

const date = "2026-12-03T07:00:00.000Z";
const player = "SIM1OP", peer = "SIM6JP";
function mockReception() {
  const q = createQso({ npc: { callsign: peer }, playerCallsign: player, guidanceLevel: "off", startedAt: date });
  return { ...q, phase: QSO_PHASES.NPC_REPLY, hasContact: true, npcMessage: player + " DE " + peer + " RST 599 K" };
}
function event(q) { return { startedAt: q.startedAt, phase: q.phase, text: q.npcMessage, wpm: 16 }; }
function receipt(q) { return receiveLessonPacket(q, onNpcPlaybackFinished(q, date), event(q)); }
function close(q) { return receipt({ ...q, phase: QSO_PHASES.NPC_73_AND_SK, npcMessage: "R 73 SK" }); }

test("incomplete playback and stale session, phase or text cannot issue receipts", () => {
  const q = mockReception(), next = onNpcPlaybackFinished(q);
  assert.strictEqual(receiveLessonPacket(q, q, event(q)), q);
  for (const patch of [{ startedAt: "old-session" }, { phase: QSO_PHASES.NPC_73_AND_SK }, { text: "A FUTURE MESSAGE" }, { text: "" }]) {
    assert.strictEqual(receiveLessonPacket(q, next, { ...event(q), ...patch }), next);
  }
  assert.equal(q.chapterOneRx, undefined);
  const got = receipt(q);
  assert.equal(got.chapterOneRx.latest.segment, peer);
  assert.equal(got.chapterOneRx.latest.text, q.npcMessage);
  assert.equal(got.visualAssistUsed, false);
  assert.equal(close(got).independentWatch, true);
});

test("only revealing received text marks the watch; local audio replay never transmits or changes scoring", () => {
  const got = receipt(mockReception()), id = got.chapterOneRx.latest.id;
  assert.strictEqual(rememberLessonHelp(got, "stale"), got);
  const waiting = { ...got, phase: QSO_PHASES.WAITING_RESPONSE };
  assert.strictEqual(rememberLessonHelp(waiting, id), waiting);
  const wrongSource = { ...got, npc:{ ...got.npc, callsign:"SIM3RA" } };
  assert.strictEqual(rememberLessonHelp(wrongSource, id), wrongSource);
  const replayed = rememberLessonHelp(got, id);
  assert.equal(replayed.visualAssistUsed, false);
  assert.equal(close(replayed).independentWatch, true);
  assert.strictEqual(replayed.chapterOneRx.selected, got.chapterOneRx.latest);
  assert.equal(replayed.repeatRequests, got.repeatRequests);
  assert.strictEqual(replayed.attemptHistory, got.attemptHistory);
  const assisted = rememberLessonHelp(replayed, id, { reveal: true });
  assert.equal(assisted.visualAssistUsed, true);
  assert.strictEqual(rememberLessonHelp(assisted, id), assisted);
  for (const key of ["phase", "attemptHistory", "attempts", "repeatRequests", "receivedRst", "expectedPlayer"]) assert.strictEqual(assisted[key], got[key]);
  assert.equal(close(assisted).independentWatch, false);
  assert.equal(lessonReplayWpm(16, false), 16);
  assert.equal(lessonReplayWpm(16, true), 10);
});

test("result practice preserves the selected packet and cannot change a terminal watch or the log", () => {
  const got = receipt(mockReception()), assisted = rememberLessonHelp(got, got.chapterOneRx.latest.id);
  const complete = close(assisted);
  assert.equal(complete.chapterOneRx.latest.text, "R 73 SK");
  assert.equal(complete.chapterOneRx.selected.text, got.chapterOneRx.latest.text);
  assert.strictEqual(rememberLessonHelp(complete, complete.chapterOneRx.latest.id), complete);
  assert.equal(Object.hasOwn(createQsoLogEntry(complete, {}), "chapterOneRx"), false);
  assert.equal(restartQso(complete).chapterOneRx, undefined);
});

test("changing respondent drops all earlier words and a new reply never inherits disclosure", () => {
  const got = receipt(mockReception()), assisted = rememberLessonHelp(got, got.chapterOneRx.latest.id);
  const changed = receipt({ ...assisted, phase: QSO_PHASES.NPC_REPLY, npc:{ ...got.npc, callsign:"SIM3RA" }, npcMessage:"QRZ? K" });
  assert.notEqual(changed.chapterOneRx.latest.id, got.chapterOneRx.latest.id);
  assert.equal(changed.chapterOneRx.selected, null);
  assert.equal(changed.chapterOneRx.fallback.text, "QRZ? K");
  assert.equal(changed.chapterOneRx.latest.segment, "QRZ?");
  assert.equal(JSON.stringify(changed.chapterOneRx).includes(peer), false);
});
