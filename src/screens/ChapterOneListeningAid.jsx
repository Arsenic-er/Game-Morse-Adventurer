import { useId, useRef, useState } from "react";
import { explainReviewIncoming } from "../qso/reviewIncomingCaption.js";
import { aidLabels, aidLanguage, normalizeCopiedText, practiceMatches } from "./ChapterOneListeningAidModel.js";
import "./ChapterOneListeningAid.css";

const stationKeys = new Set(["Space", "KeyZ", "KeyX", "F2", "F3"]);

export function ChapterOneListeningAid(props) {
  const { packet, mode = "live" } = props;
  if (!packet?.id || !packet.text || (mode === "practice" && !packet.segment)) return null;
  // A newly received packet must never inherit a former packet's disclosure.
  return <ListeningAid key={JSON.stringify([mode, packet.id, packet.text])} {...props} mode={mode} />;
}
export default ChapterOneListeningAid;

function ListeningAid({ language, packet, mode, onReplay, onReveal, onDismissReplay, busy = false }) {
  const lang = aidLanguage(language);
  const t = aidLabels[lang];
  const practice = mode === "practice";
  const audioText = practice ? packet.segment : packet.text;
  const title = practice ? t.practice : t.live;
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState("");
  const [result, setResult] = useState("");
  const [playing, setPlaying] = useState(false);
  const [failedPlayback, setFailedPlayback] = useState(false);
  const playbackRequest = useRef(0);
  const pending = useRef(false);
  const toggleButton = useRef(null);
  const bodyId = useId();
  const answerId = useId();
  const inputId = useId();

  function closePanel() {
    playbackRequest.current += 1;
    pending.current = false;
    onDismissReplay?.();
    setOpen(false);
    setPlaying(false);
    setFailedPlayback(false);
    setRevealed(false);
    setResult("");
    setCopied("");
  }
  function protectStationKeys(event) {
    if (stationKeys.has(event.code)) event.stopPropagation();
    if (open && event.key === "Escape") {
      event.stopPropagation();
      if (event.type === "keydown") {
        closePanel();
        toggleButton.current?.focus();
      }
    }
  }
  async function replay(slow) {
    if (busy || pending.current || !onReplay) return;
    const request = ++playbackRequest.current;
    pending.current = true;
    setPlaying(true);
    setFailedPlayback(false);
    try {
      const ok = await onReplay(audioText, { slow });
      if (request === playbackRequest.current && ok === false) setFailedPlayback(true);
    } catch {
      if (request === playbackRequest.current) setFailedPlayback(true);
    } finally {
      if (request === playbackRequest.current) {
        pending.current = false;
        setPlaying(false);
      }
    }
  }
  function toggleAnswer() {
    if (!revealed && !practice) onReveal?.();
    setRevealed(!revealed);
  }
  return <section className={"listening-aid listening-aid--" + mode} data-testid="chapter-one-listening-aid"
    data-mode={mode} data-playing={playing} lang={lang} aria-label={practice ? t.practice : t.liveLabel}
    onKeyDown={protectStationKeys} onKeyUp={protectStationKeys}>
    <button className="listening-aid-trigger" data-action="aid-toggle" type="button" ref={toggleButton}
      aria-label={practice ? t.practice : t.liveLabel} aria-expanded={open} aria-controls={open ? bodyId : undefined}
      onClick={() => open ? closePanel() : setOpen(true)}><span aria-hidden="true">{open ? "−" : "+"}</span> {title}</button>
    {open && <div id={bodyId} className="listening-aid-body">
      <strong>{practice ? t.drillTitle : t.liveTitle}</strong>
      <p>{practice ? t.drillNote : t.liveNote}</p>
      <div className="listening-aid-actions">
        <button type="button" data-action="aid-replay" disabled={busy || playing || !onReplay} onClick={() => replay(false)}>{t.replay}</button>
        <button type="button" data-action="aid-slow" disabled={busy || playing || !onReplay} onClick={() => replay(true)}>{t.slow}</button>
      </div>
      {(playing || failedPlayback) && <span className="listening-aid-status" role="status">{playing ? t.waiting : t.problem}</span>}
      {practice && <form className="listening-aid-drill" onSubmit={event => {
        event.preventDefault();
        if (normalizeCopiedText(copied)) setResult(practiceMatches(copied, audioText) ? "match" : "retry");
      }}>
        <label htmlFor={inputId}>{t.copy}</label>
        <div className="listening-aid-actions">
          <input id={inputId} data-testid="aid-copy" value={copied} maxLength={100} autoComplete="off"
            autoCapitalize="characters" spellCheck={false} onChange={event => { setCopied(event.target.value); setResult(""); }} />
          <button type="submit" data-action="aid-compare" disabled={!normalizeCopiedText(copied)}>{t.compare}</button>
        </div>
        {result && <span role="status" data-testid="aid-feedback" data-result={result}>{t[result]}</span>}
      </form>}
      {!practice && <p className="listening-aid-warning">{t.warning}</p>}
      <button type="button" data-action="aid-reveal" aria-expanded={revealed} aria-controls={revealed ? answerId : undefined} onClick={toggleAnswer}>
        {practice ? (revealed ? t.concealSolution : t.solution) : (revealed ? t.conceal : t.reveal)}
      </button>
      {revealed && <div className="listening-aid-answer" id={answerId}>
        <code lang="en" data-testid="aid-wire">{audioText}</code>
        {!practice && <><strong>{t.meaning}</strong><ul data-testid="aid-meaning">
          {explainReviewIncoming(packet.text, lang).map((line, i) => <li key={i}>{line}</li>)}
        </ul></>}
      </div>}
    </div>}
  </section>;
}
