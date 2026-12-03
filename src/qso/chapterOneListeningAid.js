import { QSO_PHASES, markQsoAssisted } from "./qsoEngine.js";

// In-memory receipt, never a recording of a planned transmission. The caller
// issues this receipt only after the actual incoming playback has completed.
export function receiveLessonPacket(current, advanced, { startedAt, phase, text, wpm }) {
  if (!advanced || advanced === current || !text || current.startedAt !== startedAt
    || current.phase !== phase || current.npcMessage !== text) return advanced;
  const source = current.npc.callsign;
  const previous = current.chapterOneRx?.source === source ? current.chapterOneRx : null;
  const words = text.toUpperCase().trim().split(/\s+/);
  const from = words[words.indexOf("DE") + 1];
  const isPeer = word => word && word !== current.playerCallsign && /[A-Z]/.test(word) && /\d/.test(word);
  const segment = (words.includes("DE") && isPeer(from) ? from : words.find(isPeer))
    ?? words.find(word => word !== current.playerCallsign && word.length > 1) ?? words[0];
  const sequence = (current.chapterOneRx?.sequence ?? 0) + 1;
  const latest = { id: `${startedAt}:${sequence}`, text, wpm, segment };
  return {
    ...advanced,
    chapterOneRx: { source, sequence, latest,
      // Keep the meaningful exchange available even after the closing 73/SK.
      fallback: previous?.fallback ?? latest, selected: previous?.selected ?? null },
  };
}

export function rememberLessonHelp(current, id, { reveal = false } = {}) {
  const rx = current.chapterOneRx;
  if (!rx || rx.latest.id !== id || rx.source !== current.npc.callsign
    || ![QSO_PHASES.PLAYER_CQ, QSO_PHASES.PLAYER_RST_AND_73, QSO_PHASES.PLAYER_OPTIONAL_ANSWER].includes(current.phase)) return current;
  // Listening again is still listening. Only revealing text changes the independent-copy flag.
  const marked = reveal ? markQsoAssisted(current) : current;
  return rx.selected === rx.latest ? marked : { ...marked, chapterOneRx: { ...rx, selected: rx.latest } };
}

export function lessonReplayWpm(wpm, slow) {
  const speed = Number.isFinite(wpm) && wpm > 0 ? wpm : 18;
  return slow ? Math.max(1, Math.min(speed - 1, Math.round(speed * .65))) : speed;
}
