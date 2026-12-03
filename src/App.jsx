import {advanceChapterFifteenPresentation,chooseChapterFifteenGoal,sealChapterFifteenPresentation,chapterFifteenStoryModel,canContinueChapterFifteen} from "./game/chapterFifteenStory.js";
import {advanceChapterFourteenPresentation,chapterFourteenStoryModel} from "./game/chapterFourteenStory.js";
import {advanceChapterThirteenPresentation,chapterThirteenStoryModel} from "./game/chapterThirteenStory.js";
import {advanceChapterTwelvePresentation,chapterTwelveStoryModel} from "./game/chapterTwelveStory.js";
import {advanceChapterElevenPresentation,chapterElevenStoryModel} from "./game/chapterElevenStory.js";
import {advanceChapterTenPresentation,chapterTenStoryModel} from "./game/chapterTenStory.js";
import { advanceChapterNinePresentation, chapterNineStoryModel } from "./game/chapterNineStory.js";
import { advanceChapterEightPresentation, chapterEightStoryModel } from "./game/chapterEightStory.js";
import { advanceChapterSevenPresentation, chapterSevenStoryModel } from "./game/chapterSevenStory.js";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { advanceChapterOnePresentation, chapterOneStoryModel } from "./game/chapterOneStory.js";
import { advanceChapterTwoPresentation, chapterTwoStoryModel } from "./game/chapterTwoStory.js";
import { advanceChapterThreePresentation, chapterThreeStoryModel } from "./game/chapterThreeStory.js";
import { advanceChapterFourPresentation, chapterFourStoryModel } from "./game/chapterFourStory.js";
import { advanceChapterFivePresentation, chapterFiveStoryModel } from "./game/chapterFiveStory.js";
import { advanceChapterSixPresentation, chapterSixStoryModel } from "./game/chapterSixStory.js";
import { bootstrapChapterOneLocalReview } from "./game/chapterOneLocalReview.js";
import {
  ArrowCounterClockwise, ArrowLeft, BookOpenText, Broadcast, Check, FloppyDisk, GearSix,
  GlobeHemisphereWest, GridFour, Lightning, MapTrifold, MusicNotes, Play,
  Power, Question, Radio, SpeakerHigh, SpeakerSlash, Translate, X,
} from "@phosphor-icons/react";
import { NetworkIndicator } from "./components/NetworkIndicator.jsx";
import {
  GuidanceChoices, QsoBriefingModal, QsoDutyCoach, normalizeQsoGuidance,
  qsoCoachText, qsoErrorMessage,
} from "./components/QsoDutyCoach.jsx";
import {
  DEFAULT_AUTOMATIC_KEY_WPM,
  MAX_AUTOMATIC_KEY_WPM,
  MIN_AUTOMATIC_KEY_WPM,
  normalizeAutomaticKeyWpm,
} from "./cw/automaticKeyer.js";
import { useCwCore } from "./cw/useCwCore.js";
import { tailPreview } from "./cw/display.js";
import { CLEAR_INPUT_GESTURE_LENGTH, scoreDecodedText } from "./cw/inputAnalyzer.js";
import { LocationArtwork } from "./game/LocationArtwork.jsx";
import { getAccessory } from "./game/accessoryCatalog.js";
import { getAntenna } from "./game/antennaCatalog.js";
import { equipmentName, getTransmitter } from "./game/equipmentCatalog.js";
import { equipOwnedItem, purchaseItem } from "./game/economy.js";
import { settleAchievementRewards } from "./game/achievements.js";
import { settleLightsRun } from "./game/lightsSettlement.js";
import { normalizeExpeditionState } from "./game/expeditionRun.js";
import { settleExpeditionRun } from "./game/expeditionSettlement.js";
import { confirmQslChoice, createExpeditionQslRecord, normalizeQslRecords } from "./game/qslRecords.js";
import { normalizeQslStoryState } from "./game/qslStoryRun.js";
import { settleQslStoryRun } from "./game/qslStorySettlement.js";
import { normalizeServiceNetState } from "./game/serviceNetRun.js";
import { settleServiceNetRun } from "./game/serviceNetSettlement.js";
import { normalizeCoordinateRelayState } from "./game/coordinateRelayRun.js";
import { settleCoordinateRelayRun } from "./game/coordinateRelaySettlement.js";
import { normalizeContestState } from "./game/contestRun.js";
import { normalizeListeningState } from "./game/listeningRun.js";
import { normalizeStormRelayState } from "./game/stormRelayRun.js";
import { normalizeNightOperationsState } from "./game/nightOperationsRun.js";
import { normalizeFinalPromiseState } from "./game/finalPromiseRun.js";
import {
  STORY_CONTINUATION_STATE_VERSION, normalizeStoryContinuationState,
} from "./game/storyContinuationState.js";
import { createActivityPlaybackLifecycle, registerActivityPlaybackVisibility } from "./game/lightsUiModel.js";
import { getLocation, toPropagationLocation } from "./game/locations.js";
import {
  abandonMission, acceptMission, claimMission, targetCallsignForActiveMission,
} from "./game/missionSystem.js";
import { unlockTechnology } from "./game/technologyTree.js";
import {
  loadActiveSaveId, loadSaves, persistActiveSaveId, persistSaves,
} from "./game/saveStore.js";
import { WORLD_CALENDAR_HEARTBEAT_MS } from "./game/worldCalendar.js";
import {
  isWorldCalendarGameplayActive, touchActiveWorldCalendarSaves,
} from "./game/worldCalendarHeartbeat.js";
import { practiceStatsByMode, recordPracticeAttempt, updatePracticePreference } from "./practice/practiceRecords.js";
import { PropagationMap } from "./propagation/PropagationMap.jsx";
import {
  channelProfileForLevel, generatePropagationMap, NPC_STATIONS, selectNpcForQso, selectNpcListenerForCq,
} from "./propagation/propagationEngine.js";
import {
  QSO_PHASES, createQso, createQsoLogEntry, markQsoAssisted, onNpcPlaybackFinished,
  qsoCanAcceptPlayer, qsoNeedsNpcPlayback, resolveCqResponse, restartQso, submitPlayerMessage,
} from "./qso/qsoEngine.js";
import { responseDelayForNpc } from "./qso/operatorProfiles.js";
import { qsoRepeatNoticeCopy } from "./qso/qsoRepeatNotice.js";
import { lessonReplayWpm, receiveLessonPacket, rememberLessonHelp } from "./qso/chapterOneListeningAid.js";

import { recordCompletedQso } from "./qso/qsoLog.js";
import {
  OPERATOR_RELATIONSHIPS_VERSION, operatorEncounterId, recordOperatorEncounter,
} from "./qso/operatorRelationships.js";
import { QSO_EXIT_RISKS, qsoExitRisk } from "./qso/qsoExitGuard.js";
import { QsoLeaveConfirmModal } from "./screens/QsoLeaveConfirmModal.jsx";
import { LANGUAGES, loadLanguagePreference, persistLanguagePreference } from "./i18n/languageRegistry.js";
import { ChapterMediaStage } from "./media/ChapterMediaStage.jsx";
import { chapterForScreen } from "./media/chapterMediaCatalog.js";
import {
  loadChapterMediaSettings, normalizeChapterMediaSettings, persistChapterMediaSettings,
} from "./media/chapterMediaSettings.js";

const QsoResultModal = lazy(() => import("./screens/QsoResultModal.jsx")
  .then(({ QsoResultModal: component }) => ({ default: component })));
const PracticeScreen = lazy(() => import("./practice/PracticeScreen.jsx")
  .then(({ PracticeScreen: component }) => ({ default: component })));
const HomeScreen = lazy(() => import("./screens/HomeScreen.jsx")
  .then(({ HomeScreen: component }) => ({ default: component })));
const LightsEventScreen = lazy(() => import("./screens/LightsEventScreen.jsx")
  .then(({ LightsEventScreen: component }) => ({ default: component })));
const ExpeditionScreen = lazy(() => import("./screens/ExpeditionScreen.jsx")
  .then(({ ExpeditionScreen: component }) => ({ default: component })));
const QslStoryScreen = lazy(() => import("./screens/QslStoryScreen.jsx")
  .then(({ QslStoryScreen: component }) => ({ default: component })));
const ServiceNetScreen = lazy(() => import("./screens/ServiceNetScreen.jsx")
  .then(({ ServiceNetScreen: component }) => ({ default: component })));
const CoordinateRelayScreen = lazy(() => import("./screens/CoordinateRelayScreen.jsx")
  .then(({ CoordinateRelayScreen: component }) => ({ default: component })));
const ContestScreen = lazy(() => import("./screens/ContestScreen.jsx")
  .then(({ ContestScreen: component }) => ({ default: component })));
const ListeningScreen = lazy(() => import("./screens/ListeningScreen.jsx")
  .then(({ ListeningScreen: component }) => ({ default: component })));
const StormRelayScreen = lazy(() => import("./screens/StormRelayScreen.jsx")
  .then(({ StormRelayScreen: component }) => ({ default: component })));
const NightOperationsScreen = lazy(() => import("./screens/NightOperationsScreen.jsx")
  .then(({ NightOperationsScreen: component }) => ({ default: component })));
const FinalPromiseScreen = lazy(() => import("./screens/FinalPromiseScreen.jsx")
  .then(({ FinalPromiseScreen: component }) => ({ default: component })));
const ChapterSevenStoryScreen = lazy(() => import("./screens/ChapterSevenStoryScreen.jsx")
  .then(({ ChapterSevenStoryScreen: component }) => ({ default: component })));
const ChapterEightStoryScreen = lazy(() => import("./screens/ChapterEightStoryScreen.jsx")
  .then(({ ChapterEightStoryScreen: component }) => ({ default: component })));
const ChapterNineStoryScreen = lazy(() => import("./screens/ChapterNineStoryScreen.jsx")
  .then(({ ChapterNineStoryScreen: component }) => ({ default: component })));
const ChapterTwelveStoryScreen = lazy(() => import("./screens/ChapterTwelveStoryScreen.jsx")
  .then(({ ChapterTwelveStoryScreen: component }) => ({ default: component })));
const ChapterThirteenStoryScreen = lazy(() => import("./screens/ChapterThirteenStoryScreen.jsx")
  .then(({ ChapterThirteenStoryScreen: component }) => ({ default: component })));
const ChapterFifteenStoryScreen = lazy(() => import("./screens/ChapterFifteenStoryScreen.jsx").then(({ChapterFifteenStoryScreen: component}) => ({default:component})));
const ChapterFourteenStoryScreen = lazy(() => import("./screens/ChapterFourteenStoryScreen.jsx")
  .then(({ ChapterFourteenStoryScreen: component }) => ({ default: component })));
const ChapterElevenStoryScreen = lazy(() => import("./screens/ChapterElevenStoryScreen.jsx")
  .then(({ ChapterElevenStoryScreen: component }) => ({ default: component })));
const ChapterTenStoryScreen = lazy(() => import("./screens/ChapterTenStoryScreen.jsx")
  .then(({ ChapterTenStoryScreen: component }) => ({ default: component })));
const ChapterSixStoryScreen = lazy(() => import("./screens/ChapterSixStoryScreen.jsx")
  .then(({ ChapterSixStoryScreen: component }) => ({ default: component })));
const ChapterFiveStoryScreen = lazy(() => import("./screens/ChapterFiveStoryScreen.jsx")
  .then(({ ChapterFiveStoryScreen: component }) => ({ default: component })));
const ChapterFourStoryScreen = lazy(() => import("./screens/ChapterFourStoryScreen.jsx")
  .then(({ ChapterFourStoryScreen: component }) => ({ default: component })));
const ChapterThreeStoryScreen = lazy(() => import("./screens/ChapterThreeStoryScreen.jsx")
  .then(({ ChapterThreeStoryScreen: component }) => ({ default: component })));
const ChapterTwoStoryScreen = lazy(() => import("./screens/ChapterTwoStoryScreen.jsx")
  .then(({ ChapterTwoStoryScreen: component }) => ({ default: component })));
const ChapterOneStoryScreen = lazy(() => import("./screens/ChapterOneStoryScreen.jsx")
  .then(({ ChapterOneStoryScreen: component }) => ({ default: component })));
const ChapterOneLocalMenu = lazy(() => import("./screens/ChapterOneLocalMenu.jsx")
  .then(({ ChapterOneLocalMenu: component }) => ({ default: component })));
const ChapterOneReviewScreen = lazy(() => import("./screens/ChapterOneReviewScreen.jsx")
  .then(({ ChapterOneReviewScreen: component }) => ({ default: component })));
const ChapterOneListeningAid = lazy(() => import("./screens/ChapterOneListeningAid.jsx"));
const ReviewIncomingCaption = lazy(() => import("./components/ReviewIncomingCaption.jsx")
  .then(({ ReviewIncomingCaption: component }) => ({ default: component })));
const SaveSelectScreen = lazy(() => import("./screens/SaveSelectScreen.jsx")
  .then(({ SaveSelectScreen: component }) => ({ default: component })));
const StationManualModal = lazy(() => import("./screens/StationManualModal.jsx")
  .then(({ StationManualModal: component }) => ({ default: component })));
const AchievementNotification = lazy(() => import("./screens/AchievementsModal.jsx")
  .then(({ AchievementNotification: component }) => ({ default: component })));

const ASSETS = {
  room: "./assets/radio-room-bg.png",
  boardOff: "./assets/squid01-board-off.png",
  boardOn: "./assets/squid01-board-on.png",
  manual: "./assets/manual-key.png",
  automatic: "./assets/automatic-key.png",
  world: "./assets/world-map.png",
  propagation: "./assets/propagation-map.png",
};

const QA_OPTIONAL_NPC_CALLSIGNS = new Set(["SIM3RA", "SIM5TU", "SIM2DX", "SIM8CW", "SIM6JP"]);

const BUILD_VERSION = "0.45.0";
const ANTENNA_STATUS = {
  "zh-CN": { missing: "未装备天线，射频通联已停用", equip: "请在管理中心的仓库内装备天线" },
  "zh-TW": { missing: "未裝備天線，射頻通聯已停用", equip: "請在管理中心的倉庫內裝備天線" },
  ja: { missing: "アンテナ未装備のため無線交信は停止中", equip: "管理センターの倉庫でアンテナを装備してください" },
  en: { missing: "No antenna equipped — RF operation disabled", equip: "Equip an antenna in the Management Center warehouse" },
  es: { missing: "No hay antena equipada — operación RF desactivada", equip: "Equipa una antena en el almacén del Centro de Gestión" },
  de: { missing: "Keine Antenne ausgerüstet — Funkbetrieb deaktiviert", equip: "Rüste im Lager des Verwaltungszentrums eine Antenne aus" },
  ru: { missing: "Антенна не установлена — радиосвязь отключена", equip: "Установите антенну на складе Центра управления" },
};

const COPY = {
  "zh-CN": {
    subtitle: "业余无线电台站模拟", newGame: "开始值守", continue: "继续值守", practice: "CW 练习台", fieldGuide: "台站手册", callsignDisclaimer: "本游戏内所有呼号均与现实生活中的真实呼号无关，如有雷同，纯属巧合。",
    prototype: "M5 完整原型", language: "语言", settings: "设置", close: "关闭", interface: "界面语言",
    keyType: "电键类型", manual: "手键", automatic: "自动键", manualHint: "按住空格键发射；连续 7 个点或划清空输入",
    automaticHint: "Z 短音 / X 长音；长按连续发报；连续 7 个同类点划清空输入", automaticSpeed: "自动键速度", automaticSpeedHint: "仅影响自动键；手键速度仍由系统检测", configuredSpeed: "自动键速度", apply: "应用设置", station: "值守台", log: "通联日志", time: "时间",
    call: "呼号", frequency: "频率", mode: "模式", contact: "当前通联", sent: "发送", received: "接收",
    location: "位置", notes: "备注", newContact: "新建通联", clearInput: "清空输入", propagation: "传播预览",
    openMap: "打开传播大图", detected: "系统自动识别", detectedSpeed: "识别速度", tx: "发射", idle: "接收中",
    reply: "回应", send: "发送", saveLog: "保存日志", saved: "日志已保存", map: "传播地图",
    worldMode: "普通世界地图", heatMode: "传播等级地图", legend: "传播等级", back: "返回开始界面",
    qsoReady: "等待对方台结束呼叫…", qsoReply: "正在发送回应…", qsoSent: "回应已发出，等待回报…",
    fixedToneHint: "套件音调固定；自动键速度可调，手键速度由系统检测", filterActive: "500 Hz 滤波", playCq: "播放 CQ", replayInput: "回放输入", target: "目标",
    decoded: "解码", accuracy: "发报准确率", rhythm: "节奏", powerOn: "开机", powerOff: "关机", cwReady: "CW 核心就绪", cwPlaying: "正在播放标准 CQ",
    cwKeying: "正在记录发报", cwReplay: "正在回放输入", cwCaptured: "输入已记录", cwReceiving: "接收 CW",
    playNpc: "播放对方", submitReply: "发送回应", restartQso: "重新开始", money: "金钱", sim: "虚构台站", propLevel: "传播等级",
    phaseWaiting: "等待播放 NPC 呼叫", phaseReply: "请发送双方呼号", phaseNpcRst: "等待播放对方 RST", phasePlayerRst: "请发送 RST 与 73",
    phaseFinal: "等待播放 73 / SK", phaseComplete: "通联完成，可写入日志", phaseFailed: "通联失败，请重新开始", invalidReply: "回应格式不正确",
  },
  "zh-TW": {
    subtitle: "業餘無線電臺站模擬", newGame: "開始值守", continue: "繼續值守", practice: "CW 練習臺", fieldGuide: "臺站手冊", callsignDisclaimer: "本遊戲內所有呼號均與現實生活中的真實呼號無關，如有雷同，純屬巧合。",
    prototype: "M5 完整原型", language: "語言", settings: "設定", close: "關閉", interface: "介面語言",
    keyType: "電鍵類型", manual: "手鍵", automatic: "自動鍵", manualHint: "按住空白鍵發射；連續 7 個點或劃清除輸入",
    automaticHint: "Z 短音 / X 長音；長按連續發報；連續 7 個同類點劃清除輸入", automaticSpeed: "自動鍵速度", automaticSpeedHint: "僅影響自動鍵；手鍵速度仍由系統偵測", configuredSpeed: "自動鍵速度", apply: "套用設定", station: "值守臺", log: "通聯日誌", time: "時間",
    call: "呼號", frequency: "頻率", mode: "模式", contact: "目前通聯", sent: "發送", received: "接收",
    location: "位置", notes: "備註", newContact: "新建通聯", clearInput: "清除輸入", propagation: "傳播預覽",
    openMap: "開啟傳播大圖", detected: "系統自動識別", detectedSpeed: "識別速度", tx: "發射", idle: "接收中",
    reply: "回應", send: "發送", saveLog: "儲存日誌", saved: "日誌已儲存", map: "傳播地圖",
    worldMode: "普通世界地圖", heatMode: "傳播等級地圖", legend: "傳播等級", back: "返回開始介面",
    qsoReady: "等待對方臺結束呼叫…", qsoReply: "正在發送回應…", qsoSent: "回應已發出，等待回報…",
    fixedToneHint: "套件音調固定；自動鍵速度可調，手鍵速度由系統偵測", filterActive: "500 Hz 濾波", playCq: "播放 CQ", replayInput: "重播輸入", target: "目標",
    decoded: "解碼", accuracy: "發報準確率", rhythm: "節奏", powerOn: "開機", powerOff: "關機", cwReady: "CW 核心就緒", cwPlaying: "正在播放標準 CQ",
    cwKeying: "正在記錄發報", cwReplay: "正在重播輸入", cwCaptured: "輸入已記錄", cwReceiving: "接收 CW",
    playNpc: "播放對方", submitReply: "發送回應", restartQso: "重新開始", money: "金錢", sim: "虛構臺站", propLevel: "傳播等級",
    phaseWaiting: "等待播放 NPC 呼叫", phaseReply: "請發送雙方呼號", phaseNpcRst: "等待播放對方 RST", phasePlayerRst: "請發送 RST 與 73",
    phaseFinal: "等待播放 73 / SK", phaseComplete: "通聯完成，可寫入日誌", phaseFailed: "通聯失敗，請重新開始", invalidReply: "回應格式不正確",
  },
  ja: {
    subtitle: "アマチュア無線局シミュレーター", newGame: "運用を開始", continue: "運用を続ける", practice: "CW 練習台", fieldGuide: "局運用ガイド", callsignDisclaimer: "ゲーム内のコールサインは実在するコールサインとは無関係です。類似があってもすべて偶然です。",
    prototype: "M5 完成プロトタイプ", language: "言語", settings: "設定", close: "閉じる", interface: "表示言語",
    keyType: "電鍵タイプ", manual: "縦振り電鍵", automatic: "オートキー", manualHint: "スペースを押して送信・同じ短点または長点を7回連続送信すると入力消去",
    automaticHint: "Z 短点 / X 長点・長押しで連続送信・同じ点を7回連続で入力消去", automaticSpeed: "オートキー速度", automaticSpeedHint: "オートキーにのみ適用。縦振り電鍵の速度は自動検出されます", configuredSpeed: "設定速度", apply: "設定を適用", station: "運用卓", log: "交信ログ", time: "時刻",
    call: "コール", frequency: "周波数", mode: "モード", contact: "現在の交信", sent: "送信", received: "受信",
    location: "位置", notes: "メモ", newContact: "新規交信", clearInput: "入力をクリア", propagation: "伝搬プレビュー",
    openMap: "伝搬マップを開く", detected: "システム自動認識", detectedSpeed: "認識速度", tx: "送信", idle: "受信中",
    reply: "応答", send: "送信", saveLog: "ログ保存", saved: "ログを保存しました", map: "伝搬マップ",
    worldMode: "通常の世界地図", heatMode: "伝搬レベル地図", legend: "伝搬レベル", back: "開始画面へ戻る",
    qsoReady: "相手局の呼出終了を待っています…", qsoReply: "応答を送信中…", qsoSent: "応答を送信しました。レポート待ち…",
    fixedToneHint: "音程は固定です。オートキー速度は調整でき、縦振り電鍵は自動検出されます", filterActive: "500 Hz フィルター", playCq: "CQ を再生", replayInput: "入力を再生", target: "目標",
    decoded: "復号", accuracy: "送信正確度", rhythm: "リズム", powerOn: "電源オン", powerOff: "電源オフ", cwReady: "CW コア準備完了", cwPlaying: "標準 CQ を再生中",
    cwKeying: "送信を記録中", cwReplay: "入力を再生中", cwCaptured: "入力を記録しました", cwReceiving: "CW 受信中",
    playNpc: "相手局を再生", submitReply: "応答を送信", restartQso: "やり直す", money: "所持金", sim: "架空局", propLevel: "伝搬レベル",
    phaseWaiting: "NPC の CQ を再生してください", phaseReply: "両局のコールを送信", phaseNpcRst: "相手局の RST を再生", phasePlayerRst: "RST と 73 を送信",
    phaseFinal: "73 / SK を再生", phaseComplete: "交信完了・ログ保存可能", phaseFailed: "交信失敗・やり直してください", invalidReply: "応答形式が正しくありません",
  },
  en: {
    subtitle: "Amateur Radio Station Simulator", newGame: "Begin Watch", continue: "Continue Watch", practice: "CW Practice", fieldGuide: "Station Manual", callsignDisclaimer: "All callsigns in this game are unrelated to real-world callsigns. Any resemblance is purely coincidental.",
    prototype: "M5 Complete Prototype", language: "Language", settings: "Settings", close: "Close", interface: "Interface language",
    keyType: "Key type", manual: "Straight key", automatic: "Automatic paddle", manualHint: "Hold Space to transmit; 7 consecutive dots or dashes clear the input",
    automaticHint: "Z sends dots / X sends dashes; hold to repeat; 7 identical elements clear the input", automaticSpeed: "Automatic key speed", automaticSpeedHint: "Affects the automatic key only; straight-key speed remains auto-detected", configuredSpeed: "Keyer speed", apply: "Apply settings", station: "Station watch", log: "QSO log", time: "Time",
    call: "Callsign", frequency: "Frequency", mode: "Mode", contact: "Current QSO", sent: "Sent", received: "Received",
    location: "Location", notes: "Notes", newContact: "New QSO", clearInput: "Clear input", propagation: "Propagation",
    openMap: "Open propagation map", detected: "System auto detect", detectedSpeed: "Detected speed", tx: "Transmit", idle: "Receiving",
    reply: "Reply", send: "Send", saveLog: "Save log", saved: "Log saved", map: "Propagation map",
    worldMode: "Normal world map", heatMode: "Propagation level map", legend: "Propagation level", back: "Back to title",
    qsoReady: "Waiting for the calling station…", qsoReply: "Sending reply…", qsoSent: "Reply sent. Waiting for report…",
    fixedToneHint: "Kit tone is fixed; automatic-key speed is adjustable and straight-key speed is auto-detected", filterActive: "500 Hz filter", playCq: "Play CQ", replayInput: "Replay input", target: "Target",
    decoded: "Decoded", accuracy: "Transmit accuracy", rhythm: "Rhythm", powerOn: "Power on", powerOff: "Power off", cwReady: "CW core ready", cwPlaying: "Playing standard CQ",
    cwKeying: "Recording keying", cwReplay: "Replaying input", cwCaptured: "Input captured", cwReceiving: "Receiving CW",
    playNpc: "Play station", submitReply: "Send reply", restartQso: "Restart", money: "Money", sim: "Fictional station", propLevel: "Propagation level",
    phaseWaiting: "Play the NPC calling message", phaseReply: "Send both callsigns", phaseNpcRst: "Play the NPC RST", phasePlayerRst: "Send RST and 73",
    phaseFinal: "Play 73 / SK", phaseComplete: "QSO complete; save the log", phaseFailed: "QSO failed; restart", invalidReply: "Reply format is not valid",
  },
  es: {
    subtitle: "Simulador de estación de radioaficionado", newGame: "Iniciar guardia", continue: "Continuar guardia", practice: "Práctica de CW", fieldGuide: "Manual de estación", callsignDisclaimer: "Todos los indicativos de este juego son ajenos a los indicativos reales. Cualquier parecido es pura coincidencia.",
    prototype: "Prototipo completo M5", language: "Idioma", settings: "Ajustes", close: "Cerrar", interface: "Idioma de la interfaz",
    keyType: "Tipo de manipulador", manual: "Manipulador vertical", automatic: "Pala automática", manualHint: "Mantén Espacio para transmitir; 7 puntos o rayas seguidos borran la entrada",
    automaticHint: "Z envía puntos / X envía rayas; mantén para repetir; 7 elementos iguales borran la entrada", automaticSpeed: "Velocidad de la pala automática", automaticSpeedHint: "Solo afecta a la pala automática; la velocidad del manipulador vertical se detecta automáticamente", configuredSpeed: "Velocidad del manipulador", apply: "Aplicar ajustes", station: "Guardia de estación", log: "Registro QSO", time: "Hora",
    call: "Indicativo", frequency: "Frecuencia", mode: "Modo", contact: "QSO actual", sent: "Enviado", received: "Recibido",
    location: "Ubicación", notes: "Notas", newContact: "Nuevo QSO", clearInput: "Borrar entrada", propagation: "Propagación",
    openMap: "Abrir mapa de propagación", detected: "Detección automática", detectedSpeed: "Velocidad detectada", tx: "Transmitir", idle: "Recibiendo",
    reply: "Responder", send: "Enviar", saveLog: "Guardar registro", saved: "Registro guardado", map: "Mapa de propagación",
    worldMode: "Mapa mundial normal", heatMode: "Mapa de nivel de propagación", legend: "Nivel de propagación", back: "Volver al inicio",
    qsoReady: "Esperando a que termine la llamada de la otra estación…", qsoReply: "Enviando respuesta…", qsoSent: "Respuesta enviada. Esperando reporte…",
    fixedToneHint: "El tono del kit es fijo; la velocidad automática es ajustable y la manual se detecta", filterActive: "Filtro de 500 Hz", playCq: "Reproducir CQ", replayInput: "Reproducir entrada", target: "Objetivo",
    decoded: "Decodificado", accuracy: "Precisión de transmisión", rhythm: "Ritmo", powerOn: "Encender", powerOff: "Apagar", cwReady: "Núcleo CW listo", cwPlaying: "Reproduciendo CQ estándar",
    cwKeying: "Grabando manipulación", cwReplay: "Reproduciendo entrada", cwCaptured: "Entrada capturada", cwReceiving: "Recibiendo CW",
    playNpc: "Reproducir estación", submitReply: "Enviar respuesta", restartQso: "Reiniciar", money: "Dinero", sim: "Estación ficticia", propLevel: "Nivel de propagación",
    phaseWaiting: "Reproduce la llamada de la estación NPC", phaseReply: "Envía ambos indicativos", phaseNpcRst: "Reproduce el RST de la estación NPC", phasePlayerRst: "Envía RST y 73",
    phaseFinal: "Reproduce 73 / SK", phaseComplete: "QSO completado; guarda el registro", phaseFailed: "QSO fallido; reinicia", invalidReply: "El formato de respuesta no es válido",
  },
  de: {
    subtitle: "Amateurfunk-Stationssimulator", newGame: "Funkwache beginnen", continue: "Funkwache fortsetzen", practice: "CW-Training", fieldGuide: "Stationshandbuch", callsignDisclaimer: "Alle Rufzeichen in diesem Spiel stehen in keinem Zusammenhang mit realen Rufzeichen. Ähnlichkeiten sind rein zufällig.",
    prototype: "Vollständiger M5-Prototyp", language: "Sprache", settings: "Einstellungen", close: "Schließen", interface: "Oberflächensprache",
    keyType: "Tastentyp", manual: "Handtaste", automatic: "Automatische Taste", manualHint: "Leertaste zum Senden halten; 7 gleiche Punkte oder Striche löschen die Eingabe",
    automaticHint: "Z sendet Punkte / X Striche; halten zum Wiederholen; 7 gleiche Elemente löschen die Eingabe", automaticSpeed: "Tempo der automatischen Taste", automaticSpeedHint: "Wirkt nur auf die automatische Taste; das Tempo der Handtaste wird automatisch erkannt", configuredSpeed: "Tasttempo", apply: "Einstellungen anwenden", station: "Funkwache", log: "QSO-Log", time: "Zeit",
    call: "Rufzeichen", frequency: "Frequenz", mode: "Betriebsart", contact: "Aktuelles QSO", sent: "Gesendet", received: "Empfangen",
    location: "Standort", notes: "Notizen", newContact: "Neues QSO", clearInput: "Eingabe löschen", propagation: "Ausbreitung",
    openMap: "Ausbreitungskarte öffnen", detected: "Automatisch erkannt", detectedSpeed: "Erkanntes Tempo", tx: "Senden", idle: "Empfang",
    reply: "Antwort", send: "Senden", saveLog: "Log speichern", saved: "Log gespeichert", map: "Ausbreitungskarte",
    worldMode: "Normale Weltkarte", heatMode: "Karte der Ausbreitungsstufe", legend: "Ausbreitungsstufe", back: "Zurück zum Titel",
    qsoReady: "Warten auf das Ende des Gegenrufs…", qsoReply: "Antwort wird gesendet…", qsoSent: "Antwort gesendet. Warte auf Rapport…",
    fixedToneHint: "Der Bausatzton ist fest; das Automatiktasten-Tempo ist einstellbar, Handtasten-Tempo wird erkannt", filterActive: "500-Hz-Filter", playCq: "CQ abspielen", replayInput: "Eingabe abspielen", target: "Ziel",
    decoded: "Dekodiert", accuracy: "Sendegenauigkeit", rhythm: "Rhythmus", powerOn: "Einschalten", powerOff: "Ausschalten", cwReady: "CW-Kern bereit", cwPlaying: "Standard-CQ wird abgespielt",
    cwKeying: "Tastung wird aufgezeichnet", cwReplay: "Eingabe wird abgespielt", cwCaptured: "Eingabe erfasst", cwReceiving: "CW-Empfang",
    playNpc: "Station abspielen", submitReply: "Antwort senden", restartQso: "Neu starten", money: "Geld", sim: "Fiktive Station", propLevel: "Ausbreitungsstufe",
    phaseWaiting: "Ruf der NPC-Station abspielen", phaseReply: "Beide Rufzeichen senden", phaseNpcRst: "RST der NPC-Station abspielen", phasePlayerRst: "RST und 73 senden",
    phaseFinal: "73 / SK abspielen", phaseComplete: "QSO abgeschlossen; Log speichern", phaseFailed: "QSO fehlgeschlagen; neu starten", invalidReply: "Antwortformat ist ungültig",
  },
  ru: {
    subtitle: "Симулятор любительской радиостанции", newGame: "Начать дежурство", continue: "Продолжить дежурство", practice: "Практика CW", fieldGuide: "Руководство станции", callsignDisclaimer: "Все позывные в этой игре не связаны с реальными позывными. Любые совпадения случайны.",
    prototype: "Полный прототип M5", language: "Язык", settings: "Настройки", close: "Закрыть", interface: "Язык интерфейса",
    keyType: "Тип ключа", manual: "Ручной ключ", automatic: "Автоматический ключ", manualHint: "Удерживайте Пробел для передачи; 7 одинаковых точек или тире очищают ввод",
    automaticHint: "Z передаёт точки / X тире; удерживайте для повтора; 7 одинаковых элементов очищают ввод", automaticSpeed: "Скорость автоматического ключа", automaticSpeedHint: "Влияет только на автоматический ключ; скорость ручного ключа определяется автоматически", configuredSpeed: "Скорость ключа", apply: "Применить настройки", station: "Дежурство", log: "Журнал QSO", time: "Время",
    call: "Позывной", frequency: "Частота", mode: "Режим", contact: "Текущее QSO", sent: "Передано", received: "Принято",
    location: "Место", notes: "Заметки", newContact: "Новое QSO", clearInput: "Очистить ввод", propagation: "Прохождение",
    openMap: "Открыть карту прохождения", detected: "Автоопределение", detectedSpeed: "Определённая скорость", tx: "Передача", idle: "Приём",
    reply: "Ответ", send: "Передать", saveLog: "Сохранить журнал", saved: "Журнал сохранён", map: "Карта прохождения",
    worldMode: "Обычная карта мира", heatMode: "Карта уровня прохождения", legend: "Уровень прохождения", back: "Назад к заставке",
    qsoReady: "Ожидание окончания вызова другой станции…", qsoReply: "Передача ответа…", qsoSent: "Ответ передан. Ожидание рапорта…",
    fixedToneHint: "Тон набора фиксирован; скорость автоматического ключа регулируется, ручного — определяется", filterActive: "Фильтр 500 Гц", playCq: "Воспроизвести CQ", replayInput: "Воспроизвести ввод", target: "Цель",
    decoded: "Декодировано", accuracy: "Точность передачи", rhythm: "Ритм", powerOn: "Включить", powerOff: "Выключить", cwReady: "Ядро CW готово", cwPlaying: "Воспроизводится стандартный CQ",
    cwKeying: "Запись манипуляции", cwReplay: "Воспроизведение ввода", cwCaptured: "Ввод записан", cwReceiving: "Приём CW",
    playNpc: "Воспроизвести станцию", submitReply: "Передать ответ", restartQso: "Начать заново", money: "Деньги", sim: "Вымышленная станция", propLevel: "Уровень прохождения",
    phaseWaiting: "Воспроизведите вызов станции NPC", phaseReply: "Передайте оба позывных", phaseNpcRst: "Воспроизведите RST станции NPC", phasePlayerRst: "Передайте RST и 73",
    phaseFinal: "Воспроизведите 73 / SK", phaseComplete: "QSO завершено; сохраните журнал", phaseFailed: "QSO не удалось; начните заново", invalidReply: "Неверный формат ответа",
  },
};

const STATION_FLOW_COPY = {
  "zh-CN": {
    sendCq: "发送 CQ", sendMessage: "发送电文", receiverLive: "接收机已开启 · 背景噪声", receiverRecovering: "接收中断，正在自动恢复…",
    phaseNpcReportQuery: "对方未抄清回报，正在接收重发请求…",
    reportQuery: "对方请求重发，请重新完整发送双方呼号、RST 与 73", unreadableReport: "对方未能抄收本次回报，请重新发送",
    phaseCq: "请发送 CQ 呼叫", phaseWaitingResponse: "CQ 已发出，正在守听…",
    phaseNpcReply: "收到回应，正在自动接收对方呼号…", phaseNpcQuery: "有电台未抄清，正在接收回问…", phaseGeneralCall: "有电台未识别本台，正在进行一般呼叫…", phasePlayerRst: "请发送双方呼号、RST 与 73",
    phaseFinal: "正在自动接收对方 73 / SK", noResponse: "本轮无人回应，可再次呼叫 CQ", npcQuery: "对方回问，请重新完整发送 CQ", generalCall: "对方未抄出本台呼号，已转为一般呼叫", unreadableCq: "发报质量过低，对方无法抄收",
    invalidCq: "CQ 格式不正确", noContact: "尚无回应", blindContact: "盲听中 · 请从音频抄收呼号", blindIncomingLine: "REMOTE // CW 接收中", listeningLine: "LISTENING // 21.060 MHz",
  },
  "zh-TW": {
    sendCq: "發送 CQ", sendMessage: "發送電文", receiverLive: "接收機已開啟 · 背景雜訊", receiverRecovering: "接收中斷，正在自動恢復…",
    phaseNpcReportQuery: "對方未抄清回報，正在接收重發請求…",
    reportQuery: "對方要求重發，請重新完整發送雙方呼號、RST 與 73", unreadableReport: "對方未能抄收本次回報，請重新發送",
    phaseCq: "請發送 CQ 呼叫", phaseWaitingResponse: "CQ 已發出，正在守聽…",
    phaseNpcReply: "收到回應，正在自動接收對方呼號…", phaseNpcQuery: "有電臺未抄清，正在接收回問…", phaseGeneralCall: "有電臺未識別本臺，正在進行一般呼叫…", phasePlayerRst: "請發送雙方呼號、RST 與 73",
    phaseFinal: "正在自動接收對方 73 / SK", noResponse: "本輪無人回應，可再次呼叫 CQ", npcQuery: "對方回問，請重新完整發送 CQ", generalCall: "對方未抄出本臺呼號，已轉為一般呼叫", unreadableCq: "發報品質過低，對方無法抄收",
    invalidCq: "CQ 格式不正確", noContact: "尚無回應", blindContact: "盲聽中 · 請從音訊抄收呼號", blindIncomingLine: "REMOTE // CW 接收中", listeningLine: "LISTENING // 21.060 MHz",
  },
  ja: {
    sendCq: "CQ を送信", sendMessage: "電文を送信", receiverLive: "受信機動作中・バックグラウンドノイズ", receiverRecovering: "受信が中断しました。自動復帰中…",
    phaseNpcReportQuery: "相手局がレポートを取り切れず、再送要求を受信中…",
    reportQuery: "相手局が再送を求めています。両局のコール、RST、73 をもう一度完全に送信してください", unreadableReport: "相手局は今回のレポートをコピーできませんでした。もう一度送信してください",
    phaseCq: "CQ 呼出を送信してください", phaseWaitingResponse: "CQ を送信しました。応答を待っています…",
    phaseNpcReply: "応答局のコールサインを自動受信中…", phaseNpcQuery: "相手局の聞き返しを受信中…", phaseGeneralCall: "こちらを識別できなかった局の一般呼出を受信中…", phasePlayerRst: "両局のコール、RST、73 を送信",
    phaseFinal: "相手局の 73 / SK を自動受信中", noResponse: "今回は応答がありません。もう一度 CQ を出せます", npcQuery: "相手局が再送を求めています。CQ をもう一度完全に送信してください", generalCall: "相手局はこちらのコールをコピーできず、一般呼出に戻りました", unreadableCq: "送信品質が低く、相手局はコピーできませんでした",
    invalidCq: "CQ の形式が正しくありません", noContact: "応答局なし", blindContact: "ブラインド受信中・音からコールをコピー", blindIncomingLine: "REMOTE // CW 受信中", listeningLine: "LISTENING // 21.060 MHz",
  },
  en: {
    sendCq: "Send CQ", sendMessage: "Send message", receiverLive: "Receiver open · background noise", receiverRecovering: "Reception interrupted · recovering automatically…",
    phaseNpcReportQuery: "The station missed your report. Receiving its repeat request…",
    reportQuery: "The station asked for a repeat. Send both callsigns, RST, and 73 again.", unreadableReport: "The station could not copy your report. Send it again.",
    phaseCq: "Send a CQ call", phaseWaitingResponse: "CQ sent. Listening for replies…",
    phaseNpcReply: "Automatically receiving a responding station…", phaseNpcQuery: "Receiving a station asking for a repeat…", phaseGeneralCall: "Receiving a general call from a station that could not identify you…", phasePlayerRst: "Send both callsigns, RST, and 73",
    phaseFinal: "Automatically receiving 73 / SK", noResponse: "No reply this time. You may call CQ again.", npcQuery: "The station asked again. Send the complete CQ once more.", generalCall: "The station could not copy your call and returned to a general CQ.", unreadableCq: "Your transmission was too unclear for the station to copy.",
    invalidCq: "CQ format is not valid", noContact: "No response yet", blindContact: "Blind copy · identify the call from audio", blindIncomingLine: "REMOTE // CW RX", listeningLine: "LISTENING // 21.060 MHz",
  },
  es: {
    sendCq: "Enviar CQ", sendMessage: "Enviar mensaje", receiverLive: "Receptor abierto · ruido de fondo", receiverRecovering: "Recepción interrumpida · recuperación automática…",
    phaseNpcReportQuery: "La estación no copió todo el reporte. Recibiendo su petición de repetición…",
    reportQuery: "La estación pide repetir. Envía de nuevo ambos indicativos, RST y 73.", unreadableReport: "La estación no pudo copiar el reporte. Envíalo de nuevo.",
    phaseCq: "Envía una llamada CQ", phaseWaitingResponse: "CQ enviado. Escuchando respuestas…", phaseNpcReply: "Recibiendo automáticamente una estación que responde…", phaseNpcQuery: "Recibiendo una petición de repetición…", phaseGeneralCall: "Recibiendo una llamada general de una estación que no pudo identificarte…", phasePlayerRst: "Envía ambos indicativos, RST y 73",
    phaseFinal: "Recibiendo automáticamente 73 / SK", noResponse: "No hubo respuesta. Puedes volver a llamar CQ.", npcQuery: "La estación pide repetir. Envía de nuevo el CQ completo.", generalCall: "La estación no pudo copiar tu indicativo y volvió a una llamada general.", unreadableCq: "La transmisión fue demasiado confusa para poder copiarla.", invalidCq: "El formato de CQ no es válido", noContact: "Aún no hay respuesta", blindContact: "Copia a oído · identifica el indicativo por el audio", blindIncomingLine: "REMOTE // RX CW", listeningLine: "ESCUCHANDO // 21.060 MHz",
  },
  de: {
    sendCq: "CQ senden", sendMessage: "Nachricht senden", receiverLive: "Empfänger offen · Hintergrundrauschen", receiverRecovering: "Empfang unterbrochen · automatische Wiederherstellung…",
    phaseNpcReportQuery: "Die Gegenstation hat den Rapport nicht vollständig aufgenommen. Wiederholungsanfrage wird empfangen…",
    reportQuery: "Die Station bittet um Wiederholung. Sende beide Rufzeichen, RST und 73 erneut.", unreadableReport: "Die Gegenstation konnte deinen Rapport nicht aufnehmen. Sende ihn erneut.",
    phaseCq: "CQ-Ruf senden", phaseWaitingResponse: "CQ gesendet. Warte auf Antworten…", phaseNpcReply: "Antwortende Station wird automatisch empfangen…", phaseNpcQuery: "Eine Rückfrage der Station wird empfangen…", phaseGeneralCall: "Allgemeiner Ruf einer Station, die dich nicht identifizieren konnte…", phasePlayerRst: "Beide Rufzeichen, RST und 73 senden",
    phaseFinal: "73 / SK wird automatisch empfangen", noResponse: "Diesmal keine Antwort. Du kannst erneut CQ rufen.", npcQuery: "Die Station bittet um Wiederholung. Sende den vollständigen CQ-Ruf erneut.", generalCall: "Die Station konnte dein Rufzeichen nicht aufnehmen und ruft wieder allgemein CQ.", unreadableCq: "Deine Sendung war für die Gegenstation nicht lesbar.", invalidCq: "CQ-Format ist ungültig", noContact: "Noch keine Antwort", blindContact: "Blindmitschrift · Rufzeichen aus dem Ton erkennen", blindIncomingLine: "REMOTE // CW RX", listeningLine: "EMPFANG // 21.060 MHz",
  },
  ru: {
    sendCq: "Передать CQ", sendMessage: "Передать сообщение", receiverLive: "Приёмник открыт · фоновый шум", receiverRecovering: "Приём прерван · автоматическое восстановление…",
    phaseNpcReportQuery: "Станция не полностью приняла рапорт. Принимается запрос на повтор…",
    reportQuery: "Станция просит повторить. Снова передайте оба позывных, RST и 73.", unreadableReport: "Станция не смогла принять рапорт. Передайте его снова.",
    phaseCq: "Передайте вызов CQ", phaseWaitingResponse: "CQ передан. Слушаем ответы…", phaseNpcReply: "Автоматический приём ответившей станции…", phaseNpcQuery: "Принимается запрос станции на повтор…", phaseGeneralCall: "Принимается общий вызов станции, которая не смогла вас опознать…", phasePlayerRst: "Передайте оба позывных, RST и 73",
    phaseFinal: "Автоматический приём 73 / SK", noResponse: "В этот раз ответа нет. Можно снова вызвать CQ.", npcQuery: "Станция просит повторить. Передайте полный CQ ещё раз.", generalCall: "Станция не разобрала ваш позывной и вернулась к общему вызову CQ.", unreadableCq: "Передача оказалась слишком неразборчивой для приёма.", invalidCq: "Неверный формат CQ", noContact: "Ответа пока нет", blindContact: "Слепой приём · определите позывной по звуку", blindIncomingLine: "REMOTE // ПРИЁМ CW", listeningLine: "ПРИЁМ // 21.060 MHz",
  },
};

const OPTIONAL_EXCHANGE_COPY = {
  "zh-CN": {
    receiving: "正在接收对方的可选资料问题…", answer: "可选交流：可回答，也可发送 AGN K、QRS K、SKIP K 或 73 K",
    privacy: "仅使用游戏存档或虚构资料；不要输入真实姓名、年龄或住址。回答原文不会写入日志。",
  },
  "zh-TW": {
    receiving: "正在接收對方的可選資料問題…", answer: "可選交流：可回答，也可發送 AGN K、QRS K、SKIP K 或 73 K",
    privacy: "僅使用遊戲存檔或虛構資料；不要輸入真實姓名、年齡或住址。回答原文不會寫入日誌。",
  },
  ja: {
    receiving: "相手局から任意のプロフィール質問を受信中…", answer: "任意交換：回答するか、AGN K・QRS K・SKIP K・73 K を送信",
    privacy: "ゲーム内または架空の情報だけを使用し、実名・実年齢・実住所は入力しないでください。回答本文はログに保存されません。",
  },
  en: {
    receiving: "Receiving an optional profile question…", answer: "Optional exchange: answer, or send AGN K, QRS K, SKIP K, or 73 K",
    privacy: "Use game-save or fictional details only; never enter a real name, age, or address. Answer text is not saved to the log.",
  },
  es: {
    receiving: "Recibiendo una pregunta opcional de perfil…", answer: "Intercambio opcional: responde o envía AGN K, QRS K, SKIP K o 73 K",
    privacy: "Usa solo datos de la partida o ficticios; no introduzcas nombre, edad ni dirección reales. El texto de la respuesta no se guarda en el registro.",
  },
  de: {
    receiving: "Optionale Profilfrage der Gegenstation wird empfangen…", answer: "Optionaler Austausch: antworten oder AGN K, QRS K, SKIP K bzw. 73 K senden",
    privacy: "Verwende nur Spielstand- oder erfundene Angaben; gib nie echten Namen, echtes Alter oder echte Adresse ein. Der Antworttext wird nicht im Log gespeichert.",
  },
  ru: {
    receiving: "Принимается необязательный вопрос станции…", answer: "Необязательный обмен: ответьте или передайте AGN K, QRS K, SKIP K либо 73 K",
    privacy: "Используйте только игровые или вымышленные данные; не вводите настоящие имя, возраст или адрес. Текст ответа не сохраняется в журнале.",
  },
};

function IconButton({ label, children, className = "", ...props }) {
  return <button className={`icon-button ${className}`} aria-label={label} title={label} {...props}>{children}</button>;
}

function LanguageMenu({ language, onSelect, compact = false }) {
  return (
    <div className={`language-menu ${compact ? "compact" : ""}`} role="menu">
      {LANGUAGES.map((item) => (
        <button key={item.id} data-language-id={item.id} className={language === item.id ? "selected" : ""} onClick={() => onSelect(item.id)} role="menuitem">
          <span className="language-short">{item.short}</span><span>{item.label}</span>
          {language === item.id && <Check size={17} weight="bold" />}
        </button>
      ))}
    </div>
  );
}

function StartScreen({ language, setLanguage, onStart, onPractice, onSettings, onManual }) {
  const [languageOpen, setLanguageOpen] = useState(false);
  const t = COPY[language];
  return (
    <main className="screen start-screen" style={{ "--room": `url(${ASSETS.room})` }}>
      <div className="screen-vignette" />
      <section className="title-lockup" aria-labelledby="game-title">
        <div className="title-eyebrow"><Radio size={19} weight="fill" /> 21.060 MHz · CW</div>
        <h1 id="game-title"><span>CW</span> STATION</h1><p>{t.subtitle}</p>
        <div className="dial-line"><span /><i /><span /></div>
      </section>
      <nav className="start-actions" aria-label="Main menu">
        <button className="menu-primary" onClick={onStart}><Play size={23} weight="fill" />{t.newGame}</button>
        <button onClick={onPractice}><Lightning size={22} />{t.practice}</button>
        <button onClick={onSettings}><GearSix size={22} />{t.settings}</button>
        <button onClick={onManual}><BookOpenText size={22} />{t.fieldGuide}</button>
      </nav>
      <p className="callsign-disclaimer">{t.callsignDisclaimer}</p>
      <div className="build-tag">{t.prototype} · v{BUILD_VERSION}</div>
      <div className="start-language">
        {languageOpen && <LanguageMenu language={language} onSelect={(value) => { setLanguage(value); setLanguageOpen(false); }} compact />}
        <IconButton className="language-globe" label={t.language} onClick={() => setLanguageOpen((value) => !value)} aria-expanded={languageOpen}>
          <GlobeHemisphereWest size={27} weight="duotone" />
        </IconButton>
      </div>
    </main>
  );
}

const MEDIA_SETTINGS_TEXT = {
  "zh-CN": { title: "章节声景", enabled: "启用章节配乐与场景音效", music: "章节配乐", ambience: "场景音效", hint: "雨、波浪和雷声会与场景联动；首次操作后播放，失焦或打开设置时自动暂停。" },
  "zh-TW": { title: "章節聲景", enabled: "啟用章節配樂與場景音效", music: "章節配樂", ambience: "場景音效", hint: "雨、波浪與雷聲會和場景聯動；首次操作後播放，失焦或開啟設定時自動暫停。" },
  ja: { title: "チャプター音響", enabled: "音楽とシーン効果音を有効にする", music: "チャプター音楽", ambience: "シーン効果音", hint: "雨、波、雷鳴は場面と連動し、非アクティブ時や設定中は一時停止します。" },
  en: { title: "Chapter soundscape", enabled: "Enable music and scene effects", music: "Chapter music", ambience: "Scene effects", hint: "Rain, waves, and thunder follow the scene; audio pauses while unfocused or in settings." },
  es: { title: "Paisaje sonoro", enabled: "Activar música y efectos de escena", music: "Música del capítulo", ambience: "Efectos de escena", hint: "La lluvia, las olas y los truenos siguen la escena; el audio se pausa sin foco o en ajustes." },
  de: { title: "Kapitelklang", enabled: "Musik und Szeneneffekte aktivieren", music: "Kapitelmusik", ambience: "Szeneneffekte", hint: "Regen, Wellen und Donner folgen der Szene; ohne Fokus oder in den Einstellungen pausiert der Ton." },
  ru: { title: "Звуковая сцена", enabled: "Включить музыку и звуки сцены", music: "Музыка главы", ambience: "Звуки сцены", hint: "Дождь, волны и гром связаны со сценой; без фокуса и в настройках звук приостанавливается." },
};

function SettingsModal({ language, keyType, automaticKeyWpm, qsoGuidance, mediaSettings, onApply, onClose }) {
  const t = COPY[language];
  const [draftKey, setDraftKey] = useState(keyType);
  const [draftLanguage, setDraftLanguage] = useState(language);
  const mediaText = MEDIA_SETTINGS_TEXT[draftLanguage] ?? MEDIA_SETTINGS_TEXT.en;
  const [draftWpm, setDraftWpm] = useState(() => normalizeAutomaticKeyWpm(automaticKeyWpm));
  const [draftGuidance, setDraftGuidance] = useState(() => normalizeQsoGuidance(qsoGuidance));
  const [draftMedia, setDraftMedia] = useState(() => normalizeChapterMediaSettings(mediaSettings));
  function apply() {
    onApply({
      language: draftLanguage,
      keyType: draftKey,
      automaticKeyWpm: normalizeAutomaticKeyWpm(draftWpm),
      qsoGuidance: normalizeQsoGuidance(draftGuidance),
      mediaSettings: normalizeChapterMediaSettings(draftMedia),
    });
    onClose();
  }
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="modal settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <header>
          <div><span className="panel-kicker">SYSTEM / CONFIG</span><h2 id="settings-title"><GearSix size={24} />{t.settings}</h2></div>
          <IconButton label={t.close} onClick={onClose}><X size={22} /></IconButton>
        </header>
        <div className="settings-grid">
          <section><h3><Translate size={20} />{t.interface}</h3><LanguageMenu language={draftLanguage} onSelect={setDraftLanguage} /></section>
          <section>
            <h3><Lightning size={20} />{t.keyType}</h3>
            <div className="key-options">
              {[
                { id: "manual", label: t.manual, hint: t.manualHint, image: ASSETS.manual },
                { id: "automatic", label: t.automatic, hint: t.automaticHint, image: ASSETS.automatic },
              ].map((option) => (
                <button key={option.id} onClick={() => setDraftKey(option.id)} className={draftKey === option.id ? "selected" : ""}>
                  <img src={option.image} alt="" /><span><strong>{option.label}</strong><small>{option.hint}</small></span>
                  {draftKey === option.id && <Check size={19} weight="bold" />}
                </button>
              ))}
            </div>
            {draftKey === "automatic" && (
              <div className="automatic-speed-setting" data-testid="keyer-wpm">
                <div>
                  <strong>{COPY[draftLanguage].automaticSpeed}</strong>
                  <span>
                    <button type="button" aria-label="Decrease WPM" onClick={() => setDraftWpm((value) => normalizeAutomaticKeyWpm(value - 1))}>−</button>
                    <output data-keyer-wpm>{draftWpm} WPM</output>
                    <button type="button" aria-label="Increase WPM" onClick={() => setDraftWpm((value) => normalizeAutomaticKeyWpm(value + 1))}>+</button>
                  </span>
                </div>
                <input
                  type="range"
                  min={MIN_AUTOMATIC_KEY_WPM}
                  max={MAX_AUTOMATIC_KEY_WPM}
                  step="1"
                  value={draftWpm}
                  aria-label={COPY[draftLanguage].automaticSpeed}
                  onChange={(event) => setDraftWpm(normalizeAutomaticKeyWpm(event.target.value))}
                />
                <small>{COPY[draftLanguage].automaticSpeedHint}</small>
              </div>
            )}
          </section>
          <section className="settings-guidance">
            <h3><Question size={20} />{qsoCoachText(draftLanguage).guidance}</h3>
            <GuidanceChoices language={draftLanguage} value={draftGuidance} onChange={setDraftGuidance} />
          </section>
          <section className="settings-audio">
            <h3><MusicNotes size={20} />{mediaText.title}</h3>
            <button
              type="button"
              className={`chapter-audio-toggle ${draftMedia.enabled ? "selected" : ""}`}
              aria-pressed={draftMedia.enabled}
              onClick={() => setDraftMedia((current) => ({ ...current, enabled: !current.enabled }))}
            >
              {draftMedia.enabled ? <SpeakerHigh size={21} weight="fill" /> : <SpeakerSlash size={21} weight="fill" />}
              <span>{mediaText.enabled}</span>
            </button>
            <label className="chapter-volume-setting">
              <span>{mediaText.music}<output>{Math.round(draftMedia.musicVolume * 100)}%</output></span>
              <input type="range" min="0" max="100" step="1" value={Math.round(draftMedia.musicVolume * 100)} disabled={!draftMedia.enabled}
                onChange={(event) => setDraftMedia((current) => ({ ...current, musicVolume: Number(event.target.value) / 100 }))} />
            </label>
            <label className="chapter-volume-setting">
              <span>{mediaText.ambience}<output>{Math.round(draftMedia.ambienceVolume * 100)}%</output></span>
              <input type="range" min="0" max="100" step="1" value={Math.round(draftMedia.ambienceVolume * 100)} disabled={!draftMedia.enabled}
                onChange={(event) => setDraftMedia((current) => ({ ...current, ambienceVolume: Number(event.target.value) / 100 }))} />
            </label>
            <small>{mediaText.hint}</small>
          </section>
        </div>
        <footer><span>{COPY[draftLanguage].fixedToneHint}</span><button className="primary-button" onClick={apply}><Check size={20} weight="bold" />{COPY[draftLanguage].apply}</button></footer>
      </section>
    </div>
  );
}

function MapModal({ language, mapMode, setMapMode, propagationMap, onClose }) {
  const t = COPY[language];
  return (
    <div className="modal-backdrop map-backdrop">
      <section className="map-modal" role="dialog" aria-modal="true" aria-labelledby="map-title">
        <header>
          <div><span className="panel-kicker">HF / 21.060 MHz</span><h2 id="map-title"><MapTrifold size={25} />{t.map}</h2></div>
          <IconButton label={t.close} onClick={onClose}><X size={24} /></IconButton>
        </header>
        <div className="large-map"><PropagationMap map={propagationMap} mode={mapMode} ariaLabel={mapMode === "world" ? t.worldMode : t.heatMode} /></div>
        <footer>
          <div className="map-mode-buttons">
            <IconButton label={t.worldMode} className={mapMode === "world" ? "selected" : ""} onClick={() => setMapMode("world")} aria-pressed={mapMode === "world"}>
              <GlobeHemisphereWest size={27} weight="duotone" />
            </IconButton>
            <IconButton label={t.heatMode} className={mapMode === "propagation" ? "selected" : ""} onClick={() => setMapMode("propagation")} aria-pressed={mapMode === "propagation"}>
              <GridFour size={27} weight="fill" />
            </IconButton>
          </div>
          {mapMode === "propagation" && <div className="legend"><span>{t.legend}</span>{[0, 1, 2, 3, 4].map((level) => <i key={level} className={`level-${level}`} title={`${level}`} />)}</div>}
        </footer>
      </section>
    </div>
  );
}

function StationScreen({ language, keyType, save, onActivityRisk, onSaveUpdate, onSettings, onBack, onContinueStory, inputBlocked = false, reviewAssist = false }) {
  const t = COPY[language];
  const flow = STATION_FLOW_COPY[language] ?? STATION_FLOW_COPY.en;
  const optionalFlow = OPTIONAL_EXCHANGE_COPY[language] ?? OPTIONAL_EXCHANGE_COPY.en;
  const qrsNotice = qsoRepeatNoticeCopy(language);
  const antennaStatus = ANTENNA_STATUS[language] ?? ANTENNA_STATUS.en;
  const location = getLocation(save.locationId);
  const transmitter = getTransmitter(save.equipmentId);
  const antenna = getAntenna(save.antennaId);
  const accessory = getAccessory(save.accessoryId);
  const antennaReady = antenna.id !== "none";
  const transmitterPropagationBonus = Number.isFinite(transmitter.propagationBonus) ? transmitter.propagationBonus : 0;
  const transmitterNoiseGainMultiplier = Number.isFinite(transmitter.noiseGainMultiplier) ? transmitter.noiseGainMultiplier : 1;
  const transmitterQsbDepthMultiplier = Number.isFinite(transmitter.qsbDepthMultiplier) ? transmitter.qsbDepthMultiplier : 1;
  const combinedNoiseGainMultiplier = accessory.noiseGainMultiplier * transmitterNoiseGainMultiplier;
  const combinedQsbDepthMultiplier = antenna.qsbDepthMultiplier * transmitterQsbDepthMultiplier;
  const playerEquipmentBonus = antenna.propagationBonus + transmitterPropagationBonus;
  const playerLocation = useMemo(() => toPropagationLocation(location), [location]);
  const [mapOpen, setMapOpen] = useState(false);
  const [mapMode, setMapMode] = useState("propagation");
  const [briefingOpen, setBriefingOpen] = useState(() => save.qsoBriefSeen !== true && normalizeQsoGuidance(save.qsoGuidance) !== "off");
  const briefingOpenedManuallyRef = useRef(false);
  const [saved, setSaved] = useState(false);
  const [resultDismissed, setResultDismissed] = useState(false);
  const [settlementMeta, setSettlementMeta] = useState(null);
  const [powered, setPowered] = useState(true);
  const [semanticBusy, setSemanticBusy] = useState(false);
  const keyInputStateRef = useRef(null);
  const recordedEncounterIdsRef = useRef(new Set());
  const [clock, setClock] = useState(() => new Date());
  const [selectedLogId, setSelectedLogId] = useState(null);
  const [qsoMetrics, setQsoMetrics] = useState({ samples: 0, wpm: 0, accuracy: 0, rhythm: 0 });
  // Returning from a story must not restart the same CQ selection sequence.
  const [qsoSerial, setQsoSerial] = useState(() => save.qsoRecords?.total ?? 0);
  const [npcPlaybackRetry, setNpcPlaybackRetry] = useState(0);
  const [npcPlaybackRecovering, setNpcPlaybackRecovering] = useState(false);
  const [reviewIncoming, setReviewIncoming] = useState("");
  const [reviewCaptionExpanded, setReviewCaptionExpanded] = useState(true);
  const reviewCaptionExpandedRef = useRef(true);
  const listeningReplayRef = useRef(null);
  const lessonOpen = useMemo(() => {
    if (reviewAssist || window.cwgameSystem?.qaCapture) return false;
    const story = chapterOneStoryModel(save);
    return story.playable && story.step === 2 && !story.candidate;
  }, [reviewAssist, save]);
  const [exitRequest, setExitRequest] = useState(null);
  const [windowActive, setWindowActive] = useState(() => (
    document.visibilityState !== "hidden" && document.hasFocus()
  ));
  const exitConfirmingRef = useRef(false);
  const propagationKey = `${clock.getUTCFullYear()}-${clock.getUTCMonth()}-${clock.getUTCDate()}-${clock.getUTCHours()}-${Math.floor(clock.getUTCMinutes() / 10)}`;
  const propagationMap = useMemo(() => generatePropagationMap({ playerLocation, utc: clock }), [playerLocation, propagationKey]);
  const missionTargetCallsign = targetCallsignForActiveMission(save);
  const initialNpc = useMemo(() => selectNpcForQso(propagationMap, { playerEquipmentBonus, seed: `${propagationKey}:${qsoSerial}` }), [playerEquipmentBonus, propagationMap, propagationKey, qsoSerial]);
  const [qso, setQso] = useState(() => createQso({
    npc: initialNpc,
    playerCallsign: save.callsign,
    guidanceLevel: normalizeQsoGuidance(save.qsoGuidance),
  }));
  const semanticCatalogs = useMemo(() => {
    const style = qso.npc?.operatorStyle ?? {};
    return {
      NAME: [style.personaName],
      LOCATION: [style.personaQth, location.names?.en],
      WEATHER: [style.personaWeather],
      RIG: [style.personaRig, transmitter.panelLabel, transmitter.names?.en, transmitter.id],
      ANTENNA: [style.personaAntenna, antenna.names?.en, antenna.id],
      REGION: [qso.npc?.regionId, location.countryCode, location.region],
    };
  }, [
    antenna.id, antenna.names, location.countryCode, location.names, location.region,
    qso.npc, transmitter.id, transmitter.names, transmitter.panelLabel,
  ]);
  const logRows = save.qsoLogs ?? [];
  const recentLogRows = logRows.slice(0, 6);
  const selectedLog = logRows.find((entry) => entry.id === selectedLogId) ?? null;
  const money = save.money;
  const cw = useCwCore({
    targetText: qso.expectedPlayer ?? "",
    automaticWpm: save.automaticKeyWpm,
    clearGestureLength: CLEAR_INPUT_GESTURE_LENGTH,
  });
  const qsoPlaybackLifecycleRef = useRef(null);
  if (!qsoPlaybackLifecycleRef.current) qsoPlaybackLifecycleRef.current = createActivityPlaybackLifecycle();
  const qsoPlaybackLifecycle = qsoPlaybackLifecycleRef.current;
  const isTx = cw.isTransmitting;
  const exitRisk = qsoExitRisk(qso, {
    saved,
    pulseCount: cw.analysis.pulseCount,
    isKeying: cw.isKeying,
  });
  const retryRequired = Boolean(qso.lastError && qso.lastError !== "noResponse");
  const npcChannel = useMemo(
    () => channelProfileForLevel(qso.lastNpcReception?.channelLevel ?? qso.npc.finalLevel, qso.npc, {
      qsbDepthMultiplier: combinedQsbDepthMultiplier,
      noiseGainMultiplier: combinedNoiseGainMultiplier,
      noiseFilterCenterHz: accessory.filterCenterHz,
      noiseFilterQ: accessory.filterQ,
      fadePenalty: qso.lastNpcReception?.channelFadePenalty,
    }),
    [accessory.filterCenterHz, accessory.filterQ, combinedNoiseGainMultiplier, combinedQsbDepthMultiplier, qso.lastNpcReception, qso.npc],
  );
  const receiverChannel = useMemo(
    () => (qso.hasContact ? npcChannel : {
      noiseGain: .065 * combinedNoiseGainMultiplier,
      noiseFilterCenterHz: accessory.filterCenterHz,
      noiseFilterQ: accessory.filterQ,
    }),
    [accessory.filterCenterHz, accessory.filterQ, combinedNoiseGainMultiplier, npcChannel, qso.hasContact],
  );

  useEffect(() => {
    const responder = qso.lastNpcReception?.npc;
    if (!responder?.callsign || qso.npcReplyDisposition === "no-response") return;
    const encounterId = operatorEncounterId(responder.callsign, qso.startedAt);
    if (!encounterId || recordedEncounterIdsRef.current.has(encounterId)) return;
    const operatorRelationships = recordOperatorEncounter(
      save.operatorRelationships,
      responder,
      qso.startedAt,
      encounterId,
    );
    recordedEncounterIdsRef.current.add(encounterId);
    onSaveUpdate({
      operatorRelationshipsVersion: OPERATOR_RELATIONSHIPS_VERSION,
      operatorRelationships,
    });
  }, [onSaveUpdate, qso.lastNpcReception, qso.npcReplyDisposition, qso.startedAt, save.operatorRelationships]);

  useEffect(() => {
    const timer = window.setInterval(() => setClock(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    qsoPlaybackLifecycle.setAudioControls({ stopAll: cw.stopAll, stopListening: cw.stopListening });
    return () => qsoPlaybackLifecycle.clearPlayback();
  }, [cw.stopAll, cw.stopListening, qsoPlaybackLifecycle]);

  useEffect(() => registerActivityPlaybackVisibility({
    windowTarget: window,
    documentTarget: document,
    lifecycle: qsoPlaybackLifecycle,
    onActiveChange: setWindowActive,
  }), [qsoPlaybackLifecycle]);

  useEffect(() => {
    if (!powered || exitRequest || inputBlocked || !windowActive) {
      cw.stopListening();
      return undefined;
    }
    cw.startListening(receiverChannel);
    return () => cw.stopListening();
  }, [cw.startListening, cw.stopListening, exitRequest, inputBlocked, powered, receiverChannel, windowActive]);

  useEffect(() => {
    onActivityRisk?.(exitRisk);
    return () => {
      onActivityRisk?.("none");
    };
  }, [exitRisk, onActivityRisk]);

  useEffect(() => {
    if (!inputBlocked) return;
    cw.stopAll();
    cw.stopListening();
    setNpcPlaybackRecovering(false);
  }, [cw.stopAll, cw.stopListening, inputBlocked]);

  useEffect(() => {
    if (briefingOpen || exitRequest || inputBlocked || qso.phase !== QSO_PHASES.WAITING_RESPONSE || !powered || !antennaReady) return undefined;
    const seed = `${propagationKey}:${qsoSerial}:${qso.unansweredCalls}:${save.callsign}`;
    const qaStations = window.cwgameSystem?.qaCapture
      ? NPC_STATIONS.filter(({ callsign }) => QA_OPTIONAL_NPC_CALLSIGNS.has(callsign))
      : undefined;
    const missionStations = missionTargetCallsign
      ? NPC_STATIONS.filter(({ callsign }) => callsign === missionTargetCallsign)
      : undefined;
    const responder = selectNpcListenerForCq(propagationMap, {
      playerEquipmentBonus,
      stations: qso.pendingResponder ? [qso.pendingResponder] : (missionStations ?? qaStations),
      seed,
      rfEnabled: antennaReady,
    });
    const delay = window.cwgameSystem?.qaCapture
      ? 60
      : responder ? responseDelayForNpc(responder, seed) : 1800;
    const timer = window.setTimeout(() => {
      setQso((current) => (
        current.phase === QSO_PHASES.WAITING_RESPONSE ? resolveCqResponse(current, responder, { seed }) : current
      ));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [
    antennaReady, briefingOpen, exitRequest, inputBlocked, playerEquipmentBonus, powered, propagationKey, propagationMap,
    missionTargetCallsign, qso.npc, qso.pendingResponder, qso.phase, qso.unansweredCalls, qsoSerial, save.callsign,
  ]);

  useEffect(() => {
    if (!windowActive) return () => qsoPlaybackLifecycle.cancelPendingPlayback();
    if (briefingOpen || exitRequest || inputBlocked || !qsoNeedsNpcPlayback(qso) || !powered || !antennaReady) {
      qsoPlaybackLifecycle.clearPlayback();
      return undefined;
    }
    const activePhase = qso.phase;
    let cancelled = false;
    let retryTimer = null;
    let focusHandler = null;
    setNpcPlaybackRecovering(false);
    const requestRetry = () => {
      if (cancelled) return;
      if (retryTimer) window.clearTimeout(retryTimer);
      if (focusHandler) window.removeEventListener("focus", focusHandler);
      setNpcPlaybackRetry((current) => current + 1);
    };
    const qaPlaybackDelay = qso.npcReplyDisposition === "query" ? 1600 : 60;
    qsoPlaybackLifecycle.requestPlayback(window.cwgameSystem?.qaCapture ? qaPlaybackDelay : 350, async () => {
      const forcedQaFailure = window.cwgameSystem?.consumeQaIncomingFailure?.(activePhase) ?? false;
      // Capture only the message entering RX playback. No future response or
      // expected player answer is exposed, and the normal game never enables this.
      if (reviewAssist && !forcedQaFailure) {
        setReviewIncoming(qso.npcMessage);
        if (reviewCaptionExpandedRef.current) setQso(current => markQsoAssisted(current));
      }
      const played = forcedQaFailure ? false : window.cwgameSystem?.qaCapture
        ? true
        : await cw.playIncoming(qso.npcMessage, qso.replyWpm ?? qso.npc.wpm, npcChannel);
      if (cancelled) return;
      if (!played) {
        setNpcPlaybackRecovering(true);
        focusHandler = requestRetry;
        window.addEventListener("focus", focusHandler, { once: true });
        retryTimer = window.setTimeout(requestRetry, window.cwgameSystem?.qaCapture ? 80 : 2200);
        return;
      }
      setNpcPlaybackRecovering(false);
      setQso(current => {
        if (current.phase !== activePhase || current.startedAt !== qso.startedAt
          || current.npc.callsign !== qso.npc.callsign || current.npcMessage !== qso.npcMessage) return current;
        const advanced = onNpcPlaybackFinished(current);
        return lessonOpen ? receiveLessonPacket(current, advanced, {
          startedAt: qso.startedAt, phase: activePhase, text: qso.npcMessage,
          wpm: qso.replyWpm ?? qso.npc.wpm,
        }) : advanced;
      });
      cw.clearInput();
    });
    return () => {
      cancelled = true;
      qsoPlaybackLifecycle.cancelPendingPlayback();
      if (retryTimer) window.clearTimeout(retryTimer);
      if (focusHandler) window.removeEventListener("focus", focusHandler);
    };
  }, [
    antennaReady, briefingOpen, cw.clearInput, cw.playIncoming, exitRequest, inputBlocked, npcChannel, powered,
    npcPlaybackRetry, qso.npc.wpm, qso.npcMessage, qso.npcReplyDisposition, qso.phase, qso.replyWpm,
    qsoPlaybackLifecycle, windowActive, reviewAssist, lessonOpen, qso.startedAt, qso.npc.callsign,
  ]);

  keyInputStateRef.current = {
    antennaReady,
    briefingOpen,
    exitRequest,
    inputBlocked,
    keyType,
    mapOpen,
    powered,
    qso,
    retryRequired,
    semanticBusy,
    saveOrRestart,
    submitReply,
  };

  useEffect(() => {
    function onDown(event) {
      const state = keyInputStateRef.current;
      if (listeningReplayRef.current || !state || state.mapOpen || state.briefingOpen || state.exitRequest || state.inputBlocked
        || state.semanticBusy || !state.powered || !state.antennaReady) return;
      if (["Space", "KeyZ", "KeyX", "F2", "F3"].includes(event.code)) event.preventDefault();
      if (event.repeat) return;
      if (event.code === "F2") { state.submitReply(); return; }
      if (event.code === "F3") { state.saveOrRestart(); return; }
      if (!qsoCanAcceptPlayer(state.qso) || state.retryRequired) return;
      if (state.keyType === "manual" && event.code === "Space") cw.beginManual();
      if (state.keyType === "automatic" && event.code === "KeyZ") cw.beginAutomatic(".");
      if (state.keyType === "automatic" && event.code === "KeyX") cw.beginAutomatic("-");
    }
    function onUp(event) {
      const state = keyInputStateRef.current;
      if (state?.keyType === "manual" && event.code === "Space") {
        event.preventDefault();
        cw.endManual();
      }
      if (state?.keyType === "automatic" && event.code === "KeyZ") {
        event.preventDefault();
        cw.endAutomatic(".");
      }
      if (state?.keyType === "automatic" && event.code === "KeyX") {
        event.preventDefault();
        cw.endAutomatic("-");
      }
    }
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      cw.stopAll();
    };
  }, [cw.beginAutomatic, cw.beginManual, cw.endAutomatic, cw.endManual, cw.stopAll]);

  async function submitReply() {
    if (listeningReplayRef.current || semanticBusy || !powered || !antennaReady || !qsoCanAcceptPlayer(qso) || retryRequired || !cw.analysis.pulseCount || cw.isPlaying || cw.isKeying) return;
    const decoded = cw.analysis.decoded;
    const normalizedDecoded = decoded.trim().replace(/\s+/g, " ").toUpperCase();
    const rawSample = {
      wpm: cw.analysis.wpm,
      accuracy: normalizedDecoded === "AGN K" ? scoreDecodedText(decoded, "AGN K") : cw.analysis.accuracy,
      rhythm: cw.analysis.rhythm,
    };
    setSemanticBusy(true);
    try {
      let modelSemanticResult = null;
      try {
        const response = await window.cwgameSystem?.interpretCwTraffic?.({
          message: decoded,
          phase: qso.phase,
          selfCallsign: qso.playerCallsign,
          peerCallsign: qso.npc?.callsign,
          pendingQuestion: qso.optionalExchangeQuestion ?? "NONE",
          knownSlots: [
            ...(qso.hasContact ? ["CALLSIGN"] : []),
            ...(qso.receivedRst ? ["RST"] : []),
          ],
          catalogs: semanticCatalogs,
        });
        if (response?.ok) modelSemanticResult = response.result;
      } catch {
        modelSemanticResult = null;
      }
      const nextQso = submitPlayerMessage(qso, decoded, {
        ...rawSample,
        semanticResult: modelSemanticResult,
      });
      const sample = {
        ...rawSample,
        accuracy: qso.phase === QSO_PHASES.PLAYER_CQ
          ? (nextQso.cqAssessment?.editScore ?? rawSample.accuracy)
          : rawSample.accuracy,
      };
      setQso(nextQso);
      setQsoMetrics((current) => ({
        samples: current.samples + 1,
        wpm: current.wpm + sample.wpm,
        accuracy: current.accuracy + sample.accuracy,
        rhythm: current.rhythm + sample.rhythm,
      }));
      if (!nextQso.lastError) cw.clearInput();
    } finally {
      setSemanticBusy(false);
    }
  }

  function clearCurrentInput() {
    setSelectedLogId(null);
    cw.clearInput();
    if (retryRequired) setQso((current) => ({ ...current, lastError: null }));
  }

  function openBriefing() {
    cw.stopAll();
    briefingOpenedManuallyRef.current = true;
    setQso((current) => markQsoAssisted(current));
    setBriefingOpen(true);
  }

  function startBriefedWatch(level) {
    const nextLevel = normalizeQsoGuidance(level);
    if (!briefingOpenedManuallyRef.current) {
      setQso((current) => {
        const pristine = current.phase === QSO_PHASES.PLAYER_CQ
          && current.attemptHistory?.length === 0
          && current.unansweredCalls === 0
          && !current.hasContact;
        return pristine ? {
          ...current,
          guidanceLevel: nextLevel,
          visualAssistUsed: nextLevel !== "off",
        } : current;
      });
    }
    briefingOpenedManuallyRef.current = false;
    onSaveUpdate({ qsoGuidance: nextLevel, qsoBriefSeen: true });
    setBriefingOpen(false);
  }

  function skipBriefing() {
    if (!briefingOpenedManuallyRef.current) {
      setQso((current) => ({
        ...current,
        guidanceLevel: "off",
        visualAssistUsed: false,
      }));
    }
    briefingOpenedManuallyRef.current = false;
    onSaveUpdate({ qsoGuidance: "off", qsoBriefSeen: true });
    setBriefingOpen(false);
  }

  function closeBriefing() {
    briefingOpenedManuallyRef.current = false;
    onSaveUpdate({ qsoBriefSeen: true });
    setBriefingOpen(false);
  }

  function performExit(destination) {
    if (destination === "new-qso") {
      startNewQso();
      return;
    }
    cw.stopAll();
    cw.stopListening();
    onBack();
  }

  function requestExit(destination, trigger = null) {
    if (exitRisk === QSO_EXIT_RISKS.NONE) {
      performExit(destination);
      return;
    }
    exitConfirmingRef.current = false;
    cw.stopAll();
    setExitRequest({ destination, reason: exitRisk, returnFocusTo: trigger });
  }

  function cancelExit() {
    if (exitConfirmingRef.current) return;
    setExitRequest(null);
  }

  function confirmExit() {
    if (!exitRequest || exitConfirmingRef.current) return;
    exitConfirmingRef.current = true;
    const { destination } = exitRequest;
    setExitRequest(null);
    performExit(destination);
  }

  function startNewQso() {
    if (qso.phase === QSO_PHASES.QSO_COMPLETE && !saved) return;
    stopListeningReplay();
    setReviewIncoming("");
    const nextSerial = qsoSerial + 1;
    const nextNpc = selectNpcForQso(propagationMap, { playerEquipmentBonus, seed: `${propagationKey}:${nextSerial}` });
    setQsoSerial(nextSerial);
    setQso(createQso({
      npc: nextNpc,
      playerCallsign: save.callsign,
      guidanceLevel: normalizeQsoGuidance(save.qsoGuidance),
    }));
    setSaved(false);
    setResultDismissed(false);
    setSettlementMeta(null);
    setSelectedLogId(null);
    setQsoMetrics({ samples: 0, wpm: 0, accuracy: 0, rhythm: 0 });
    setNpcPlaybackRetry(0);
    setNpcPlaybackRecovering(false);
    cw.clearInput();
  }

  function createCurrentLogEntry() {
    const samples = Math.max(1, qsoMetrics.samples);
    return createQsoLogEntry(qso, {
      frequencyMhz: propagationMap.frequencyMhz,
      playerLocation,
      playerLocationId: save.locationId,
      equipmentId: save.equipmentId,
      antennaId: save.antennaId,
      accessoryId: save.accessoryId,
      propagationSource: propagationMap.source,
      wpm: keyType === "automatic"
        ? normalizeAutomaticKeyWpm(save.automaticKeyWpm)
        : Number((qsoMetrics.wpm / samples).toFixed(1)),
      transmitAccuracy: Number((qsoMetrics.accuracy / samples).toFixed(1)),
      keyingScore: Number((qsoMetrics.rhythm / samples).toFixed(1)),
    });
  }

  function saveOrRestart() {
    if (qso.phase === QSO_PHASES.QSO_FAILED) {
      setReviewIncoming("");
      setQso(restartQso(qso));
      setQsoMetrics({ samples: 0, wpm: 0, accuracy: 0, rhythm: 0 });
      setResultDismissed(false);
      cw.clearInput();
      return;
    }
    if (qso.phase !== QSO_PHASES.QSO_COMPLETE || saved) return;
    const entry = createCurrentLogEntry();
    const settlement = recordCompletedQso(save, entry);
    onSaveUpdate(settlement.added ? {
        money: settlement.save.money,
        qsoLogs: settlement.save.qsoLogs,
        qsoRecords: settlement.save.qsoRecords,
        operatorRelationshipsVersion: settlement.save.operatorRelationshipsVersion,
        operatorRelationships: settlement.save.operatorRelationships,
        technologyPoints: settlement.save.technologyPoints,
        completedResearchProjects: settlement.save.completedResearchProjects,
        missionStateVersion: settlement.save.missionStateVersion,
        missionState: settlement.save.missionState,
        firstWatchCompleted: true,
      } : { firstWatchCompleted: true }, { notifyAchievements: settlement.added });
    setSettlementMeta({
      newRegion: settlement.newRegion,
      newDistanceRecord: settlement.newDistanceRecord,
      moneyAwarded: settlement.moneyAwarded,
      technologyPointsAwarded: settlement.technologyPointsAwarded,
      completedResearchProjects: settlement.completedResearchProjects,
      rewardBreakdown: settlement.rewardBreakdown,
      settledEntry: settlement.settledEntry,
    });
    setSaved(true);
  }

  function handleKeyPointerDown(event) {
    if (listeningReplayRef.current || !powered || !antennaReady || !qsoCanAcceptPlayer(qso) || retryRequired) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    if (keyType === "manual") {
      cw.beginManual();
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    cw.beginAutomatic(event.clientX < bounds.left + bounds.width / 2 ? "." : "-");
  }

  function handleKeyPointerEnd() {
    if (keyType === "manual") {
      cw.endManual();
      return;
    }
    cw.endAutomatic(".");
    cw.endAutomatic("-");
  }

  function togglePower() {
    if (powered) {
      cw.stopAll();
      cw.stopListening();
      setNpcPlaybackRecovering(false);
    }
    setPowered((current) => !current);
  }

  const npcReplyPhaseText = qso.npcReplyDisposition === "report-query"
    ? flow.phaseNpcReportQuery
    : qso.npcReplyDisposition === "query"
      ? flow.phaseNpcQuery
      : qso.npcReplyDisposition === "general" ? flow.phaseGeneralCall : flow.phaseNpcReply;
  const phaseText = {
    [QSO_PHASES.PLAYER_CQ]: flow.phaseCq,
    [QSO_PHASES.WAITING_RESPONSE]: flow.phaseWaitingResponse,
    [QSO_PHASES.NPC_REPLY]: npcReplyPhaseText,
    [QSO_PHASES.PLAYER_RST_AND_73]: flow.phasePlayerRst,
    [QSO_PHASES.NPC_OPTIONAL_QUERY]: optionalFlow.receiving,
    [QSO_PHASES.PLAYER_OPTIONAL_ANSWER]: optionalFlow.answer,
    [QSO_PHASES.NPC_73_AND_SK]: flow.phaseFinal,
    [QSO_PHASES.QSO_COMPLETE]: t.phaseComplete,
    [QSO_PHASES.QSO_FAILED]: t.phaseFailed,
  }[qso.phase];
  const channelNotice = {
    npcQuery: flow.npcQuery,
    reportQuery: flow.reportQuery,
    generalCall: flow.generalCall,
    unreadableCq: flow.unreadableCq,
    unreadableReport: flow.unreadableReport,
    optionalExchange: optionalFlow.privacy,
    agnRepeat: qrsNotice.agnRepeat,
    qrsRepeat: qrsNotice.qrsRepeat,
    qrsMinimum: qrsNotice.qrsMinimum,
  }[qso.channelNotice] ?? "";
  const decodedText = cw.analysis.decoded || "---";
  const utc = clock.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "UTC" });
  const local = clock.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: location.timeZone });
  const displayLineFull = qso.phase === QSO_PHASES.QSO_COMPLETE ? "QSO COMPLETE"
    : qso.phase === QSO_PHASES.QSO_FAILED ? "QSO FAILED"
      : qso.phase === QSO_PHASES.WAITING_RESPONSE ? flow.listeningLine
      : qsoCanAcceptPlayer(qso) ? (cw.analysis.decoded || "...")
        : qso.contactRevealed ? qso.npcMessage : flow.blindIncomingLine;
  const displayLine = tailPreview(displayLineFull, 64);
  const decodedPreview = tailPreview(decodedText, 40, "---");
  const f3Label = qso.phase === QSO_PHASES.QSO_FAILED ? t.restartQso : saved ? t.saved : t.saveLog;
  const resultEntry = qso.phase === QSO_PHASES.QSO_COMPLETE ? createCurrentLogEntry() : null;
  const pendingSettlement = resultEntry ? recordCompletedQso(save, resultEntry) : null;
  const resultMeta = settlementMeta ?? (pendingSettlement ? {
    newRegion: pendingSettlement.newRegion,
    newDistanceRecord: pendingSettlement.newDistanceRecord,
    moneyAwarded: pendingSettlement.moneyAwarded,
    technologyPointsAwarded: pendingSettlement.technologyPointsAwarded,
    completedResearchProjects: pendingSettlement.completedResearchProjects,
    rewardBreakdown: pendingSettlement.rewardBreakdown,
    settledEntry: pendingSettlement.settledEntry,
  } : null);
  const displayedResultEntry = resultMeta?.settledEntry ?? resultEntry;
  const fifteenthStoryModel = saved ? chapterFifteenStoryModel(save) : null;
  const fourthStoryModel = saved ? chapterFourStoryModel(save) : null;
  const thirdStoryModel = saved && !fourthStoryModel?.playable ? chapterThreeStoryModel(save) : null;
  const secondStoryModel = saved && !fourthStoryModel?.playable && !thirdStoryModel?.playable ? chapterTwoStoryModel(save) : null;
  const storyChapter = fifteenthStoryModel?.playable ? 15 : fourthStoryModel?.playable ? 4 : thirdStoryModel?.playable ? 3 : secondStoryModel?.playable ? 2 : 1;
  const storyModel = saved ? (storyChapter === 15 ? fifteenthStoryModel : storyChapter === 4 ? fourthStoryModel : storyChapter === 3 ? thirdStoryModel : storyChapter === 2 ? secondStoryModel : chapterOneStoryModel(save)) : null;
  const storyHasResult = storyChapter === 15 ? canContinueChapterFifteen(save, displayedResultEntry?.id) : storyChapter === 3 ? storyModel?.matchingQsoIds.includes(displayedResultEntry?.id) : storyModel?.candidate?.id === displayedResultEntry?.id;
  const continueStory = storyModel?.playable && storyHasResult && onContinueStory ? () => onContinueStory(storyChapter) : null;
  // The result can outlive the call beat: saving advances the story, not this local receipt.
  const received = qso.chapterOneRx?.source === qso.npc.callsign ? qso.chapterOneRx : null;
  const lessonPractice = qso.phase === QSO_PHASES.QSO_COMPLETE;
  const lessonPacket = lessonPractice ? (received?.selected ?? received?.fallback) :
    lessonOpen && qsoCanAcceptPlayer(qso) ? received?.latest : null;
  const lessonVisible = Boolean(lessonPacket && !reviewAssist && powered && antennaReady
    && !mapOpen && !briefingOpen && !inputBlocked && !exitRequest && (!lessonPractice || !resultDismissed));
  const lessonBusy = !windowActive || semanticBusy || cw.isPlaying || cw.isKeying;
  function stopListeningReplay() {
    if (listeningReplayRef.current !== null) {
      listeningReplayRef.current = null;
      cw.stopAll();
    }
  }
  async function replayListeningPacket(text, { slow = false } = {}) {
    if (!lessonVisible || lessonBusy || listeningReplayRef.current
      || (text !== lessonPacket.text && text !== lessonPacket.segment)) return false;
    const token = {};
    listeningReplayRef.current = token;
    if (!lessonPractice) setQso(current => rememberLessonHelp(current, lessonPacket.id));
    try {
      // Never transmit AGN/QRS, advance the QSO, or submit a practice score here.
      return await cw.playIncoming(text, lessonReplayWpm(lessonPacket.wpm, slow));
    } finally {
      if (listeningReplayRef.current === token) listeningReplayRef.current = null;
    }
  }
  const listeningPanel = lessonVisible ? <Suspense fallback={null}>
    <ChapterOneListeningAid key={lessonPacket.id} language={language} packet={lessonPacket}
      mode={lessonPractice ? "practice" : "live"} busy={lessonBusy}
      onReplay={replayListeningPacket} onDismissReplay={stopListeningReplay}
      onReveal={() => {
        if (!lessonPractice) setQso(current => rememberLessonHelp(current, lessonPacket.id, { reveal: true }));
      }} />
  </Suspense> : null;
  useEffect(() => {
    if (!lessonVisible || !windowActive) stopListeningReplay();
  }, [lessonVisible, windowActive]);
  const liveContactRevealed = qso.contactRevealed === true;
  const blindContact = !selectedLog && qso.hasContact && !liveContactRevealed;
  const contactVisible = Boolean(selectedLog || liveContactRevealed);

  const contactCallsign = selectedLog?.callsign ?? (liveContactRevealed ? qso.npc.callsign : blindContact ? "REMOTE" : "---");
  const contactSent = selectedLog?.sent ?? qso.sentRst ?? "---";
  const contactReceived = selectedLog?.received ?? qso.receivedRst ?? "---";
  const contactLocation = selectedLog?.location ?? (liveContactRevealed ? qso.npc.regionId : "---");
  const contactLevel = selectedLog?.finalPropagationLevel ?? (liveContactRevealed ? qso.npc.finalLevel : "--");
  const contactTime = selectedLog
    ? new Date(selectedLog.completedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "UTC" })
    : liveContactRevealed ? utc : "--:--";
  return (
    <main
      className={`screen station-screen ${isTx ? "transmitting" : ""} ${powered ? "station-powered" : "station-off"} ${antennaReady ? "" : "antenna-missing"}`}
      data-qso-phase={qso.phase}
      data-cq-quality={qso.cqAssessment?.quality ?? ""}
      data-copy-outcome={qso.lastCopyOutcome ?? ""}
      data-report-copy-outcome={qso.lastReportCopyOutcome ?? ""}
      data-report-copy-score={qso.lastReportCopyScore ?? ""}
      data-report-copy-queries={qso.reportCopyQueries ?? 0}
      data-optional-exchange-question={qso.optionalExchangeQuestion ?? ""}
      data-optional-exchange-outcome={qso.optionalExchangeOutcome ?? "not-offered"}
      data-optional-exchange-repeats={qso.optionalExchangeRepeatRequests ?? 0}
      data-reply-disposition={qso.npcReplyDisposition ?? ""}
      data-reply-wpm={qso.replyWpm ?? qso.npc.wpm}
      data-channel-notice={qso.channelNotice ?? ""}
      data-operator-profile={window.cwgameSystem?.qaCapture ? (qso.npc.operatorProfileId ?? "") : undefined}
      data-mission-target-callsign={missionTargetCallsign ?? ""}
      data-contact-revealed={qso.contactRevealed}
      data-qa-has-contact={window.cwgameSystem?.qaCapture ? qso.hasContact : undefined}
      data-repeat-requests={qso.repeatRequests}
      data-guidance-level={qso.guidanceLevel}
      data-visual-assist-used={qso.visualAssistUsed}
      data-independent-watch={qso.independentWatch}
      data-qso-exit-protected={exitRisk !== QSO_EXIT_RISKS.NONE}
      data-qso-exit-risk={exitRisk}
      data-attempt-count={qso.attemptHistory?.length ?? 0}
      data-qa-npc-callsign={window.cwgameSystem?.qaCapture ? qso.npc.callsign : undefined}
      data-decoded={cw.analysis.decoded}
      data-pulse-count={cw.analysis.pulseCount}
      data-keying={cw.isKeying}
      data-keyer-wpm={save.automaticKeyWpm}
      data-receiver-active={cw.isListening}
      data-npc-playback-recovering={npcPlaybackRecovering}
      data-accessory-id={accessory.id}
      data-equipment-id={transmitter.id}
      data-equipment-propagation-bonus={transmitterPropagationBonus}
      data-player-equipment-bonus={playerEquipmentBonus}
      data-equipment-noise-gain-multiplier={transmitterNoiseGainMultiplier}
      data-equipment-qsb-depth-multiplier={transmitterQsbDepthMultiplier}
      data-channel-noise-gain={receiverChannel.noiseGain}
      data-channel-qsb-depth={npcChannel.qsbDepth}
      data-channel-qsb-depth-multiplier={combinedQsbDepthMultiplier}
      data-channel-signal-gain={npcChannel.signalGain}
      data-channel-fade-penalty={npcChannel.fadePenalty}
      data-channel-decision-linked={npcChannel.decisionLinked}
      style={{ "--room": `url(${location.scene})` }}
    >
      {reviewAssist && <Suspense fallback={null}><ReviewIncomingCaption language={language} text={reviewIncoming}
        expanded={reviewCaptionExpanded} assisted={Boolean(reviewIncoming && qso.visualAssistUsed)}
        status={npcPlaybackRecovering || !powered || inputBlocked || !windowActive || briefingOpen || exitRequest ? "paused" : cw.isPlaying && qsoNeedsNpcPlayback(qso) ? "receiving" : "received"}
        onToggle={() => {
          const expanded = !reviewCaptionExpandedRef.current;
          reviewCaptionExpandedRef.current = expanded;
          setReviewCaptionExpanded(expanded);
          if (expanded && reviewIncoming) setQso(current => markQsoAssisted(current));
        }} /></Suspense>}
      <header className="station-topbar">
        <div className="clock-group"><span>UTC <b>{utc}</b></span><i /><span>LOCAL <b>{local}</b></span></div>
        <div className="station-name"><Radio size={18} weight="fill" /> {save.callsign} · {t.station} · {t.money} {money}</div>
        <div className="top-actions">{!lessonPractice && listeningPanel}<IconButton label={qsoCoachText(language).briefingTitle} onClick={openBriefing}><Question size={21} weight="bold" /></IconButton><IconButton label={t.back} data-action="back-home" onClick={(event) => requestExit("home", event.currentTarget)}><ArrowLeft size={21} /></IconButton><IconButton label={t.settings} onClick={onSettings}><GearSix size={21} /></IconButton></div>
      </header>
      <div className="station-grid">
        <aside className="log-panel metal-panel">
          <div className="panel-title"><span>{t.log}</span><b>LOG // {String(logRows.length).padStart(3, "0")}</b></div>
          <div className="log-head"><span>{t.time}</span><span>{t.call}</span><span>{t.frequency}</span><span>{t.mode}</span></div>
          <div className="log-list">{recentLogRows.map((row) => <button key={row.id} className={row.id === selectedLogId ? "active" : ""} onClick={() => setSelectedLogId(row.id)}><span>{new Date(row.completedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "UTC" })}</span><span>{row.callsign}</span><span>{Number(row.frequencyMhz).toFixed(3)}</span><span>{row.mode}</span></button>)}</div>
          <div className="contact-card"><div className="contact-card-main">
            <div><span className="panel-kicker">{t.contact} · SIM</span><h2>{contactCallsign}</h2>{!contactVisible && <small>{blindContact ? flow.blindContact : flow.noContact}</small>}</div>
          </div><dl>
            <div><dt>{t.time}</dt><dd>{contactTime} UTC</dd></div><div><dt>{t.frequency}</dt><dd>{selectedLog ? Number(selectedLog.frequencyMhz).toFixed(3) : "21.060"} MHz</dd></div>
            <div><dt>{t.mode}</dt><dd>CW</dd></div><div><dt>{t.sent}</dt><dd>{contactSent}</dd></div><div><dt>{t.received}</dt><dd>{contactReceived}</dd></div>
            <div><dt>{t.location}</dt><dd>{contactLocation}</dd></div><div><dt>{t.notes}</dt><dd>SIM / P{contactLevel}</dd></div>
          </dl></div>
          <div className="panel-actions"><button data-action="new-qso" onClick={(event) => requestExit("new-qso", event.currentTarget)} disabled={qso.phase === QSO_PHASES.QSO_COMPLETE && !saved}>{t.newContact}</button><button className="muted" data-action="clear-input" onClick={clearCurrentInput}>{t.clearInput}</button></div>
        </aside>
        <section className={`hardware-panel metal-panel ${powered ? "powered" : "power-off"}`}>
          <div className="board-stage"><LocationArtwork location={location} antennaId={save.antennaId} clock={clock} className="station-board-scenery" /><img className="board-asset" data-testid="station-radio-art" data-radio-art-state={isTx ? "tx" : "idle"} src={isTx ? (transmitter.stationImageOn ?? transmitter.image ?? ASSETS.boardOn) : (transmitter.stationImageOff ?? transmitter.image ?? ASSETS.boardOff)} alt={`${equipmentName(transmitter, language)} — ${isTx ? t.tx : powered ? t.idle : t.powerOff}`} />{!antennaReady && <div className="antenna-warning"><Broadcast size={17} weight="fill" /><span>{antennaStatus.missing}</span></div>}</div>
          <div className="hardware-status">
            <button className={`station-power ${powered ? "on" : ""}`} data-testid="station-radio-power" onClick={togglePower} aria-pressed={powered} aria-label={powered ? t.powerOff : t.powerOn}><Power size={16} weight="fill" /> {transmitter.panelLabel ?? transmitter.id.toUpperCase()} / {powered ? "ON" : "OFF"}</button>
            <span>{keyType === "automatic" ? t.configuredSpeed : t.detectedSpeed}: <b>{powered ? `${keyType === "automatic" ? normalizeAutomaticKeyWpm(save.automaticKeyWpm) : cw.analysis.wpm} WPM` : "--"}</b></span>
            <span className={isTx ? "tx-active" : (cw.status === "playing" || cw.isListening) && powered ? "rx-active" : ""}><Broadcast size={16} weight="fill" />{!powered ? t.powerOff : !antennaReady ? antennaStatus.equip : isTx ? t.tx : cw.status === "playing" ? t.cwReceiving : flow.receiverLive}{accessory.id !== "none" ? ` · ${t.filterActive}` : ""}</span>
          </div>
          <div className="key-stage">
            <img className={cw.isKeying ? "key-active" : ""} src={keyType === "manual" ? ASSETS.manual : ASSETS.automatic} alt={keyType === "manual" ? t.manual : t.automatic} aria-disabled={!powered}
              onPointerDown={handleKeyPointerDown} onPointerUp={handleKeyPointerEnd} onPointerCancel={handleKeyPointerEnd} onLostPointerCapture={handleKeyPointerEnd} draggable="false" />
            <div><strong>{keyType === "manual" ? t.manual : t.automatic}</strong><span>{keyType === "manual" ? t.manualHint : t.automaticHint}</span></div>
          </div>
        </section>
        <aside className="propagation-panel metal-panel">
          <div className="panel-title"><span>{t.propagation}</span><b>HF / LIVE</b></div>
          <button className="map-preview" onClick={() => setMapOpen(true)} aria-label={t.openMap}><PropagationMap map={propagationMap} mode={mapMode} ariaLabel="" /><span><MapTrifold size={19} />{t.openMap}</span></button>
          <div className="mini-legend">{[0, 1, 2, 3, 4].map((level) => <span key={level}><i className={`level-${level}`} />{level}</span>)}</div>
          <div className="signal-note"><span>21.060 MHz</span><strong>{t.propLevel}: P{contactLevel}</strong><small>{selectedLog ? `${contactLocation} · SIM` : liveContactRevealed ? `${qso.npc.regionId} · ${qso.npc.isStrongStation ? "DX+" : "SIM"}` : flow.receiverLive} · {t.fixedToneHint}</small></div>
        </aside>
      </div>
      <footer className="qso-console metal-panel">
        <div className="qso-console-stack">
          <QsoDutyCoach language={language} guidance={qso.guidanceLevel} qso={qso} playerCallsign={save.callsign} powered={powered} antennaReady={antennaReady} saved={saved} onClearRetry={clearCurrentInput} />
          <div
            className="morse-display"
            aria-live="polite"
            data-cq-quality={qso.cqAssessment?.quality ?? ""}
            data-copy-outcome={qso.lastCopyOutcome ?? ""}
            data-operator-profile={window.cwgameSystem?.qaCapture ? (qso.npc.operatorProfileId ?? "") : undefined}
          >
            <span>{displayLine}</span>
            <small>{phaseText}{channelNotice ? ` // ${channelNotice}` : qso.lastError === "noResponse" ? ` // ${flow.noResponse}` : qso.lastError ? ` // ${qsoErrorMessage(language, qso.lastError) || t.invalidReply} (${qso.attempts})` : ""} // {t.decoded}: {decodedPreview} // {t.accuracy}: {cw.analysis.accuracy}% // {t.rhythm}: {cw.analysis.rhythm}%</small>
          </div>
        </div>
        <div className={`receiver-live ${powered && cw.isListening ? "active" : ""} ${npcPlaybackRecovering ? "recovering" : ""}`} data-action="receiver-status"><Broadcast size={21} weight="fill" /><span>{!powered ? t.powerOff : npcPlaybackRecovering ? flow.receiverRecovering : flow.receiverLive}</span></div>
        <button data-action="replay-input" onClick={cw.replayInput} disabled={!cw.analysis.pulseCount || cw.isPlaying || cw.isKeying}><Play size={20} weight="fill" />{t.replayInput}</button>
        <button data-action="submit-reply" onClick={submitReply} disabled={semanticBusy || !powered || !antennaReady || !qsoCanAcceptPlayer(qso) || retryRequired || !cw.analysis.pulseCount || cw.isPlaying || cw.isKeying}><Broadcast size={20} />{qso.phase === QSO_PHASES.PLAYER_CQ ? flow.sendCq : flow.sendMessage}<kbd>F2</kbd></button>
        <button data-action="save-or-restart" onClick={saveOrRestart} disabled={![QSO_PHASES.QSO_COMPLETE, QSO_PHASES.QSO_FAILED].includes(qso.phase) || saved}><FloppyDisk size={20} />{f3Label}<kbd>F3</kbd></button>
      </footer>
      {mapOpen && <MapModal language={language} mapMode={mapMode} setMapMode={setMapMode} propagationMap={propagationMap} onClose={() => setMapOpen(false)} />}
      {!mapOpen && briefingOpen && <QsoBriefingModal language={language} guidance={save.qsoGuidance} onStart={startBriefedWatch} onSkip={skipBriefing} onClose={closeBriefing} />}
      {!mapOpen && !briefingOpen && !resultDismissed && qso.phase === QSO_PHASES.QSO_FAILED && <QsoResultModal language={language} failed onRestart={saveOrRestart} />}
      {!mapOpen && !briefingOpen && !resultDismissed && qso.phase === QSO_PHASES.QSO_COMPLETE && <QsoResultModal
        language={language} entry={displayedResultEntry} moneyAwarded={resultMeta?.moneyAwarded ?? 0} saved={saved}
        storyChapter={storyChapter}
        onContinueStory={continueStory}
        rewardBreakdown={resultMeta?.rewardBreakdown ?? null}
        technologyPointsAwarded={resultMeta?.technologyPointsAwarded ?? 0}
        completedResearchProjects={resultMeta?.completedResearchProjects ?? []}
        newRegion={resultMeta?.newRegion} newDistanceRecord={resultMeta?.newDistanceRecord}
        onSave={saveOrRestart} onNext={startNewQso} onLeave={(event) => requestExit("home", event.currentTarget)} onClose={() => saved && setResultDismissed(true)}
      >{listeningPanel}</QsoResultModal>}
      {exitRequest && <QsoLeaveConfirmModal
        language={language}
        reason={exitRequest.reason}
        destination={exitRequest.destination}
        returnFocusTo={exitRequest.returnFocusTo}
        onCancel={cancelExit}
        onConfirm={confirmExit}
      />}
    </main>
  );
}

function initialScreenFromUrl() {
  try {
    return new URLSearchParams(window.location.search).get("review") === "chapter-1"
      ? "chapter-one-review"
      : "start";
  } catch {
    return "start";
  }
}

export function App() {
  const [localReviewBoot] = useState(() => (
    typeof window !== "undefined" && window.cwgameSystem?.chapterOneLocalReview === true ? bootstrapChapterOneLocalReview() : null
  ));
  const [language, setLanguage] = useState(loadLanguagePreference);
  const [keyType, setKeyType] = useState("manual");
  const [automaticKeyWpm, setAutomaticKeyWpm] = useState(DEFAULT_AUTOMATIC_KEY_WPM);
  const [qsoGuidance, setQsoGuidance] = useState("full");
  const [mediaSettings, setMediaSettings] = useState(loadChapterMediaSettings);
  const [screen, setScreen] = useState(() => localReviewBoot?.screen ?? initialScreenFromUrl());
  const [practiceReturnScreen, setPracticeReturnScreen] = useState("start");
  const [lightsMode, setLightsMode] = useState("story");
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [activityRisk, setActivityRisk] = useState("none");
  const [manualOpen, setManualOpen] = useState(false);
  const [achievementQueue, setAchievementQueue] = useState([]);
  const [saves, setSaves] = useState(() => localReviewBoot?.saves ?? loadSaves());
  const savesRef = useRef(saves);
  const [activeSaveId, setActiveSaveId] = useState(() => localReviewBoot?.activeSaveId ?? loadActiveSaveId());
  const activeSave = saves.find((save) => save.id === activeSaveId) ?? null;
  useEffect(() => {
    document.documentElement.lang = language;
    persistLanguagePreference(language);
  }, [language]);

  useEffect(() => {
    persistChapterMediaSettings(mediaSettings);
  }, [mediaSettings]);


  useEffect(() => {
    function handleEscapeMenu(event) {
      if (event.key !== "Escape" || event.repeat || event.defaultPrevented) return;
      if (settingsOpen) {
        event.preventDefault();
        setSettingsOpen(false);
        return;
      }
      // Let the currently visible dialog consume Escape before opening the game menu.
      if (document.querySelector('[aria-modal="true"]')) return;
      event.preventDefault();
      setSettingsOpen(true);
    }
    window.addEventListener("keydown", handleEscapeMenu);
    return () => window.removeEventListener("keydown", handleEscapeMenu);
  }, [settingsOpen]);

  useEffect(() => {
    window.cwgameSystem?.setActivityUnloadGuard?.(activityRisk, language);
    function onBeforeUnload(event) {
      if (activityRisk === "none") return;
      event.preventDefault();
      event.returnValue = "";
    }
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", onBeforeUnload);
      window.cwgameSystem?.setActivityUnloadGuard?.("none", language);
    };
  }, [activityRisk, language]);
  function commitSaves(nextSavesOrUpdater) {
    const nextSaves = typeof nextSavesOrUpdater === "function"
      ? nextSavesOrUpdater(savesRef.current)
      : nextSavesOrUpdater;
    const stored = persistSaves(nextSaves);
    savesRef.current = stored;
    setSaves(stored);
    return stored;
  }

  useEffect(() => {
    if (!isWorldCalendarGameplayActive({ activeSaveId, screen, practiceReturnScreen })) return undefined;
    function touchActiveWorldCalendar() {
      const result = touchActiveWorldCalendarSaves(savesRef.current, activeSaveId, new Date());
      if (result.changed) commitSaves(result.saves);
    }
    touchActiveWorldCalendar();
    const timer = window.setInterval(touchActiveWorldCalendar, WORLD_CALENDAR_HEARTBEAT_MS);
    return () => window.clearInterval(timer);
  }, [activeSaveId, practiceReturnScreen, screen]);

  function selectSave(saveId) {
    const selected = savesRef.current.find((save) => save.id === saveId);
    if (selected) {
      setKeyType(selected.keyType ?? "manual");
      setAutomaticKeyWpm(normalizeAutomaticKeyWpm(selected.automaticKeyWpm));
    }
    setActiveSaveId(saveId);
    persistActiveSaveId(saveId);
    setScreen("home");
  }

  function createAndSelect(save) {
    const next = commitSaves((current) => [...current, save]);
    const created = next.find((item) => item.id === save.id) ?? next[next.length - 1];
    if (created) selectSave(created.id);
  }

  function deleteSave(saveId) {
    commitSaves((current) => current.filter((save) => save.id !== saveId));
    if (activeSaveId === saveId) {
      setActiveSaveId(null);
      persistActiveSaveId(null);
    }
  }

  function enqueueAchievementAwards(awards) {
    const queued = (Array.isArray(awards) ? awards : [])
      .map((achievement) => ({ ...achievement, saveId: activeSaveId }));
    if (!queued.length) return;
    setAchievementQueue((current) => {
      const known = new Set(current.map((achievement) => `${achievement.saveId}:${achievement.id}`));
      return [...current, ...queued.filter((achievement) => !known.has(`${achievement.saveId}:${achievement.id}`))];
    });
  }

  function updateActiveSave(patch, { notifyAchievements = false } = {}) {
    if (!activeSaveId) return;
    let achievementSettlement = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const nextSave = { ...save, ...patch, updatedAt: new Date().toISOString() };
      if (!notifyAchievements) return nextSave;
      achievementSettlement = settleAchievementRewards(nextSave);
      return achievementSettlement.save;
    }));
    enqueueAchievementAwards(achievementSettlement?.newlyAwarded);
  }

  function recordActivePracticeAttempt(mode, result) {
    if (!activeSaveId) return;
    commitSaves((current) => current.map((save) => save.id === activeSaveId
      ? {
          ...save,
          practiceRecords: recordPracticeAttempt(save.practiceRecords, mode, result),
          updatedAt: new Date().toISOString(),
        }
      : save));
  }

  function purchaseForActiveSave(request) {
    if (!activeSaveId) return null;
    let transaction = null;
    let achievementSettlement = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = purchaseItem(save, request);
      if (!transaction.purchased) return transaction.save;
      achievementSettlement = settleAchievementRewards(transaction.save);
      transaction = { ...transaction, save: achievementSettlement.save };
      return achievementSettlement.save;
    }));
    enqueueAchievementAwards(achievementSettlement?.newlyAwarded);
    return transaction;
  }

  function equipForActiveSave(request) {
    if (!activeSaveId) return null;
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = equipOwnedItem(save, request);
      return transaction.save;
    }));
    return transaction;
  }

  function unlockTechnologyForActiveSave(technologyId) {
    if (!activeSaveId) return null;
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = unlockTechnology(save, technologyId);
      return transaction.save;
    }));
    return transaction;
  }
  function acceptMissionForActiveSave(missionId) {
    if (!activeSaveId) return null;
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = acceptMission(save, missionId);
      return transaction.accepted ? { ...transaction.save, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }

  function abandonMissionForActiveSave(missionId) {
    if (!activeSaveId) return null;
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = abandonMission(save, missionId);
      return transaction.abandoned ? { ...transaction.save, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }

  function claimMissionForActiveSave(missionId) {
    if (!activeSaveId) return null;
    let transaction = null;
    let achievementSettlement = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = claimMission(save, missionId);
      if (!transaction.claimed) return save;
      achievementSettlement = settleAchievementRewards(transaction.save);
      transaction = { ...transaction, save: achievementSettlement.save };
      return { ...achievementSettlement.save, updatedAt: new Date().toISOString() };
    }));
    enqueueAchievementAwards(achievementSettlement?.newlyAwarded);
    return transaction;
  }

  function settleLightsForActiveSave(result) {
    if (!activeSaveId) return null;
    let transaction = null;
    let achievementSettlement = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = settleLightsRun(save, result, { now: new Date() });
      if (!transaction.settled) return save;
      achievementSettlement = settleAchievementRewards(transaction.save);
      transaction = { ...transaction, save: achievementSettlement.save };
      return { ...achievementSettlement.save, updatedAt: new Date().toISOString() };
    }));
    enqueueAchievementAwards(achievementSettlement?.newlyAwarded);
    return transaction;
  }

  function updateExpeditionRunForActiveSave(run) {
    if (!activeSaveId) return;
    commitSaves((current) => current.map((save) => save.id === activeSaveId ? {
      ...save,
      expeditionState: normalizeExpeditionState({ ...save.expeditionState, activeRun: run }),
      updatedAt: new Date().toISOString(),
    } : save));
  }

  function settleExpeditionForActiveSave(run) {
    if (!activeSaveId) return null;
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = settleExpeditionRun(save, run, new Date().toISOString());
      if (!transaction.settled) return save;
      const qsl = createExpeditionQslRecord(run, transaction.qsoId);
      const qslRecords = qsl
        ? normalizeQslRecords([...(transaction.save.qslRecords ?? []), qsl])
        : transaction.save.qslRecords;
      const nextSave = { ...transaction.save, qslRecords, updatedAt: new Date().toISOString() };
      transaction = { ...transaction, save: nextSave, qslRecord: qsl };
      return nextSave;
    }));
    return transaction;
  }

  function confirmQslChoiceForActiveSave(recordId, choice) {
    if (!activeSaveId) return null;
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = confirmQslChoice(save.qslRecords, recordId, choice, new Date().toISOString());
      return transaction.confirmed ? { ...save, qslRecords: transaction.records, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }

  function updateQslStoryRunForActiveSave(run) {
    if (!activeSaveId) return;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const continuation = normalizeStoryContinuationState(save.storyContinuationState);
      return {
        ...save,
        storyContinuationStateVersion: STORY_CONTINUATION_STATE_VERSION,
        storyContinuationState: normalizeStoryContinuationState({
          ...continuation,
          chapter07: normalizeQslStoryState({ ...continuation.chapter07, activeRun: run }),
        }),
        updatedAt: new Date().toISOString(),
      };
    }));
  }

  function settleQslStoryForActiveSave(run) {
    if (!activeSaveId) return null;
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = settleQslStoryRun(save, run, new Date().toISOString());
      return transaction.settled ? { ...transaction.save, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }

  function updateServiceNetRunForActiveSave(run) {
    if (!activeSaveId) return;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const continuation = normalizeStoryContinuationState(save.storyContinuationState);
      return {
        ...save,
        storyContinuationStateVersion: STORY_CONTINUATION_STATE_VERSION,
        storyContinuationState: normalizeStoryContinuationState({
          ...continuation,
          chapter08: normalizeServiceNetState({ ...continuation.chapter08, activeRun: run }),
        }),
        updatedAt: new Date().toISOString(),
      };
    }));
  }

  function settleServiceNetForActiveSave(run) {
    if (!activeSaveId) return null;
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = settleServiceNetRun(save, run, new Date().toISOString());
      return transaction.settled ? { ...transaction.save, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }

  function updateCoordinateRelayRunForActiveSave(run) {
    if (!activeSaveId) return;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const continuation = normalizeStoryContinuationState(save.storyContinuationState);
      return {
        ...save,
        storyContinuationStateVersion: STORY_CONTINUATION_STATE_VERSION,
        storyContinuationState: normalizeStoryContinuationState({
          ...continuation,
          chapter09: normalizeCoordinateRelayState({ ...continuation.chapter09, activeRun: run }),
        }),
        updatedAt: new Date().toISOString(),
      };
    }));
  }

  function settleCoordinateRelayForActiveSave(run) {
    if (!activeSaveId) return null;
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = settleCoordinateRelayRun(save, run, new Date().toISOString());
      return transaction.settled ? { ...transaction.save, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }

  function updateContestRunForActiveSave(run) {
    if (!activeSaveId) return;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const continuation = normalizeStoryContinuationState(save.storyContinuationState);
      return {
        ...save,
        storyContinuationStateVersion: STORY_CONTINUATION_STATE_VERSION,
        storyContinuationState: normalizeStoryContinuationState({
          ...continuation,
          chapter10: normalizeContestState({ ...continuation.chapter10, activeRun: run }),
        }),
        updatedAt: new Date().toISOString(),
      };
    }));
  }

  async function settleContestForActiveSave(run) {
    if (!activeSaveId) return null;
    const { settleContestRun } = await import("./game/contestSettlement.js");
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = settleContestRun(save, run, new Date().toISOString());
      return transaction.settled ? { ...transaction.save, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }

  function updateListeningRunForActiveSave(run) {
    if (!activeSaveId) return;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const continuation = normalizeStoryContinuationState(save.storyContinuationState);
      return {
        ...save,
        storyContinuationStateVersion: STORY_CONTINUATION_STATE_VERSION,
        storyContinuationState: normalizeStoryContinuationState({
          ...continuation,
          chapter11: normalizeListeningState({ ...continuation.chapter11, activeRun: run }),
        }),
        updatedAt: new Date().toISOString(),
      };
    }));
  }

  async function settleListeningForActiveSave(run) {
    if (!activeSaveId) return null;
    const { settleListeningRun } = await import("./game/listeningSettlement.js");
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = settleListeningRun(save, run, new Date().toISOString());
      return transaction.settled ? { ...transaction.save, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }

  function updateStormRelayRunForActiveSave(run) {
    if (!activeSaveId) return;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const continuation = normalizeStoryContinuationState(save.storyContinuationState);
      return {
        ...save,
        storyContinuationStateVersion: STORY_CONTINUATION_STATE_VERSION,
        storyContinuationState: normalizeStoryContinuationState({
          ...continuation,
          chapter12: normalizeStormRelayState({ ...continuation.chapter12, activeRun: run }),
        }),
        updatedAt: new Date().toISOString(),
      };
    }));
  }

  async function settleStormRelayForActiveSave(run) {
    if (!activeSaveId) return null;
    const { settleStormRelayRun } = await import("./game/stormRelaySettlement.js");
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = settleStormRelayRun(save, run, new Date().toISOString());
      return transaction.settled ? { ...transaction.save, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }

  function updateNightOperationsRunForActiveSave(run) {
    if (!activeSaveId) return;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const continuation = normalizeStoryContinuationState(save.storyContinuationState);
      return { ...save, storyContinuationStateVersion: STORY_CONTINUATION_STATE_VERSION,
        storyContinuationState: normalizeStoryContinuationState({ ...continuation,
          chapter13: normalizeNightOperationsState({ ...continuation.chapter13, activeRun: run }) }),
        updatedAt: new Date().toISOString() };
    }));
  }

  async function settleNightOperationsForActiveSave(run) {
    if (!activeSaveId) return null;
    const { settleNightOperationsRun } = await import("./game/nightOperationsSettlement.js");
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = settleNightOperationsRun(save, run, new Date().toISOString());
      return transaction.settled ? { ...transaction.save, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }

  function updateFinalPromiseRunForActiveSave(run) {
    if (!activeSaveId) return;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const continuation = normalizeStoryContinuationState(save.storyContinuationState);
      return { ...save, storyContinuationStateVersion: STORY_CONTINUATION_STATE_VERSION,
        storyContinuationState: normalizeStoryContinuationState({ ...continuation,
          chapter14: normalizeFinalPromiseState({ ...continuation.chapter14, activeRun: run }) }),
        updatedAt: new Date().toISOString() };
    }));
  }

  async function settleFinalPromiseForActiveSave(run) {
    if (!activeSaveId) return null;
    const { settleFinalPromiseRun } = await import("./game/finalPromiseSettlement.js");
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = settleFinalPromiseRun(save, run, new Date().toISOString());
      return transaction.settled ? { ...transaction.save, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }

  async function settleFirstPageForActiveSave(input) {
    if (!activeSaveId) return null;
    const { settleFirstPage } = await import("./game/firstPageSettlement.js");
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = settleFirstPage(save, input);
      return transaction.settled ? { ...transaction.save, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }

  async function updateOpenStationGoalForActiveSave(goal, updatedAt) {
    if (!activeSaveId) return null;
    const { updateOpenStationGoal } = await import("./game/openStationDashboard.js");
    let transaction = null;
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      transaction = updateOpenStationGoal(save, goal, updatedAt);
      return transaction.updated ? { ...transaction.save, updatedAt: new Date().toISOString() } : save;
    }));
    return transaction;
  }


  function applySettings(next) {
    const nextWpm = normalizeAutomaticKeyWpm(next.automaticKeyWpm);
    setLanguage(next.language);
    setKeyType(next.keyType);
    setAutomaticKeyWpm(nextWpm);
    setQsoGuidance(normalizeQsoGuidance(next.qsoGuidance));
    setMediaSettings(normalizeChapterMediaSettings(next.mediaSettings));
    if (activeSave && ["home", "station", "chapter-one", "chapter-two", "chapter-three", "chapter-four", "chapter-five", "chapter-six", "chapter-seven", "chapter-eight", "chapter-nine", "chapter-ten", "chapter-eleven", "chapter-twelve", "chapter-thirteen", "chapter-fourteen", "chapter-fifteen", "lights", "expedition", "qsl-story", "service-net", "coordinate-relay", "contest", "listening", "storm-relay", "night-operations", "final-promise"].includes(screen)) {
      updateActiveSave({ keyType: next.keyType, automaticKeyWpm: nextWpm, qsoGuidance: normalizeQsoGuidance(next.qsoGuidance) });
    }
  }

  function updateActivePracticePreference(mode, preferences) {
    if (!activeSaveId) return;
    commitSaves((current) => current.map((save) => save.id === activeSaveId
      ? {
          ...save,
          practiceRecords: updatePracticePreference(save.practiceRecords, mode, preferences),
          updatedAt: new Date().toISOString(),
        }
      : save));
  }

  function enterPractice(origin) {
    setPracticeReturnScreen(origin === "home" ? "home" : "start");
    setScreen("practice");
  }

  function leavePractice() {
    setScreen(practiceReturnScreen === "home" && activeSave ? "home" : "start");
  }

  function enterLights(mode) {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if ((!mode || mode === "story") && chapterFiveStoryModel(current).status !== "claimed") return enterChapterFive();
    setLightsMode(["story", "annual", "practice"].includes(mode) ? mode : "story");
    setScreen("lights");
  }

  function leaveChapterOneReview() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete("review");
      url.searchParams.delete("beat");
      window.history.replaceState({}, "", url);
    } catch {
      // The review still returns to the title when history APIs are unavailable.
    }
    setScreen("start");
  }

  function enterChapterOne() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterOneStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-01");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-one");
  }

  function advanceChapterOne(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterOnePresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterOne() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterOneStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.candidate) return;
    claimMissionForActiveSave("story-01");
  }

  function enterChapterTwo() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterTwoStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-02");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-two");
  }

  function advanceChapterTwo(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterTwoPresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterTwo() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterTwoStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.candidate) return;
    claimMissionForActiveSave("story-02");
  }

  function enterChapterThree() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterThreeStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-03");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-three");
  }

  function advanceChapterThree(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterThreePresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterThree() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterThreeStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.candidate) return;
    claimMissionForActiveSave("story-03");
  }

  function enterChapterFour() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterFourStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-04");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-four");
  }

  function advanceChapterFour(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterFourPresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterFour() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterFourStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.candidate) return;
    claimMissionForActiveSave("story-04");
  }

  function enterChapterFive() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterFiveStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-05");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-five");
  }

  function advanceChapterFive(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterFivePresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterFive() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterFiveStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.candidate) return;
    claimMissionForActiveSave("story-05");
  }

  function startChapterFiveActivity() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterFiveStoryModel(current);
    if (!model.playable || model.step !== 2 || model.candidate) return;
    setLightsMode("story");
    setScreen("lights");
  }

  function enterChapterSix() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterSixStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-06");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-six");
  }

  function advanceChapterSix(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterSixPresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterSix() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterSixStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.candidate) return;
    claimMissionForActiveSave("story-06");
  }

  function startChapterSixActivity() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterSixStoryModel(current);
    if (!model.playable || model.step !== 2 || model.candidate) return;
    setScreen("expedition");
  }

  function enterChapterSeven() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterSevenStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-07");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-seven");
  }

  function advanceChapterSeven(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterSevenPresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterSeven() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterSevenStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.candidate) return;
    claimMissionForActiveSave("story-07");
  }

  function startChapterSevenActivity() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterSevenStoryModel(current);
    if (!model.playable || model.step !== 2 || model.candidate) return;
    setScreen("qsl-story");
  }

  function enterChapterEight() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterEightStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-08");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-eight");
  }

  function advanceChapterEight(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterEightPresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterEight() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterEightStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.candidate) return;
    claimMissionForActiveSave("story-08");
  }

  function startChapterEightActivity() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterEightStoryModel(current);
    if (!model.playable || model.step !== 2 || model.candidate) return;
    setScreen("service-net");
  }

  function enterChapterNine() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterNineStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-09");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-nine");
  }

  function advanceChapterNine(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterNinePresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterNine() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterNineStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.candidate) return;
    claimMissionForActiveSave("story-09");
  }

  function startChapterNineActivity() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterNineStoryModel(current);
    if (!model.playable || model.step !== 2 || model.candidate) return;
    setScreen("coordinate-relay");
  }

  function enterChapterFifteen() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterFifteenStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-15");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-fifteen");
  }

  function advanceChapterFifteen(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterFifteenPresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterFifteen() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterFifteenStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.record) return;
    // Old saves may have sealed the page before presentation bookmarks existed.
    advanceChapterFifteen("log");
    claimMissionForActiveSave("story-15");
  }

  function startChapterFifteenActivity() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterFifteenStoryModel(current);
    if (!model.playable || model.step !== 2 || model.record || model.candidate) return;
    setScreen("station");
  }

  function chooseChapterFifteen(goal) {
    commitSaves(current => current.map(save => save.id === activeSaveId ? chooseChapterFifteenGoal(save, goal).save : save));
  }

  async function sealChapterFifteen() {
    let transaction = null;
    commitSaves(current => current.map(save => {
      if (save.id !== activeSaveId) return save;
      transaction = sealChapterFifteenPresentation(save, new Date().toISOString());
      return transaction.settled ? {...transaction.save, updatedAt:new Date().toISOString()} : save;
    }));
    return transaction;
  }

  function enterChapterFourteen() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterFourteenStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-14");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-fourteen");
  }

  function advanceChapterFourteen(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterFourteenPresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterFourteen() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterFourteenStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.record) return;
    claimMissionForActiveSave("story-14");
  }

  function startChapterFourteenActivity() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterFourteenStoryModel(current);
    if (!model.playable || model.step !== 2 || model.record) return;
    setScreen("final-promise");
  }

  function enterFinalPromise() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (chapterFourteenStoryModel(current).status !== "claimed") return enterChapterFourteen();
    setScreen("final-promise");
  }

  function enterChapterThirteen() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterThirteenStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-13");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-thirteen");
  }

  function advanceChapterThirteen(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterThirteenPresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterThirteen() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterThirteenStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.record) return;
    claimMissionForActiveSave("story-13");
  }

  function startChapterThirteenActivity() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterThirteenStoryModel(current);
    if (!model.playable || model.step !== 2 || model.record) return;
    setScreen("night-operations");
  }

  function enterNightOperations() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (chapterThirteenStoryModel(current).status !== "claimed") return enterChapterThirteen();
    setScreen("night-operations");
  }

  function enterChapterTwelve() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterTwelveStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-12");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-twelve");
  }

  function advanceChapterTwelve(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterTwelvePresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterTwelve() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterTwelveStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.record) return;
    claimMissionForActiveSave("story-12");
  }

  function startChapterTwelveActivity() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterTwelveStoryModel(current);
    if (!model.playable || model.step !== 2 || model.record) return;
    setScreen("storm-relay");
  }

  function enterStormRelay() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (chapterTwelveStoryModel(current).status !== "claimed") return enterChapterTwelve();
    setScreen("storm-relay");
  }

  function enterChapterEleven() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterElevenStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-11");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-eleven");
  }

  function advanceChapterEleven(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterElevenPresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterEleven() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterElevenStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.record) return;
    claimMissionForActiveSave("story-11");
  }

  function startChapterElevenActivity() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterElevenStoryModel(current);
    if (!model.playable || model.step !== 2 || model.record) return;
    setScreen("listening");
  }

  function enterListening() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (chapterElevenStoryModel(current).status !== "claimed") return enterChapterEleven();
    setScreen("listening");
  }

  function enterChapterTen() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (!current) return;
    const model = chapterTenStoryModel(current);
    if (model.status === "available") {
      const accepted = acceptMissionForActiveSave("story-10");
      if (!accepted?.accepted) return;
    } else if (!model.playable) return;
    setScreen("chapter-ten");
  }

  function advanceChapterTen(beat) {
    commitSaves((current) => current.map((save) => {
      if (save.id !== activeSaveId) return save;
      const result = advanceChapterTenPresentation(save, beat);
      return result.updated ? { ...result.save, updatedAt: new Date().toISOString() } : save;
    }));
  }

  function claimChapterTen() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterTenStoryModel(current);
    if (model.status !== "ready" || model.step !== 4 || !model.candidate) return;
    claimMissionForActiveSave("story-10");
  }

  function startChapterTenActivity() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    const model = chapterTenStoryModel(current);
    if (!model.playable || model.step !== 2 || model.candidate) return;
    setScreen("contest");
  }

  function enterContest() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (chapterTenStoryModel(current).status !== "claimed") return enterChapterTen();
    setScreen("contest");
  }

  function enterCoordinateRelay() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (chapterNineStoryModel(current).status !== "claimed") return enterChapterNine();
    setScreen("coordinate-relay");
  }

  function enterServiceNet() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (chapterEightStoryModel(current).status !== "claimed") return enterChapterEight();
    setScreen("service-net");
  }

  function enterQslStory() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (chapterSevenStoryModel(current).status !== "claimed") return enterChapterSeven();
    setScreen("qsl-story");
  }

  function enterExpedition() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    if (chapterSixStoryModel(current).status !== "claimed") return enterChapterSix();
    setScreen("expedition");
  }

  function enterHomeStation() {
    const current = savesRef.current.find((item) => item.id === activeSaveId);
    setScreen(chapterOneStoryModel(current).playable ? "chapter-one" : chapterTwoStoryModel(current).playable ? "chapter-two" : chapterThreeStoryModel(current).playable ? "chapter-three" : chapterFourStoryModel(current).playable ? "chapter-four" : chapterFiveStoryModel(current).playable ? "chapter-five" : chapterSixStoryModel(current).playable ? "chapter-six" : chapterSevenStoryModel(current).playable ? "chapter-seven" : chapterEightStoryModel(current).playable ? "chapter-eight" : chapterNineStoryModel(current).playable ? "chapter-nine" : chapterTenStoryModel(current).playable ? "chapter-ten" : chapterElevenStoryModel(current).playable ? "chapter-eleven" : chapterTwelveStoryModel(current).playable ? "chapter-twelve" : chapterThirteenStoryModel(current).playable ? "chapter-thirteen" : chapterFourteenStoryModel(current).playable ? "chapter-fourteen" : chapterFifteenStoryModel(current).playable ? "chapter-fifteen" : "station");
  }

  let currentScreen;
  if (screen === "chapter-one-review") currentScreen = <ChapterOneReviewScreen language={language} onBack={leaveChapterOneReview} onSettings={() => setSettingsOpen(true)} inputBlocked={settingsOpen} />;
  else if (screen === "chapter-one" && activeSave) currentScreen = <ChapterOneStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterOne} onEnterStation={() => setScreen("station")} onClaim={claimChapterOne}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-two" && activeSave) currentScreen = <ChapterTwoStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterTwo} onEnterStation={() => setScreen("station")} onClaim={claimChapterTwo}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-three" && activeSave) currentScreen = <ChapterThreeStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterThree} onEnterStation={() => setScreen("station")} onClaim={claimChapterThree}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-four" && activeSave) currentScreen = <ChapterFourStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterFour} onEnterStation={() => setScreen("station")} onClaim={claimChapterFour}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-five" && activeSave) currentScreen = <ChapterFiveStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterFive} onEnterActivity={startChapterFiveActivity} onClaim={claimChapterFive}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-six" && activeSave) currentScreen = <ChapterSixStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterSix} onEnterActivity={startChapterSixActivity} onClaim={claimChapterSix}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-seven" && activeSave) currentScreen = <ChapterSevenStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterSeven} onEnterActivity={startChapterSevenActivity} onClaim={claimChapterSeven}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-eight" && activeSave) currentScreen = <ChapterEightStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterEight} onEnterActivity={startChapterEightActivity} onClaim={claimChapterEight}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-nine" && activeSave) currentScreen = <ChapterNineStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterNine} onEnterActivity={startChapterNineActivity} onClaim={claimChapterNine}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-ten" && activeSave) currentScreen = <ChapterTenStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterTen} onEnterActivity={startChapterTenActivity} onClaim={claimChapterTen}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-eleven" && activeSave) currentScreen = <ChapterElevenStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterEleven} onEnterActivity={startChapterElevenActivity} onClaim={claimChapterEleven}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-fifteen" && activeSave) currentScreen = <ChapterFifteenStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterFifteen} onChooseGoal={chooseChapterFifteen} onSeal={sealChapterFifteen}
    onEnterActivity={startChapterFifteenActivity} onClaim={claimChapterFifteen}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-fourteen" && activeSave) currentScreen = <ChapterFourteenStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterFourteen} onEnterActivity={startChapterFourteenActivity} onClaim={claimChapterFourteen}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-thirteen" && activeSave) currentScreen = <ChapterThirteenStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterThirteen} onEnterActivity={startChapterThirteenActivity} onClaim={claimChapterThirteen}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "chapter-twelve" && activeSave) currentScreen = <ChapterTwelveStoryScreen
    key={activeSave.id} language={language} save={activeSave} inputBlocked={settingsOpen}
    onAdvance={advanceChapterTwelve} onEnterActivity={startChapterTwelveActivity} onClaim={claimChapterTwelve}
    onBack={() => setScreen("home")} onSettings={() => setSettingsOpen(true)}
  />;
  else if (screen === "start") currentScreen = <StartScreen language={language} setLanguage={setLanguage} onStart={() => setScreen("saves")} onPractice={() => enterPractice("start")} onSettings={() => setSettingsOpen(true)} onManual={() => setManualOpen(true)} />;
  else if (screen === "saves") currentScreen = <SaveSelectScreen language={language} saves={saves} activeSaveId={activeSaveId} defaultKeyType={keyType} defaultAutomaticKeyWpm={automaticKeyWpm} defaultQsoGuidance={qsoGuidance} onLoad={selectSave} onCreate={createAndSelect} onDelete={deleteSave} onBack={() => setScreen("start")} />;
  else if (screen === "home" && activeSave) currentScreen = <HomeScreen language={language} save={activeSave} onPurchase={purchaseForActiveSave} onEquipItem={equipForActiveSave} onUnlockTechnology={unlockTechnologyForActiveSave} onAcceptMission={acceptMissionForActiveSave} onClaimMission={claimMissionForActiveSave} onAbandonMission={abandonMissionForActiveSave} onEnterChapterOne={enterChapterOne} onEnterChapterTwo={enterChapterTwo} onEnterChapterThree={enterChapterThree} onEnterChapterFour={enterChapterFour} onEnterChapterFive={enterChapterFive} onEnterChapterSix={enterChapterSix} onEnterChapterSeven={enterChapterSeven} onEnterChapterEight={enterChapterEight} onEnterChapterNine={enterChapterNine} onEnterChapterTen={enterChapterTen} onEnterChapterEleven={enterChapterEleven} onEnterChapterTwelve={enterChapterTwelve} onEnterChapterThirteen={enterChapterThirteen} onEnterChapterFourteen={enterChapterFourteen} onEnterChapterFifteen={enterChapterFifteen} onEnterLights={enterLights} onEnterExpedition={enterExpedition} onEnterQslStory={enterQslStory} onEnterServiceNet={enterServiceNet} onEnterCoordinateRelay={enterCoordinateRelay} onEnterContest={enterContest} onEnterListening={enterListening} onEnterStormRelay={enterStormRelay} onEnterNightOperations={enterNightOperations} onEnterFinalPromise={enterFinalPromise} onSettleFirstPage={settleFirstPageForActiveSave} onUpdateOpenStationGoal={updateOpenStationGoalForActiveSave} onConfirmQslChoice={confirmQslChoiceForActiveSave} onEnterStation={enterHomeStation} onEnterPractice={() => enterPractice("home")} onBack={() => setScreen("saves")} onSettings={() => setSettingsOpen(true)} />;
  else if (screen === "practice") {
    const persistentStats = practiceStatsByMode(activeSave?.practiceRecords);
    if (activeSave?.practiceRecords) {
      Object.keys(persistentStats).forEach((mode) => {
        persistentStats[mode].recentTargets = activeSave.practiceRecords[mode]?.recentTargets ?? [];
      });
    }
    currentScreen = <PracticeScreen
      language={language}
      automaticKeyWpm={activeSave?.automaticKeyWpm ?? automaticKeyWpm}
      inputBlocked={settingsOpen}
      persistentStats={persistentStats}
      recordingCallsign={activeSave?.callsign ?? null}
      onRecordAttempt={recordActivePracticeAttempt}
      onPreferenceChange={updateActivePracticePreference}
      onSessionComplete={() => {}}
      onSettings={() => setSettingsOpen(true)}
      onBack={leavePractice}
    />;
  }
  else if (screen === "lights" && activeSave) currentScreen = <LightsEventScreen
    key={`${activeSave.id}:${lightsMode}`}
    language={language}
    mode={lightsMode}
    save={activeSave}
    inputBlocked={settingsOpen}
    onActivityRisk={setActivityRisk}
    onSettle={settleLightsForActiveSave}
    onContinueStory={enterChapterFive}
    onSettings={() => setSettingsOpen(true)}
    onBack={() => setScreen(lightsMode === "story" && chapterFiveStoryModel(activeSave).playable ? "chapter-five" : "home")}
  />;
  else if (screen === "expedition" && activeSave) currentScreen = <ExpeditionScreen
    key={`${activeSave.id}:expedition`}
    language={language}
    save={activeSave}
    inputBlocked={settingsOpen}
    onActivityRisk={setActivityRisk}
    onRunChange={updateExpeditionRunForActiveSave}
    onSettle={settleExpeditionForActiveSave}
    onContinueStory={enterChapterSix} onSettings={() => setSettingsOpen(true)}
    onBack={() => setScreen(chapterSixStoryModel(activeSave).playable ? "chapter-six" : "home")}
  />;
  else if (screen === "qsl-story" && activeSave) currentScreen = <QslStoryScreen
    key={`${activeSave.id}:qsl-story`}
    language={language}
    save={activeSave}
    inputBlocked={settingsOpen}
    onActivityRisk={setActivityRisk}
    onRunChange={updateQslStoryRunForActiveSave}
    onSettle={settleQslStoryForActiveSave}
    onConfirmSourceChoice={confirmQslChoiceForActiveSave}
    onContinueStory={enterChapterSeven} onSettings={() => setSettingsOpen(true)}
    onBack={() => setScreen(chapterSevenStoryModel(activeSave).playable ? "chapter-seven" : "home")}
  />;
  else if (screen === "service-net" && activeSave) currentScreen = <ServiceNetScreen
    key={`${activeSave.id}:service-net`}
    language={language}
    save={activeSave}
    inputBlocked={settingsOpen}
    onActivityRisk={setActivityRisk}
    onRunChange={updateServiceNetRunForActiveSave}
    onSettle={settleServiceNetForActiveSave}
    onContinueStory={enterChapterEight} onSettings={() => setSettingsOpen(true)}
    onBack={() => setScreen(chapterEightStoryModel(activeSave).playable ? "chapter-eight" : "home")}
  />;
  else if (screen === "coordinate-relay" && activeSave) currentScreen = <CoordinateRelayScreen
    key={`${activeSave.id}:coordinate-relay`}
    language={language}
    save={activeSave}
    inputBlocked={settingsOpen}
    onActivityRisk={setActivityRisk}
    onRunChange={updateCoordinateRelayRunForActiveSave}
    onSettle={settleCoordinateRelayForActiveSave}
    onContinueStory={enterChapterNine} onSettings={() => setSettingsOpen(true)}
    onBack={() => setScreen(chapterNineStoryModel(activeSave).playable ? "chapter-nine" : "home")}
  />;
  else if (screen === "contest" && activeSave) currentScreen = <ContestScreen
    key={`${activeSave.id}:contest`}
    language={language}
    save={activeSave}
    inputBlocked={settingsOpen}
    onActivityRisk={setActivityRisk}
    onRunChange={updateContestRunForActiveSave}
    onSettle={settleContestForActiveSave}
    onContinueStory={enterChapterTen} onSettings={() => setSettingsOpen(true)}
    onBack={() => setScreen(chapterTenStoryModel(activeSave).playable ? "chapter-ten" : "home")}
  />;
  else if (screen === "listening" && activeSave) currentScreen = <ListeningScreen
    key={`${activeSave.id}:listening`}
    language={language}
    save={activeSave}
    inputBlocked={settingsOpen}
    onActivityRisk={setActivityRisk}
    onRunChange={updateListeningRunForActiveSave}
    onSettle={settleListeningForActiveSave}
    onContinueStory={enterChapterEleven} onSettings={() => setSettingsOpen(true)}
    onBack={() => setScreen(chapterElevenStoryModel(activeSave).playable ? "chapter-eleven" : "home")}
  />;
  else if (screen === "storm-relay" && activeSave) currentScreen = <StormRelayScreen
    key={`${activeSave.id}:storm-relay`}
    language={language}
    save={activeSave}
    inputBlocked={settingsOpen}
    onActivityRisk={setActivityRisk}
    onRunChange={updateStormRelayRunForActiveSave}
    onSettle={settleStormRelayForActiveSave}
    onContinueStory={enterChapterTwelve} onSettings={() => setSettingsOpen(true)}
    onBack={() => setScreen(chapterTwelveStoryModel(activeSave).playable ? "chapter-twelve" : "home")}
  />;
  else if (screen === "night-operations" && activeSave) currentScreen = <NightOperationsScreen
    key={`${activeSave.id}:night-operations`}
    language={language}
    save={activeSave}
    inputBlocked={settingsOpen}
    onActivityRisk={setActivityRisk}
    onRunChange={updateNightOperationsRunForActiveSave}
    onSettle={settleNightOperationsForActiveSave}
    onContinueStory={enterChapterThirteen} onSettings={() => setSettingsOpen(true)}
    onBack={() => setScreen(chapterThirteenStoryModel(activeSave).playable ? "chapter-thirteen" : "home")}
  />;
  else if (screen === "final-promise" && activeSave) currentScreen = <FinalPromiseScreen
    key={`${activeSave.id}:final-promise`}
    language={language}
    save={activeSave}
    inputBlocked={settingsOpen}
    onActivityRisk={setActivityRisk}
    onRunChange={updateFinalPromiseRunForActiveSave}
    onSettle={settleFinalPromiseForActiveSave}
    onContinueStory={enterChapterFourteen} onSettings={() => setSettingsOpen(true)}
    onBack={() => setScreen(chapterFourteenStoryModel(activeSave).playable ? "chapter-fourteen" : "home")}
  />;
  else if (activeSave) currentScreen = <StationScreen key={activeSave.id} language={language} keyType={activeSave.keyType ?? keyType} save={activeSave} onActivityRisk={setActivityRisk} onSaveUpdate={updateActiveSave} inputBlocked={settingsOpen} reviewAssist={Boolean(localReviewBoot)} onSettings={() => setSettingsOpen(true)} onBack={() => setScreen("home")} onContinueStory={(chapter) => chapter === 15 ? enterChapterFifteen() : chapter === 4 ? enterChapterFour() : chapter === 3 ? enterChapterThree() : chapter === 2 ? enterChapterTwo() : enterChapterOne()} />;
  else currentScreen = <SaveSelectScreen language={language} saves={saves} activeSaveId={activeSaveId} defaultKeyType={keyType} defaultAutomaticKeyWpm={automaticKeyWpm} defaultQsoGuidance={qsoGuidance} onLoad={selectSave} onCreate={createAndSelect} onDelete={deleteSave} onBack={() => setScreen("start")} />;
  if (localReviewBoot && !["chapter-one", "chapter-one-review", "station"].includes(screen)) currentScreen = <ChapterOneLocalMenu
    language={language} save={activeSave} inputBlocked={settingsOpen}
    onContinue={enterChapterOne} onReview={() => setScreen("chapter-one-review")} onSettings={() => setSettingsOpen(true)}
    onReset={() => {
      const next = bootstrapChapterOneLocalReview(globalThis.localStorage, { reset: true });
      commitSaves(next.saves);
      setActiveSaveId(next.activeSaveId);
      setAchievementQueue([]);
      setScreen("chapter-one");
    }}
  />;
  const activeChapter = localReviewBoot || screen === "chapter-one-review" ? 1 : chapterForScreen(screen, activeSave);
  return <>
    <Suspense fallback={<main className="screen route-loading-screen" aria-busy="true" />}>
      <ChapterMediaStage chapter={activeChapter} settings={mediaSettings} paused={settingsOpen}>
        {currentScreen}
      </ChapterMediaStage>
    </Suspense>
    {!localReviewBoot && !["chapter-one-review", "chapter-one", "chapter-two", "chapter-three", "chapter-four", "chapter-five", "chapter-six", "chapter-seven", "chapter-eight", "chapter-nine", "chapter-ten", "chapter-eleven", "chapter-twelve", "chapter-thirteen", "chapter-fourteen", "chapter-fifteen"].includes(screen) && <NetworkIndicator language={language} />}
    <Suspense fallback={null}><AchievementNotification
        language={language}
        activeAchievement={achievementQueue[0] ?? null}
        queueSize={achievementQueue.length}
        suspended={settingsOpen || manualOpen}
        onDismiss={() => setAchievementQueue((current) => current.slice(1))}
      /></Suspense>
    {manualOpen && <Suspense fallback={null}><StationManualModal language={language} onClose={() => setManualOpen(false)} /></Suspense>}
    {settingsOpen && <SettingsModal
      language={language}
      keyType={activeSave && ["home", "station", "chapter-one", "chapter-two", "chapter-three", "chapter-four", "chapter-five", "chapter-six", "chapter-seven", "chapter-eight", "chapter-nine", "chapter-ten", "chapter-eleven", "chapter-twelve", "chapter-thirteen", "chapter-fourteen", "chapter-fifteen", "lights", "expedition", "qsl-story", "service-net", "coordinate-relay", "contest", "listening", "storm-relay", "night-operations", "final-promise"].includes(screen) ? activeSave.keyType : keyType}
      automaticKeyWpm={activeSave && ["home", "station", "chapter-one", "chapter-two", "chapter-three", "chapter-four", "chapter-five", "chapter-six", "chapter-seven", "chapter-eight", "chapter-nine", "chapter-ten", "chapter-eleven", "chapter-twelve", "chapter-thirteen", "chapter-fourteen", "chapter-fifteen", "lights", "expedition", "qsl-story", "service-net", "coordinate-relay", "contest", "listening", "storm-relay", "night-operations", "final-promise"].includes(screen) ? activeSave.automaticKeyWpm : automaticKeyWpm}
      qsoGuidance={activeSave && ["home", "station", "chapter-one", "chapter-two", "chapter-three", "chapter-four", "chapter-five", "chapter-six", "chapter-seven", "chapter-eight", "chapter-nine", "chapter-ten", "chapter-eleven", "chapter-twelve", "chapter-thirteen", "chapter-fourteen", "chapter-fifteen", "lights", "expedition", "qsl-story", "service-net", "coordinate-relay", "contest", "listening", "storm-relay", "night-operations", "final-promise"].includes(screen) ? activeSave.qsoGuidance : qsoGuidance}
      mediaSettings={mediaSettings}
      onApply={applySettings}
      onClose={() => setSettingsOpen(false)}
    />}
  </>;
}
