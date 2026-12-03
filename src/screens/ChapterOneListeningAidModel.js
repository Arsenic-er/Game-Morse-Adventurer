export function normalizeCopiedText(value) {
  return String(value ?? "").normalize("NFKC").toUpperCase().trim().replace(/\s+/g, " ");
}

export function practiceMatches(typed, segment) {
  const expected = normalizeCopiedText(segment);
  return expected !== "" && normalizeCopiedText(typed) === expected;
}

export function aidLanguage(language) {
  return ["zh-CN", "zh-TW"].includes(language) ? language : "en";
}

export const aidLabels = {
  "zh-CN": {
    live: "没听清？", liveLabel: "听抄助手：没听清？", practice: "再练刚才那一段",
    liveTitle: "再听一遍刚才的来电", liveNote: "只有你能听见回放，对方不会收到重发或减速请求。",
    drillTitle: "把刚才那一小段抄下来", drillNote: "这是刚才来电里的一小段，只练习，不记分。",
    replay: "原速重听", slow: "慢速听", reveal: "看电文和释义", conceal: "收起电文和释义",
    warning: "只在你查看电文时，这次通联才会记作文字辅助。", meaning: "这句在说什么",
    copy: "你听到的是", compare: "核对", solution: "看答案", concealSolution: "收起答案",
    match: "抄对了。", retry: "还差一点。再听一次，或展开答案对照。", problem: "这次没能播完，可以再试一次。",
    waiting: "正在回听…",
  },
  "zh-TW": {
    live: "沒聽清？", liveLabel: "聽抄助手：沒聽清？", practice: "再練剛才那一段",
    liveTitle: "再聽一遍剛才的來電", liveNote: "只有你能聽見重播，對方不會收到重發或減速請求。",
    drillTitle: "把剛才那一小段抄下來", drillNote: "這是剛才來電裡的一小段，只練習，不計分。",
    replay: "原速重聽", slow: "慢速聽", reveal: "看電文和釋義", conceal: "收起電文和釋義",
    warning: "只在你查看電文時，這次通聯才會記作文字輔助。", meaning: "這句在說什麼",
    copy: "你聽到的是", compare: "核對", solution: "看答案", concealSolution: "收起答案",
    match: "抄對了。", retry: "還差一點。再聽一次，或展開答案對照。", problem: "這次沒能播完，可以再試一次。",
    waiting: "正在重聽…",
  },
  en: {
    live: "Missed that?", liveLabel: "Listening help: missed that?", practice: "Practice a clip from this contact",
    liveTitle: "Listen again to the last transmission", liveNote: "Only you hear this replay. It does not request a repeat or a slower transmission.",
    drillTitle: "Copy a short clip from this contact", drillNote: "This clip comes from your last contact. Practice here does not affect your score.",
    replay: "Replay", slow: "Listen slowly", reveal: "Show message and meaning", conceal: "Hide message and meaning",
    warning: "Only revealing the message marks this contact as text-assisted.", meaning: "What it means",
    copy: "What did you hear?", compare: "Check", solution: "Show answer", concealSolution: "Hide answer",
    match: "That's it.", retry: "Not quite. Listen again or reveal the answer to compare.", problem: "The clip did not finish. You can try again.",
    waiting: "Replaying…",
  },
};
