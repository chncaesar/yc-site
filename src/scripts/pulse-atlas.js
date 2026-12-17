const SCREEN_WINDOW_SEC = 6.0;

const PULSES = [
  {
    id: 'he',
    name: '和脉',
    pinyin: 'HE MAI',
    nature: '可寒可热',
    natureLabel: '可寒可热 · 平脉',
    screenRate: '7 跳/屏 · 约 70 次/分',
    shortRate: '7 跳/屏',
    amplitudeScore: 60,
    amplitudeText: '中等适度（1.36×）',
    forceScore: 62,
    forceText: '从容和缓、柔和有力',
    rhythmScore: 98,
    rhythmText: '7 跳/屏 · 节律一致',
    tensionLabel: '柔韧和缓',
    tactileLabel: '来去从容',
    dim1Summary: `脉管粗细适中，管壁弹性柔韧，收缩与舒张过渡圆润平稳；无紧束绷急或松弛虚塌之偏，切诊指腹下呈柔和均匀的横向起伏。`,
    dim2Summary: `标准 6 秒视窗内呈 7 跳/屏（约 70 次/分），升支与降支坡度对称从容，主波圆润伴清晰重搏波，节律始终均匀一致，快而不乱、慢而不怠。`,
    feature: `脉势来去节律一致且从容，快而不乱，慢而不怠。与脉形无关，可与众多脉象兼见。`,
    mechanisms: [
      `“和”就是协调、均衡。五行之中，土居中，具有“和中”之能力，所以和脉代表胃气尚存。`
    ],
    syndrome: `平脉（正常脉象）。若在病中见到和脉，往往是病情向好的佳兆。`,
    treatment: `因和脉为调和之象，属生理状态或病愈佳兆，故无需治法与方药。`,
    diff: `和脉作为一切异常脉势的参照基准（平脉）：可与多种兼脉并见；病脉中一旦透出和缓有神之气，提示胃气未败、正气可复。`
  },
  {
    id: 'chi',
    name: '迟脉',
    pinyin: 'CHI MAI',
    nature: '寒',
    natureLabel: '寒象',
    screenRate: '4 跳/屏 · <70 次/分（典型60次）',
    shortRate: '4 跳/屏',
    amplitudeScore: 52,
    amplitudeText: '中等偏沉稳（1.28×）',
    forceScore: 46,
    forceText: '搏动稍迟钝',
    rhythmScore: 92,
    rhythmText: '4 跳/屏 · 周期延长',
    tensionLabel: '偏静缓沉稳',
    tactileLabel: '迟缓悠长',
    dim1Summary: `脉管张力偏静缓，充盈扩张过程舒展而慢，复原后管壁在较长的舒张期保持安静弛缓状态，呈阴静阳缓之象。`,
    dim2Summary: `每屏仅约 4 跳（临床每分钟 70 次以下，以 60 次左右为典型），脉动周期明显拉长，升支稍缓、波峰平实，两次搏动之间有较长的平直休止带。`,
    feature: `脉搏动的频率很慢，1 分钟搏动 70 次以下，以 60 次左右为典型。`,
    mechanisms: [
      `阴主静、阳主动。阴偏盛而阳气的动力不足，使搏动发生迟钝。`
    ],
    syndrome: `寒证。多见于运动员（生理性）、阳虚患者、主寒滞的患者等。`,
    treatment: `温热法（温阳散寒，助阳气鼓动血行）。`,
    diff: `需辨别生理性缓脉（如运动员，虽迟而脉来和缓有力、胃气充沛）与病理性寒滞阳虚迟脉（搏动迟钝乏力）。`
  },
  {
    id: 'jin',
    name: '紧脉',
    pinyin: 'JIN MAI',
    nature: '寒',
    natureLabel: '寒象',
    screenRate: '7 跳/屏 · 绷急弹指',
    shortRate: '陡急弹指',
    amplitudeScore: 78,
    amplitudeText: '高主波配高潮肩（1.44×）',
    forceScore: 92,
    forceText: '紧绷弹指、拒急有力',
    rhythmScore: 86,
    rhythmText: '节律急促劲紧',
    tensionLabel: '紧束高张力',
    tactileLabel: '琴弦回弹',
    dim1Summary: `寒邪困遏阳气致脉管紧束拒急：血管内径偏收紧而管壁张力极高，搏动瞬间如拉紧的弓弦横向骤然弹出，指腹可感到高频绷直回弹感。`,
    dim2Summary: `波形呈典型“陡峭升支 + 高主波 + 高潮波肩”：上升支近乎直立冲顶，高主波后紧随高位平台状潮波肩，随即迅速回落，指下如琴弦回弹。`,
    feature: `脉搏应指迅速而有紧绷拉直感，如一根紧绷的琴弦回弹于指下。复合脉多伴随胶、躁、软等脉。`,
    mechanisms: [
      `寒邪困遏阳气，致脉管紧束而拒急。`
    ],
    syndrome: `寒邪郁滞。多见于外感着凉、气阴两虚及更年期患者等。`,
    treatment: `开郁散寒。`,
    diff: `核心鉴别（紧脉 vs 弦脉）：紧脉是一种“如琴弦回弹”的脉势（动态发力与回弹急骤，对应高主波与高潮波肩）；而弦脉是一种“如触琴弦”的脉形（管壁端直如弦）。`
  },
  {
    id: 'shuo',
    name: '数脉',
    pinyin: 'SHUO MAI',
    nature: '热',
    natureLabel: '热象',
    screenRate: '11 跳/屏 · >90 次/分（典型110次）',
    shortRate: '11 跳/屏',
    amplitudeScore: 70,
    amplitudeText: '中大充实（1.42×）',
    forceScore: 78,
    forceText: '急促流畅有力',
    rhythmScore: 94,
    rhythmText: '11 跳/屏 · 快而整齐',
    tensionLabel: '活跃亢盛',
    tactileLabel: '急促整齐',
    dim1Summary: `气血运行加速，脉管舒缩频率显著加快；管壁搏动紧促而不失圆滑连续感，血流充盈迅速，呈热迫血行之势。`,
    dim2Summary: `标准 6 秒视窗内密集出现 11 跳（每分钟 90 次以上，以 110 次左右为典型），波峰紧凑排布、舒张期极短，但整体频率快而整齐有序。`,
    feature: `脉搏动的频率过快，1 分钟搏动 90 次以上，以 110 次左右为典型。`,
    mechanisms: [
      `本质是气血运行加速。阴阳失衡、正邪交争，阳亢则热。`,
      `① 阴虚不能制阳，虚火旺而脉快，属虚热；`,
      `② 体内瘀堵，气机郁滞化热，机体调动正气进行疏通，属实热。`
    ],
    syndrome: `热证。多见于酒后、发热患者或心脏病患者等。`,
    treatment: `虚热：滋阴降火；实热：解郁泻火。`,
    diff: `数脉虽快而整齐，需与乱脉（快慢轻重全无规律）区分，也需结合力度与兼脉辨别“虚热（阴虚火旺）”与“实热（瘀滞化热）”。`
  },
  {
    id: 'zao',
    name: '躁脉',
    pinyin: 'ZAO MAI',
    nature: '热',
    natureLabel: '热象（燥证）',
    screenRate: '7–8 跳/屏 · 骤起骤落',
    shortRate: '骤起骤落',
    amplitudeScore: 84,
    amplitudeText: '瞬时尖峰（1.48×）',
    forceScore: 88,
    forceText: '瞬间跳跃、后劲顿失',
    rhythmScore: 68,
    rhythmText: '躁动跳跃、来去无踪',
    tensionLabel: '瞬跳骤塌',
    tactileLabel: '直上直下',
    dim1Summary: `脉管平时似显空寂收束，搏动瞬间血管壁猛然向外暴跳冲指，随即毫无缓冲地塌陷复位，缺乏持续充盈托指感。`,
    dim2Summary: `波形呈极窄针尖状“骤起骤落”：垂直升起至高峰后立即垂直坠回基线，既无潮波肩也无余尾，呈瞬间跳跃状，“来无影去无踪”。`,
    feature: `应指间来去呈瞬间跳跃状，直上直下，来无影去无踪。可和洪脉并见。`,
    mechanisms: [
      `① 精血不足而伴整体阳虚，形成躁动之象——寒燥，可见于房劳过后；`,
      `② 阴虚内热，虚火上扰，形成躁动之象——虚燥，可见于运动大汗后伤津；`,
      `③ 病理产物瘀滞，气机郁滞化热，形成阳亢欲飞之象——郁燥，可见于放化疗患者。`
    ],
    syndrome: `燥证（寒燥、虚燥、郁燥）。`,
    treatment: `① 精血不足：重在填精补血；② 阴虚内热：重在滋补阴津；③ 郁而化热：重在参考兼脉，辨脉论治。`,
    diff: `重要鉴别（躁脉 vs 洪脉）：二者可并见，但洪脉“来盛去衰”尚有缓缓退潮之尾；躁脉则是“直上直下、来去无踪”，伤及精血阴津的程度更深、病症更重。`
  },
  {
    id: 'hong',
    name: '洪脉',
    pinyin: 'HONG MAI',
    nature: '可寒可热',
    natureLabel: '可寒可热',
    screenRate: '7 跳/屏 · 来盛去衰',
    shortRate: '升急降缓',
    amplitudeScore: 96,
    amplitudeText: '极宽大洪涌（1.64×）',
    forceScore: 85,
    forceText: '来急如潮、去缓渐衰',
    rhythmScore: 84,
    rhythmText: '节奏偏宏大延绵',
    tensionLabel: '宽阔充涌',
    tactileLabel: '潮水拍岸',
    dim1Summary: `脉管横向极度扩张充盈，管径明显增宽；收缩期血管如浪涌般阔大顶指，随后管壁缓缓回落，“来盛去衰”的横向落差极为显著。`,
    dim2Summary: `主波高大宽阔，呈典型“升急降缓”形态：上升支陡迅有力（来盛），越过宽阔波峰后呈现一条长而平缓倾斜的下降拖尾（去衰），宛如潮水拍岸后缓缓退去。`,
    feature: `脉搏来急去缓，形似潮水拍岸。可与躁脉并见。`,
    mechanisms: [
      `阴虚不能制阳，形成亢进之势（来急），但因气不足而无法控制节律（去衰）。`
    ],
    syndrome: `阴虚阳亢；阳气不藏；气血两虚。洪而大力，多见于热伤津液患者，属热象；洪而弱力，多见于精血耗损的患者，属寒象。`,
    treatment: `① 阴虚阳亢：治以滋阴降火；② 阳气不藏：治以引火归元；③ 气血两虚：治以温润潜阳。`,
    diff: `可用上方“洪而大力 / 洪而弱力”切换观察：大力洪脉主热伤津液，波峰高耸冲指；弱力洪脉主精血耗损、属寒象，虽仍见宽大升急降缓之势，但按之力度中空偏弱。`
  },
  {
    id: 'dai',
    name: '代脉',
    pinyin: 'DAI MAI',
    nature: '可寒可热',
    natureLabel: '可寒可热',
    screenRate: '三跳一停 · 间歇有定数',
    shortRate: '三跳一停',
    amplitudeScore: 60,
    amplitudeText: '正常三跳后归零（1.34×）',
    forceScore: 58,
    forceText: '跳时稳、止时顿空',
    rhythmScore: 52,
    rhythmText: '有规律地跳跳停停',
    tensionLabel: '周期性停顿',
    tactileLabel: '止而复来',
    dim1Summary: `连续三次平稳搏动后，脉管在第四拍时突然静止不动，管腔保持微张静止的休止张力，等待整拍间歇结束后再如期复搏。`,
    dim2Summary: `呈现清晰的“三跳一停”节律周期：前三波形态稳健规律，第四拍位置完全落空形成固定间歇（止），随后精准复来（止而复来），间歇有定数。`,
    feature: `脉来一止，止而复来——有规律地“跳跳停停”。`,
    mechanisms: [
      `① 整体代脉，为心脏郁滞受损而致气机紊乱；`,
      `② 单个脉为代脉，为痰湿血瘀，正邪相争，往来反复。`
    ],
    syndrome: `痰湿瘀堵。若胶代、弦代并存，提示较重的病理产物瘀堵。`,
    treatment: `化痰祛湿逐瘀。`,
    diff: `重点辨别“整体代脉”与“单个脉为代脉”，以及“定数间歇（代脉）”与“全无规律（乱脉）”的本质区别。`
  },
  {
    id: 'luan',
    name: '乱脉',
    pinyin: 'LUAN MAI',
    nature: '可寒可热',
    natureLabel: '可寒可热',
    screenRate: '快慢轻重全无规律',
    shortRate: '散乱无律',
    amplitudeScore: 54,
    amplitudeText: '大小忽高忽低（0.9–1.5×）',
    forceScore: 44,
    forceText: '强弱悬殊无定准',
    rhythmScore: 12,
    rhythmText: '脉律·脉率·脉势同乱',
    tensionLabel: '散乱失序',
    tactileLabel: '参差不齐',
    dim1Summary: `脉管横向扩张与管壁张力失去统一节制：时而微弱颤动、几乎未见明显扩张，时而突兀粗胀冲击，间歇与张力杂乱无章。`,
    dim2Summary: `脉律（节律）、脉率（频率）、脉势（力度强度）三者同时不规律：波峰高低悬殊、间距时疏时密、升支或急或缓，指下毫无规律可循。`,
    feature: `脉搏的脉律（节律）、脉率（频率）、脉势（力度强度）同时不规律。`,
    mechanisms: [
      `先天之元气与后天之胃气大伤，无法正常维系五脏气机运行，以致气机紊乱。`
    ],
    syndrome: `胃气及元气亏虚。多见于心率异常、血压不稳的患者，严重血瘀的患者，或病危患者。`,
    treatment: `健脾补肾，补精益气。`,
    diff: `代脉尚有“三跳一停”之定数，而乱脉则是节律、频率、力度三者全乱，主先天元气与后天胃气大伤，临床多提示心律不齐或危重征象，务必结合临床排查。`
  },
  {
    id: 'se',
    name: '涩脉',
    pinyin: 'SE MAI',
    nature: '可寒可热',
    natureLabel: '可寒可热',
    screenRate: '6.5 跳/屏 · 锯齿顿挫',
    shortRate: '有律但卡顿',
    amplitudeScore: 46,
    amplitudeText: '偏细滞涩（1.20×）',
    forceScore: 48,
    forceText: '滞涩不畅、阻力感强',
    rhythmScore: 76,
    rhythmText: '大节律在，行进卡顿',
    tensionLabel: '涩滞阻力感',
    tactileLabel: '如刀刮竹',
    dim1Summary: `脉管偏细或略显滞涩，管壁在扩张与回缩过程中并非一气呵成，而是伴随明显的阶梯式微顿挫，管腔内可见血行阻滞不畅之象。`,
    dim2Summary: `整体节律基本存在（有节奏），但每一搏的升支与降支均被数个锯齿状小卡顿打断——指下如过减速带般一顿一顿，恰似“手划锯齿”或“刀刮竹”。`,
    feature: `指下有滞涩不畅感，如手划锯齿或如刀刮竹。`,
    mechanisms: [
      `① 脉道中有瘀滞，血流受阻；`,
      `② 血能载气，津血不足，导致气行不畅。`
    ],
    syndrome: `阴亏气滞。`,
    treatment: `补阴行气。`,
    diff: `切勿将涩脉与迟脉或乱脉混淆：涩脉大节律尚稳，核心特征在单次搏动内部的“锯齿卡顿感”（过减速带感），而非单纯跳得慢或节律乱。`
  }
];

const PULSE_MAP = {};
for (let i = 0; i < PULSES.length; i++) {
  PULSE_MAP[PULSES[i].id] = PULSES[i];
}

const LUAN_CYCLE_DURATION = 46.0; // seconds before wrap
const LUAN_BEATS = [];
(function buildLuanSequence() {
  let seed = 39091;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }
  let tCursor = 0.15;
  while (tCursor < LUAN_CYCLE_DURATION - 0.8) {
    const dt = 0.34 + rand() * 0.96; // wildly irregular intervals
    const amp = 0.24 + rand() * 0.74; // wildly irregular amplitudes
    const width = 0.045 + rand() * 0.075;
    const skewed = rand() > 0.5 ? 1.4 : 0.85;
    LUAN_BEATS.push({ t: tCursor, amp: amp, width: width, skewed: skewed });
    tCursor += dt;
  }
})();

// =========================================================================
// 3. Mathematical Waveform Engine (Accurate to PPT & Spec Table)
// =========================================================================
function gauss(x, mu, sigma) {
  const z = (x - mu) / sigma;
  return Math.exp(-z * z);
}

function clamp01(v) {
  return v < 0 ? 0 : (v > 1 ? 1 : v);
}

// Returns { val: 0..1, phase: 0..1, beatIdx: number, isStopped: boolean, tag: string }
function evaluatePulse(pulseId, timeSec, opts) {
  const t = Math.max(0, timeSec);
  const hongScale = (opts && opts.hongVariant === 'weak') ? 0.70 : 1.0;

  if (pulseId === 'he') {
    const P = SCREEN_WINDOW_SEC / 7.0; // 7 beats/screen
    const idx = Math.floor(t / P);
    const u = (t % P) / P;
    let v = 0.72 * gauss(u, 0.20, 0.078) + 0.24 * gauss(u, 0.42, 0.11);
    if (u < 0.04) v *= u / 0.04;
    if (u > 0.88) v *= (1 - u) / 0.12;
    return { val: clamp01(v), phase: u, beatIdx: idx, isStopped: false, tag: '从容匀齐' };
  }

  if (pulseId === 'chi') {
    const P = SCREEN_WINDOW_SEC / 4.0; // 4 beats/screen (1.5s)
    const idx = Math.floor(t / P);
    const u = (t % P) / P;
    let v = 0.58 * gauss(u, 0.16, 0.068) + 0.17 * gauss(u, 0.29, 0.085);
    if (u < 0.03) v *= u / 0.03;
    if (u > 0.60) v = 0;
    return { val: clamp01(v), phase: u, beatIdx: idx, isStopped: false, tag: u > 0.50 ? '长周期舒张' : '迟缓搏动' };
  }

  if (pulseId === 'jin') {

    const P = SCREEN_WINDOW_SEC / 7.0;
    const idx = Math.floor(t / P);
    const u = (t % P) / P;
    let v = 0;
    // Steep ascending limb (u: 0.05 -> 0.11)
    if (u >= 0.05 && u < 0.11) {
      const k = (u - 0.05) / 0.06;
      v = 0.94 * Math.pow(k, 0.55);
    } else if (u >= 0.11) {
      // High percussion peak + high tidal wave shoulder around u=0.22..0.28
      const mainPeak = 0.94 * gauss(u, 0.11, 0.048);
      const tidalShoulder = 0.70 * gauss(u, 0.23, 0.082);
      const rebound = 0.11 * gauss(u, 0.44, 0.032);
      v = Math.max(mainPeak, tidalShoulder) + rebound * 0.6;
      if (u > 0.56) v *= Math.max(0, 1 - (u - 0.56) / 0.14);
    }
    return { val: clamp01(v), phase: u, beatIdx: idx, isStopped: false, tag: (u >= 0.17 && u <= 0.31) ? '高潮波肩' : '陡峭弹指' };
  }

  if (pulseId === 'shuo') {
    const P = SCREEN_WINDOW_SEC / 11.0; // 11 beats/screen
    const idx = Math.floor(t / P);
    const u = (t % P) / P;
    let v = 0.78 * gauss(u, 0.22, 0.095) + 0.22 * gauss(u, 0.47, 0.115);
    if (u < 0.04) v *= u / 0.04;
    if (u > 0.88) v *= (1 - u) / 0.12;
    return { val: clamp01(v), phase: u, beatIdx: idx, isStopped: false, tag: '快而整齐' };
  }

  if (pulseId === 'zao') {

    const P = 0.80; // ~7.5 beats/screen
    const idx = Math.floor(t / P);
    const u = (t % P) / P;
    // Slight beat-to-beat restless jitter in spike center
    const jitter = 0.025 * Math.sin(idx * 2.7);
    const center = 0.17 + jitter;
    let v = 0.97 * gauss(u, center, 0.024);
    if (v < 0.015) v = 0;
    return { val: clamp01(v), phase: u, beatIdx: idx, isStopped: false, tag: v > 0.25 ? '骤起骤落' : '来去无踪' };
  }

  if (pulseId === 'hong') {

    const P = SCREEN_WINDOW_SEC / 7.0;
    const idx = Math.floor(t / P);
    const u = (t % P) / P;
    const peakU = 0.15;
    let v = 0;
    if (u < peakU) {
      v = 0.97 * gauss(u, peakU, 0.046);
    } else {
      const d = (u - peakU) / 0.28;
      v = 0.97 * Math.exp(-Math.pow(d, 1.55)) + 0.12 * gauss(u, 0.44, 0.12);
    }
    if (u < 0.03) v *= u / 0.03;
    if (u > 0.86) v *= Math.max(0, (1 - u) / 0.14);
    v *= hongScale;
    return { val: clamp01(v), phase: u, beatIdx: idx, isStopped: false, tag: u < 0.20 ? '来盛（升急）' : '去衰（降缓）' };
  }

  if (pulseId === 'dai') {

    const slotP = 0.68; // 4 slots = 2.72s macro cycle
    const slotIdx = Math.floor(t / slotP);
    const u = (t % slotP) / slotP;
    const inCycle = slotIdx % 4;
    if (inCycle === 3) {
      return { val: 0, phase: u, beatIdx: slotIdx, isStopped: true, tag: '止（定数间歇）' };
    }
    let v = 0.72 * gauss(u, 0.20, 0.078) + 0.22 * gauss(u, 0.42, 0.105);
    if (u < 0.04) v *= u / 0.04;
    if (u > 0.88) v *= (1 - u) / 0.12;
    return { val: clamp01(v), phase: u, beatIdx: slotIdx, isStopped: false, tag: '第 ' + (inCycle + 1) + ' 跳' };
  }

  if (pulseId === 'luan') {

    const tMod = t % LUAN_CYCLE_DURATION;
    const cycleNum = Math.floor(t / LUAN_CYCLE_DURATION);
    let sum = 0;
    let bestBeatIdx = 0;
    let bestDist = 999;
    let localPhase = 0;
    for (let i = 0; i < LUAN_BEATS.length; i++) {
      const b = LUAN_BEATS[i];
      const dt = tMod - b.t;
      if (Math.abs(dt) < bestDist) {
        bestDist = Math.abs(dt);
        bestBeatIdx = cycleNum * LUAN_BEATS.length + i;
        localPhase = clamp01((dt + 0.12) / 0.45);
      }
      if (dt > -0.25 && dt < 0.55) {
        const sig = dt < 0 ? b.width * 0.75 : b.width * b.skewed;
        sum += b.amp * Math.exp(-Math.pow(dt / sig, 2));
      }
    }
    return { val: clamp01(sum), phase: localPhase, beatIdx: bestBeatIdx, isStopped: false, tag: '快慢轻重无律' };
  }

  if (pulseId === 'se') {

    const P = SCREEN_WINDOW_SEC / 6.5;
    const idx = Math.floor(t / P);
    const u = (t % P) / P;
    let base = 0.68 * gauss(u, 0.24, 0.105) + 0.26 * gauss(u, 0.44, 0.12);
    if (u < 0.04) base *= u / 0.04;
    if (u > 0.84) base *= Math.max(0, (1 - u) / 0.16);
    // Serrated speed-bump notches along ascent and descent
    const notch1 = 0.17 * gauss(u, 0.135, 0.015);
    const notch2 = 0.19 * gauss(u, 0.215, 0.016);
    const notch3 = 0.16 * gauss(u, 0.320, 0.017);
    const notch4 = 0.13 * gauss(u, 0.435, 0.018);
    const notch5 = 0.09 * gauss(u, 0.545, 0.018);
    const v = Math.max(0, base - (notch1 + notch2 + notch3 + notch4 + notch5));
    return { val: clamp01(v), phase: u, beatIdx: idx, isStopped: false, tag: '锯齿顿挫' };
  }

  return { val: 0, phase: 0, beatIdx: 0, isStopped: false, tag: '' };
}

// =========================================================================
// 4. Application State & DOM Helpers
// =========================================================================
const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const state = {
  pulseA: 'he',
  pulseB: 'jin',
  natureFilter: 'all',
  compareMode: false,
  isPlaying: !prefersReducedMotion,
  speed: 1.0,
  showAnnotations: true,
  audioEnabled: false,
  hongVariant: 'strong',
  simTime: SCREEN_WINDOW_SEC, // start with visible waveform history already drawn
  lastRafMs: null,
  lastBeatIdxA: -1,
  rafId: null,
  audioCtx: null
};

const cs = getComputedStyle(document.querySelector('.page-grid'));
const THEME = {
  surfaceLow: cs.getPropertyValue('--surface-container-low').trim(),
  surface: cs.getPropertyValue('--surface-container').trim(),
  ink: cs.getPropertyValue('--on-surface').trim(),
  inkMuted: cs.getPropertyValue('--on-surface-variant').trim(),
  rule: cs.getPropertyValue('--outline-variant').trim(),
  moss: cs.getPropertyValue('--secondary').trim(),
  cinnabar: cs.getPropertyValue('--tertiary').trim(),
  ochre: cs.getPropertyValue('--ochre').trim(),
  grid: cs.getPropertyValue('--outline-variant').trim(),
  fontLabel: cs.getPropertyValue('--font-label').trim(),
  fontBody: cs.getPropertyValue('--font-body').trim()
};

// =========================================================================
// 5. Web Audio Tactile Pulse Synthesizer (Pure Web Audio API, off by default)
// =========================================================================
function triggerPulseTone(strength) {
  if (!state.audioEnabled) return;
  try {
    const ctx = state.audioCtx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const baseFreq = 95;
    osc.frequency.setValueAtTime(baseFreq + strength * 45, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.085);

    const vol = Math.min(0.22, 0.06 + strength * 0.14);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.10);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.11);
  } catch (err) {
    // Audio optional fallback
  }
}

// =========================================================================
// 6. Canvas Sizing & Drawing: Dimension 1 (Transverse Vessel) + Dimension 2 (Wave)
// =========================================================================
function prepareCanvas(canvas) {
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.round(rect.width * dpr);
  const targetH = Math.round(rect.height * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx: ctx, w: rect.width, h: rect.height };
}

function getVesselParams(pulseId, sample, tSec) {
  const v = sample.val;
  // Base caliber & expansion amplitude tailored per pulse physiology
  let baseR = 1.0;
  let expandScale = 0.36;
  let wallThickness = 3.2;
  let wallColor = THEME.ink;
  let lumenColor = THEME.cinnabar;
  let vibration = 0;
  let flowSpeed = 1.0;
  let isStagnant = false;

  if (pulseId === 'he') {
    baseR = 1.0; expandScale = 0.36; wallThickness = 3.0;
  } else if (pulseId === 'chi') {
    baseR = 0.96; expandScale = 0.30; wallThickness = 3.2; flowSpeed = 0.55;
  } else if (pulseId === 'jin') {
    baseR = 0.86; expandScale = 0.44; wallThickness = 4.2; wallColor = THEME.ink;
    // Bowstring micro-vibration when taut at peak
    vibration = v > 0.35 ? Math.sin(tSec * 92) * 1.6 * v : 0;
    flowSpeed = 1.15;
  } else if (pulseId === 'shuo') {
    baseR = 1.02; expandScale = 0.40; wallThickness = 3.2; flowSpeed = 1.65;
  } else if (pulseId === 'zao') {
    baseR = 0.84; expandScale = 0.56; wallThickness = 2.6; flowSpeed = 1.45;
  } else if (pulseId === 'hong') {
    const isWeak = state.hongVariant === 'weak';
    baseR = isWeak ? 1.06 : 1.14;
    expandScale = isWeak ? 0.42 : 0.56;
    wallThickness = isWeak ? 2.4 : 3.6;
    flowSpeed = 1.25;
  } else if (pulseId === 'dai') {
    baseR = 0.96; expandScale = 0.36; wallThickness = 3.2;
    flowSpeed = sample.isStopped ? 0.08 : 0.95;
  } else if (pulseId === 'luan') {
    baseR = 0.94; expandScale = 0.48; wallThickness = 3.0;
    vibration = Math.sin(tSec * 41) * 0.8 * v;
    flowSpeed = 0.6 + v * 1.1;
  } else if (pulseId === 'se') {
    baseR = 0.84; expandScale = 0.28; wallThickness = 3.8;
    isStagnant = true;
    flowSpeed = 0.35 + v * 0.4;
  }

  const caliberRatio = baseR + v * expandScale;
  return {
    caliberRatio: caliberRatio,
    baseR: baseR,
    wallThickness: wallThickness,
    wallColor: wallColor,
    lumenColor: lumenColor,
    vibration: vibration,
    flowSpeed: flowSpeed,
    isStagnant: isStagnant,
    v: v,
    isStopped: sample.isStopped
  };
}

function drawVesselCanvas(canvas, pulseId, tSec, accentColor) {
  const prep = prepareCanvas(canvas);
  if (!prep) return null;
  const { ctx, w, h } = prep;
  const sample = evaluatePulse(pulseId, tSec, { hongVariant: state.hongVariant });
  const vp = getVesselParams(pulseId, sample, tSec);

  ctx.clearRect(0, 0, w, h);

  // Subtle paper background wash & center divider
  const splitX = Math.round(w * 0.42);
  ctx.strokeStyle = THEME.rule;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(splitX, 14);
  ctx.lineTo(splitX, h - 14);
  ctx.stroke();

  // ---- LEFT PANEL: Transverse Cross-Section + Palpating Fingertip ----
  const cx = Math.round(splitX * 0.5);
  const cy = Math.round(h * 0.57);
  const unitR = Math.min(splitX * 0.20, h * 0.17);
  const r = unitR * vp.caliberRatio;
  const vibY = vp.vibration;

  // Title label left
  ctx.fillStyle = THEME.inkMuted;
  ctx.font = '500 11px ' + THEME.fontLabel;
  ctx.textAlign = 'left';
  const crossLabel = '横截面 · 管径与壁张力';
  ctx.fillText(ctx.measureText(crossLabel).width < splitX - 20 ? crossLabel : '脉管横截面', 10, 20);

  // Baseline reference ring (dashed)
  ctx.save();
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = THEME.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, unitR * vp.baseR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Skin / Fascia contour line above vessel
  const skinY = cy - r - 12 + vibY * 0.5;
  ctx.strokeStyle = THEME.moss;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - unitR * 1.9, cy - unitR * 1.35);
  ctx.bezierCurveTo(
    cx - unitR * 0.9, cy - unitR * 1.35,
    cx - unitR * 0.65, skinY,
    cx, skinY
  );
  ctx.bezierCurveTo(
    cx + unitR * 0.65, skinY,
    cx + unitR * 0.9, cy - unitR * 1.35,
    cx + unitR * 1.9, cy - unitR * 1.35
  );
  ctx.stroke();

  // Fingertip pressing pad above skin
  const fingerBottomY = skinY - 2;
  ctx.fillStyle = THEME.surfaceLow;
  ctx.strokeStyle = THEME.ink;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 28, 28);
  ctx.lineTo(cx - 28, fingerBottomY - 12);
  ctx.quadraticCurveTo(cx, fingerBottomY + 4, cx + 28, fingerBottomY - 12);
  ctx.lineTo(cx + 28, 28);
  ctx.stroke();
  ctx.fill();

  ctx.fillStyle = THEME.inkMuted;
  ctx.font = '500 10px ' + THEME.fontLabel;
  ctx.textAlign = 'center';
  ctx.fillText('切诊指腹', cx, Math.max(44, fingerBottomY - 16));

  if (pulseId === 'jin' && vp.v > 0.25) {
    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.22 + vp.v * 0.35;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx, cy + vibY, r + 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  // Artery Lumen Fill
  ctx.fillStyle = accentColor;
  ctx.globalAlpha = vp.isStopped ? 0.10 : (0.16 + vp.v * 0.32);
  ctx.beginPath();
  ctx.arc(cx, cy + vibY, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Artery Wall Ring
  ctx.strokeStyle = vp.wallColor;
  ctx.lineWidth = vp.wallThickness;
  ctx.beginPath();
  ctx.arc(cx, cy + vibY, r, 0, Math.PI * 2);
  ctx.stroke();

  // Inner intima hairline
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy + vibY, Math.max(4, r - vp.wallThickness * 0.9), 0, Math.PI * 2);
  ctx.stroke();

  if (vp.isStagnant) {
    ctx.fillStyle = THEME.ochre;
    for (let k = 0; k < 5; k++) {
      const ang = (k / 5) * Math.PI * 2 + tSec * 0.8;
      const dist = r * (0.45 + 0.25 * Math.sin(k * 2.1));
      ctx.beginPath();
      ctx.arc(cx + Math.cos(ang) * dist, cy + vibY + Math.sin(ang) * dist, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Horizontal Caliber Caliper Arrow across vessel
  const arrowY = cy + r + 16;
  ctx.strokeStyle = THEME.inkMuted;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - r, arrowY);
  ctx.lineTo(cx + r, arrowY);
  ctx.moveTo(cx - r, arrowY - 4);
  ctx.lineTo(cx - r, arrowY + 4);
  ctx.moveTo(cx + r, arrowY - 4);
  ctx.lineTo(cx + r, arrowY + 4);
  ctx.stroke();

  ctx.fillStyle = THEME.ink;
  ctx.font = '500 11px ' + THEME.fontLabel;
  ctx.textAlign = 'center';
  const ratioLabel = vp.isStopped ? '间歇止 (' + vp.caliberRatio.toFixed(2) + '×)' : ('管径 ' + vp.caliberRatio.toFixed(2) + '×');
  ctx.fillText(ratioLabel, cx, Math.min(h - 8, arrowY + 14));

  // ---- RIGHT PANEL: Longitudinal Arterial Segment & Pulse Wave Propagation ----
  const rx0 = splitX + 20;
  const rx1 = w - 18;
  const rSpan = rx1 - rx0;
  const tubeMidY = Math.round(h * 0.57);
  const halfBaseTube = Math.min(22, h * 0.11);

  ctx.fillStyle = THEME.inkMuted;
  ctx.font = '500 11px ' + THEME.fontLabel;
  ctx.textAlign = 'left';
  const vesselLabel = '纵段脉管横向搏动与血流（寸 · 关 · 尺 切诊段）';
  ctx.fillText(ctx.measureText(vesselLabel).width < rSpan ? vesselLabel : '纵段搏动与血流', rx0, 20);

  // Draw three palpation finger contact markers along the top
  const fingerLabels = ['寸', '关', '尺'];
  for (let f = 0; f < 3; f++) {
    const fx = rx0 + rSpan * (0.24 + f * 0.26);
    const localDelay = (fx - rx0) / rSpan * 0.14;
    const fSample = evaluatePulse(pulseId, Math.max(0, tSec - localDelay), { hongVariant: state.hongVariant });
    const fVp = getVesselParams(pulseId, fSample, tSec - localDelay);
    const topWallY = tubeMidY - halfBaseTube * fVp.caliberRatio + fVp.vibration * 0.6;

    // Tactile contact block riding on upper arterial wall
    ctx.fillStyle = THEME.surface;
    ctx.strokeStyle = THEME.moss;
    ctx.lineWidth = 1.2;
    ctx.fillRect(fx - 16, topWallY - 22, 32, 16);
    ctx.strokeRect(fx - 16, topWallY - 22, 32, 16);

    ctx.fillStyle = THEME.ink;
    ctx.font = '500 11px ' + THEME.fontBody;
    ctx.textAlign = 'center';
    ctx.fillText(fingerLabels[f], fx, topWallY - 10);
  }

  // Longitudinal Tube upper & lower walls sampled across N segments
  const segs = 48;
  const upperPts = [];
  const lowerPts = [];
  for (let i = 0; i <= segs; i++) {
    const frac = i / segs;
    const px = rx0 + frac * rSpan;
    const delay = frac * 0.14;
    const s = evaluatePulse(pulseId, Math.max(0, tSec - delay), { hongVariant: state.hongVariant });
    const p = getVesselParams(pulseId, s, tSec - delay);
    const halfH = halfBaseTube * p.caliberRatio;
    upperPts.push({ x: px, y: tubeMidY - halfH + p.vibration * 0.5 });
    lowerPts.push({ x: px, y: tubeMidY + halfH + p.vibration * 0.5 });
  }

  // Lumen fill
  ctx.fillStyle = accentColor;
  ctx.globalAlpha = vp.isStopped ? 0.08 : (0.14 + vp.v * 0.22);
  ctx.beginPath();
  ctx.moveTo(upperPts[0].x, upperPts[0].y);
  for (let i = 1; i < upperPts.length; i++) ctx.lineTo(upperPts[i].x, upperPts[i].y);
  for (let i = lowerPts.length - 1; i >= 0; i--) ctx.lineTo(lowerPts[i].x, lowerPts[i].y);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  const particleCount = 12;
  ctx.fillStyle = vp.isStagnant ? THEME.ochre : accentColor;
  for (let i = 0; i < particleCount; i++) {
    let flowProgress;
    if (pulseId === 'se') {
      // Jerky speed-bump progress
      const raw = (tSec * 0.35 + i / particleCount) % 1;
      flowProgress = raw - 0.025 * Math.sin(raw * Math.PI * 12);
    } else if (pulseId === 'dai' && vp.isStopped) {
      flowProgress = (Math.floor(tSec / 0.68) * 0.18 + i / particleCount) % 1;
    } else {
      flowProgress = (tSec * 0.42 * vp.flowSpeed + i / particleCount) % 1;
    }
    const px = rx0 + ((flowProgress + 1) % 1) * rSpan;
    const yOffset = ((i % 3) - 1) * (halfBaseTube * 0.42);
    ctx.globalAlpha = vp.isStopped ? 0.35 : 0.72;
    ctx.beginPath();
    ctx.arc(px, tubeMidY + yOffset, vp.isStagnant ? 2.6 : 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Upper and lower vessel wall strokes
  ctx.strokeStyle = vp.wallColor;
  ctx.lineWidth = Math.max(2, vp.wallThickness * 0.8);
  ctx.beginPath();
  ctx.moveTo(upperPts[0].x, upperPts[0].y);
  for (let i = 1; i < upperPts.length; i++) ctx.lineTo(upperPts[i].x, upperPts[i].y);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(lowerPts[0].x, lowerPts[0].y);
  for (let i = 1; i < lowerPts.length; i++) ctx.lineTo(lowerPts[i].x, lowerPts[i].y);
  ctx.stroke();

  // Baseline ghost rails for comparison
  ctx.save();
  ctx.setLineDash([3, 4]);
  ctx.strokeStyle = THEME.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(rx0, tubeMidY - halfBaseTube);
  ctx.lineTo(rx1, tubeMidY - halfBaseTube);
  ctx.moveTo(rx0, tubeMidY + halfBaseTube);
  ctx.lineTo(rx1, tubeMidY + halfBaseTube);
  ctx.stroke();
  ctx.restore();

  return { sample: sample, vp: vp };
}

function drawWaveCanvas(canvas, pulseId, tSec, accentColor) {
  const prep = prepareCanvas(canvas);
  if (!prep) return;
  const { ctx, w, h } = prep;
  ctx.clearRect(0, 0, w, h);

  const padL = 44;
  const padR = 54; // reserve right side for live finger lift meter
  const padT = 28;
  const padB = 30;
  const plotW = Math.max(80, w - padL - padR);
  const plotH = Math.max(80, h - padT - padB);
  const baseY = padT + plotH;

  // Horizontal reference gridlines
  ctx.strokeStyle = THEME.rule;
  ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const gy = padT + (plotH * g) / 4;
    ctx.beginPath();
    ctx.moveTo(padL, gy);
    ctx.lineTo(padL + plotW, gy);
    ctx.stroke();
  }

  // Vertical 1-second time gridlines across 6s window
  ctx.fillStyle = THEME.inkMuted;
  ctx.font = '500 10px ' + THEME.fontLabel;
  ctx.textAlign = 'center';
  for (let s = 0; s <= 6; s++) {
    const gx = padL + (plotW * s) / 6;
    ctx.strokeStyle = THEME.rule;
    ctx.beginPath();
    ctx.moveTo(gx, padT);
    ctx.lineTo(gx, baseY);
    ctx.stroke();
    ctx.fillText((s - SCREEN_WINDOW_SEC) + 's', gx, h - 10);
  }

  // Y-axis title
  ctx.textAlign = 'right';
  ctx.fillText('100%', padL - 6, padT + 6);
  ctx.fillText('基线', padL - 6, baseY);

  // Sample waveform across [tSec - SCREEN_WINDOW_SEC, tSec]
  const steps = Math.max(240, Math.round(plotW));
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const sampleT = tSec - (1 - frac) * SCREEN_WINDOW_SEC;
    if (sampleT < 0) {
      pts.push({ x: padL + frac * plotW, y: baseY, val: 0, sampleT: sampleT, isStopped: false, phase: 0 });
    } else {
      const s = evaluatePulse(pulseId, sampleT, { hongVariant: state.hongVariant });
      const py = baseY - s.val * (plotH * 0.88);
      pts.push({ x: padL + frac * plotW, y: py, val: s.val, sampleT: sampleT, isStopped: s.isStopped, phase: s.phase });
    }
  }

  if (pulseId === 'dai' && state.showAnnotations) {
    ctx.fillStyle = THEME.surfaceLow;
    let inStop = false;
    let stopStartX = 0;
    for (let i = 0; i < pts.length; i++) {
      if (pts[i].isStopped && !inStop) {
        inStop = true;
        stopStartX = pts[i].x;
      } else if ((!pts[i].isStopped || i === pts.length - 1) && inStop) {
        inStop = false;
        const stopEndX = pts[i].x;
        const bw = stopEndX - stopStartX;
        if (bw > 18) {
          ctx.fillRect(stopStartX, padT, bw, plotH);
          ctx.fillStyle = THEME.ochre;
          ctx.font = '500 11px ' + THEME.fontLabel;
          ctx.textAlign = 'center';
          ctx.fillText('止 · 间歇', (stopStartX + stopEndX) * 0.5, padT + 18);
          ctx.fillStyle = THEME.surfaceLow;
        }
      }
    }
  }

  // Area subtle wash beneath waveform
  ctx.fillStyle = accentColor;
  ctx.globalAlpha = 0.08;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, baseY);
  for (let i = 0; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.lineTo(pts[pts.length - 1].x, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // Main waveform trace
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();

  // Leading pen dot (now)
  const head = pts[pts.length - 1];
  ctx.fillStyle = accentColor;
  ctx.beginPath();
  ctx.arc(head.x, head.y, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Waveform Feature Annotations on latest clear peak
  if (state.showAnnotations) {
    // Reserve space for the annotation before the live meter.
    let peakIdx = -1;
    let peakVal = 0.22;
    for (let i = pts.length - 12; i >= 12; i--) {
      if (pts[i].x > padL + plotW - 64 || pts[i].x < padL + 16) continue;
      if (pts[i].val > peakVal && pts[i].val >= pts[i - 1].val && pts[i].val >= pts[i + 1].val) {
        peakVal = pts[i].val;
        peakIdx = i;
        break;
      }
    }
    if (peakIdx > 0) {
      const pk = pts[peakIdx];
      ctx.fillStyle = THEME.ink;
      ctx.font = '500 11px ' + THEME.fontLabel;
      ctx.textAlign = 'center';
      if (pulseId === 'jin') {
        ctx.fillText('高主波', pk.x, Math.max(16, pk.y - 8));
        // Point to tidal wave shoulder slightly to the right
        const shIdx = Math.min(pts.length - 4, peakIdx + Math.round(steps * 0.018));
        const sh = pts[shIdx];
        ctx.fillStyle = THEME.moss;
        ctx.fillText('高潮波肩', sh.x + 26, Math.max(16, sh.y - 6));
      } else if (pulseId === 'hong') {
        ctx.fillText('来盛（升急）', pk.x - 10, Math.max(16, pk.y - 8));
        const tailIdx = Math.min(pts.length - 4, peakIdx + Math.round(steps * 0.048));
        const tl = pts[tailIdx];
        ctx.fillStyle = THEME.moss;
        ctx.fillText('去衰（降缓）', tl.x + 18, Math.max(16, tl.y - 8));
      } else if (pulseId === 'zao') {
        ctx.fillText('骤起骤落', pk.x, Math.max(16, pk.y - 8));
      } else if (pulseId === 'se') {
        ctx.fillText('锯齿顿挫（过减速带）', pk.x, Math.max(16, pk.y - 10));
      } else if (pulseId === 'he') {
        ctx.fillText('从容主波', pk.x, Math.max(16, pk.y - 8));
      } else if (pulseId === 'chi') {
        ctx.fillText('4跳/屏 · 长间歇', pk.x, Math.max(16, pk.y - 8));
      } else if (pulseId === 'shuo') {
        ctx.fillText('11跳/屏 · 齐快', pk.x, Math.max(16, pk.y - 8));
      } else if (pulseId === 'luan') {
        ctx.fillText('幅度/节律散乱', pk.x, Math.max(16, pk.y - 8));
      }
    }
  }

  const meterX = w - padR + 16;
  const meterW = 20;
  ctx.fillStyle = THEME.surfaceLow;
  ctx.strokeStyle = THEME.rule;
  ctx.lineWidth = 1;
  ctx.fillRect(meterX, padT, meterW, plotH);
  ctx.strokeRect(meterX, padT, meterW, plotH);

  const fillH = head.val * (plotH * 0.88);
  ctx.fillStyle = accentColor;
  ctx.fillRect(meterX + 2, baseY - fillH, meterW - 4, fillH);

  // Fingertip cap riding on top of meter
  ctx.fillStyle = THEME.ink;
  ctx.fillRect(meterX - 2, baseY - fillH - 4, meterW + 4, 4);

  ctx.fillStyle = THEME.inkMuted;
  ctx.font = '500 10px ' + THEME.fontLabel;
  ctx.textAlign = 'center';
  ctx.fillText('指感', meterX + meterW / 2, h - 10);
}

// =========================================================================
// 7. Single Animation Loop Owner
// =========================================================================
function renderFrame() {
  const pulseA = PULSE_MAP[state.pulseA];
  const vesselCanvasA = document.getElementById('canvas-vessel-a');
  const waveCanvasA = document.getElementById('canvas-wave-a');

  const resA = drawVesselCanvas(vesselCanvasA, state.pulseA, state.simTime, THEME.cinnabar);
  drawWaveCanvas(waveCanvasA, state.pulseA, state.simTime, THEME.cinnabar);

  if (resA) {
    const elCal = document.getElementById('a-tel-caliber');
    const elTen = document.getElementById('a-tel-tension');
    const elRhy = document.getElementById('a-tel-rhythm');
    const elFeel = document.getElementById('a-tel-feel');
    if (elCal) elCal.textContent = resA.vp.caliberRatio.toFixed(2) + '×';
    if (elTen) elTen.textContent = pulseA.tensionLabel;
    if (elRhy) elRhy.textContent = pulseA.shortRate;
    if (elFeel) elFeel.textContent = resA.sample.tag || pulseA.tactileLabel;

    if (state.isPlaying && resA.sample.beatIdx !== state.lastBeatIdxA) {
      state.lastBeatIdxA = resA.sample.beatIdx;
      if (!resA.sample.isStopped) {
        triggerPulseTone(pulseA.forceScore / 100);
      }
    }
  }

  if (state.compareMode) {
    const pulseB = PULSE_MAP[state.pulseB];
    const vesselCanvasB = document.getElementById('canvas-vessel-b');
    const waveCanvasB = document.getElementById('canvas-wave-b');
    const resB = drawVesselCanvas(vesselCanvasB, state.pulseB, state.simTime, THEME.moss);
    drawWaveCanvas(waveCanvasB, state.pulseB, state.simTime, THEME.moss);
    if (resB) {
      const elCalB = document.getElementById('b-tel-caliber');
      const elTenB = document.getElementById('b-tel-tension');
      const elRhyB = document.getElementById('b-tel-rhythm');
      const elFeelB = document.getElementById('b-tel-feel');
      if (elCalB) elCalB.textContent = resB.vp.caliberRatio.toFixed(2) + '×';
      if (elTenB) elTenB.textContent = pulseB.tensionLabel;
      if (elRhyB) elRhyB.textContent = pulseB.shortRate;
      if (elFeelB) elFeelB.textContent = resB.sample.tag || pulseB.tactileLabel;
    }
  }

  // Update scrubber & time readout
  const scrub = document.getElementById('time-scrubber');
  const scrubReadout = document.getElementById('scrub-time-readout');
  if (scrub) {
    const ms = Math.round(state.simTime * 1000);
    scrub.max = Math.max(Number(scrub.max), ms);
    scrub.value = ms;
  }
  if (scrubReadout) {
    scrubReadout.textContent = 't = ' + state.simTime.toFixed(2) + ' s';
  }
}

function animationTick(nowMs) {
  if (state.lastRafMs === null) state.lastRafMs = nowMs;
  const rawDt = Math.min(0.06, (nowMs - state.lastRafMs) / 1000);
  state.lastRafMs = nowMs;

  if (state.isPlaying) {
    state.simTime += rawDt * state.speed;
    renderFrame();
  }
  state.rafId = requestAnimationFrame(animationTick);
}

// =========================================================================
// 8. UI Rendering & Synchronization
// =========================================================================
function renderPulseSelectorGrid() {
  const grid = document.getElementById('pulse-grid');
  if (!grid) return;
  let html = '';
  for (let i = 0; i < PULSES.length; i++) {
    const p = PULSES[i];
    const matches = state.natureFilter === 'all' || p.nature === state.natureFilter;
    const isSelA = p.id === state.pulseA;
    const isSelB = state.compareMode && p.id === state.pulseB;
    const cls = [
      'pulse-tab',
      isSelA ? 'is-selected' : '',
      isSelB ? 'is-compare-b' : '',
      !matches ? 'is-dimmed' : ''
    ].filter(Boolean).join(' ');
    html += `<button type="button" class="${cls}" data-pulse="${p.id}" aria-pressed="${isSelA ? 'true' : 'false'}">
      <div class="pulse-tab-top">
        <span class="pulse-tab-name">${p.name}</span>
        <span class="pulse-tab-nature" data-nature="${p.nature}">${p.nature}</span>
      </div>
      <span class="pulse-tab-meta">${p.shortRate}</span>
    </button>`;
  }
  grid.innerHTML = html;
}

function renderCompareSelects() {
  const selA = document.getElementById('select-pulse-a');
  const selB = document.getElementById('select-pulse-b');
  if (!selA || !selB) return;
  let optsA = '';
  let optsB = '';
  for (let i = 0; i < PULSES.length; i++) {
    const p = PULSES[i];
    optsA += `<option value="${p.id}"${p.id === state.pulseA ? ' selected' : ''}>${p.name}（${p.shortRate}）</option>`;
    optsB += `<option value="${p.id}"${p.id === state.pulseB ? ' selected' : ''}>${p.name}（${p.shortRate}）</option>`;
  }
  selA.innerHTML = optsA;
  selB.innerHTML = optsB;
}

function renderMatrixTable() {
  const tbody = document.getElementById('matrix-tbody');
  if (!tbody) return;
  let html = '';
  for (let i = 0; i < PULSES.length; i++) {
    const p = PULSES[i];
    const isActive = p.id === state.pulseA;
    html += `<tr class="${isActive ? 'is-active-row' : ''}" data-pulse="${p.id}">
      <td class="table-pulse-name"><button type="button">${p.name}</button></td>
      <td><span class="pulse-tab-nature" data-nature="${p.nature}">${p.nature}</span></td>
      <td class="table-mono">${p.screenRate}</td>
      <td>${p.tensionLabel} · ${p.dim1Summary.slice(0, 26)}…</td>
      <td>${p.tactileLabel} · ${p.dim2Summary.slice(0, 28)}…</td>
      <td>${p.syndrome}</td>
    </tr>`;
  }
  tbody.innerHTML = html;
}

function updateActiveDetails() {
  const p = PULSE_MAP[state.pulseA];
  if (!p) return;

  const setText = function(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText('a-title', p.name);
  setText('a-pinyin', p.pinyin + ' · 主察脉象');
  setText('a-nature-tag', p.natureLabel);
  setText('a-rate-tag', p.screenRate);

  const hongWrap = document.getElementById('hong-variant-wrap');
  if (hongWrap) {
    hongWrap.classList.toggle('is-visible', p.id === 'hong');
  }

  // Triad bars
  setText('triad-amp-text', p.amplitudeText);
  setText('triad-force-text', p.forceText);
  setText('triad-rhythm-text', p.rhythmText);
  const ampBar = document.getElementById('triad-amp-bar');
  const forceBar = document.getElementById('triad-force-bar');
  const rhythmBar = document.getElementById('triad-rhythm-bar');
  if (ampBar) ampBar.style.width = p.amplitudeScore + '%';
  if (forceBar) forceBar.style.width = p.forceScore + '%';
  if (rhythmBar) rhythmBar.style.width = p.rhythmScore + '%';

  // Two-dimension breakdown + monograph
  setText('detail-dim1', p.dim1Summary);
  setText('detail-dim2', p.dim2Summary);
  setText('detail-mono-title', p.name + ' · 临床脉案精要');
  setText('detail-mono-sub', p.natureLabel + ' · ' + p.screenRate);
  setText('detail-feature', p.feature);
  setText('detail-syndrome', p.syndrome);
  setText('detail-treatment', p.treatment);
  setText('detail-diff', p.diff);

  const mechEl = document.getElementById('detail-mechanism');
  if (mechEl) {
    if (p.mechanisms.length === 1) {
      mechEl.innerHTML = `<p class="mono-text">${p.mechanisms[0]}</p>`;
    } else {
      let liHtml = '<ul class="mono-list">';
      for (let i = 0; i < p.mechanisms.length; i++) {
        liHtml += `<li>${p.mechanisms[i]}</li>`;
      }
      liHtml += '</ul>';
      mechEl.innerHTML = liHtml;
    }
  }

  // Update B header if comparing
  const pB = PULSE_MAP[state.pulseB];
  if (pB) {
    setText('b-title', pB.name);
    setText('b-pinyin', pB.pinyin + ' · 参照脉象');
    setText('b-nature-tag', pB.natureLabel);
    setText('b-rate-tag', pB.screenRate);
  }
}

// =========================================================================
// 9. Playback and selection controls
// =========================================================================
function selectPulse(id) {
  if (!PULSE_MAP[id]) return;
  if (state.natureFilter !== 'all' && PULSE_MAP[id].nature !== state.natureFilter) {
    setNatureFilter('all');
  }
  const previous = state.pulseA;
  state.pulseA = id;
  // Smart default reference when in compare mode
  if (id === state.pulseB) {
    state.pulseB = previous;
  }
  renderPulseSelectorGrid();
  renderCompareSelects();
  renderMatrixTable();
  updateActiveDetails();
  renderFrame();
}

function selectPulseFromTable(id) {
  selectPulse(id);
  const stage = document.getElementById('stages-container');
  if (stage) {
    stage.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
  }
}

function setNatureFilter(filter) {
  state.natureFilter = filter;
  const btns = document.querySelectorAll('[data-filter]');
  for (let i = 0; i < btns.length; i++) {
    btns[i].classList.toggle('is-active', btns[i].dataset.filter === filter);
  }
  // If current pulse doesn't match filter, jump to first matching pulse
  if (filter !== 'all' && PULSE_MAP[state.pulseA].nature !== filter) {
    for (let i = 0; i < PULSES.length; i++) {
      if (PULSES[i].nature === filter) {
        selectPulse(PULSES[i].id);
        return;
      }
    }
  }
  renderPulseSelectorGrid();
  renderCompareSelects();
  renderMatrixTable();
  updateActiveDetails();
  renderFrame();
}

function togglePlay() {
  state.isPlaying = !state.isPlaying;
  const btn = document.getElementById('btn-play-toggle');
  if (btn) {
    btn.textContent = state.isPlaying ? '暂停动态' : '继续播放';
    btn.setAttribute('aria-pressed', state.isPlaying ? 'true' : 'false');
    btn.classList.toggle('is-active', state.isPlaying);
  }
}

function setSpeed(spd) {
  state.speed = spd;
  const ids = [
    { id: 'btn-speed-05', val: 0.5 },
    { id: 'btn-speed-10', val: 1.0 },
    { id: 'btn-speed-15', val: 1.5 }
  ];
  for (let i = 0; i < ids.length; i++) {
    const el = document.getElementById(ids[i].id);
    if (el) el.classList.toggle('is-active', Math.abs(spd - ids[i].val) < 0.01);
  }
}

function toggleAnnotations() {
  state.showAnnotations = !state.showAnnotations;
  const btn = document.getElementById('btn-annotations');
  if (btn) {
    btn.textContent = state.showAnnotations ? '标注：开' : '标注：关';
    btn.setAttribute('aria-pressed', state.showAnnotations ? 'true' : 'false');
    btn.classList.toggle('is-active', state.showAnnotations);
  }
  renderFrame();
}

async function toggleAudio() {
  const btn = document.getElementById('btn-audio');
  if (!state.audioEnabled) {
    try {
      state.audioCtx ??= new AudioContext();
      await state.audioCtx.resume();
    } catch (err) {
      console.error(err);
      btn.textContent = '脉音不可用，请换浏览器重试';
      return;
    }
  }
  state.audioEnabled = !state.audioEnabled;
  if (btn) {
    btn.textContent = state.audioEnabled ? '脉音：开' : '脉音：关';
    btn.setAttribute('aria-pressed', state.audioEnabled ? 'true' : 'false');
    btn.classList.toggle('is-active', state.audioEnabled);
  }
}

function toggleCompare() {
  state.compareMode = !state.compareMode;
  const btn = document.getElementById('btn-compare');
  const bar = document.getElementById('compare-bar');
  const container = document.getElementById('stages-container');
  const stageB = document.getElementById('stage-b');

  if (btn) {
    btn.setAttribute('aria-pressed', state.compareMode ? 'true' : 'false');
    btn.classList.toggle('is-active', state.compareMode);
  }
  if (bar) bar.classList.toggle('is-visible', state.compareMode);
  if (container) container.classList.toggle('is-comparing', state.compareMode);
  if (stageB) stageB.style.display = state.compareMode ? 'grid' : 'none';

  renderPulseSelectorGrid();
  updateActiveDetails();
  renderFrame();
}

function onSelectCompareB(val) {
  if (PULSE_MAP[val]) {
    if (val === state.pulseA) {
      selectPulse(state.pulseB);
      return;
    }
    state.pulseB = val;
    renderPulseSelectorGrid();
    updateActiveDetails();
    renderFrame();
  }
}

function setHongVariant(variant) {
  state.hongVariant = variant;
  const bStrong = document.getElementById('btn-hong-strong');
  const bWeak = document.getElementById('btn-hong-weak');
  if (bStrong) bStrong.classList.toggle('is-active', variant === 'strong');
  if (bWeak) bWeak.classList.toggle('is-active', variant === 'weak');
  renderFrame();
}

function onScrubTime(msVal) {
  if (state.isPlaying) {
    togglePlay();
  }
  state.simTime = Number(msVal) / 1000;
  renderFrame();
}

// =========================================================================
// 10. Initialization
// =========================================================================
function initApp() {
  if (prefersReducedMotion) {
    const playBtn = document.getElementById('btn-play-toggle');
    if (playBtn) {
      playBtn.textContent = '继续播放';
      playBtn.setAttribute('aria-pressed', 'false');
      playBtn.classList.remove('is-active');
    }
  }
  renderPulseSelectorGrid();
  renderCompareSelects();
  renderMatrixTable();
  updateActiveDetails();
  renderFrame();

  if (state.rafId !== null) cancelAnimationFrame(state.rafId);
  state.rafId = requestAnimationFrame(animationTick);

  window.addEventListener('resize', function() {
    renderFrame();
  });
}

function bindControls() {
  const byId = (id) => document.getElementById(id);
  for (const button of document.querySelectorAll('[data-filter]')) {
    button.addEventListener('click', () => setNatureFilter(button.dataset.filter));
  }
  byId('btn-play-toggle').addEventListener('click', togglePlay);
  byId('btn-speed-05').addEventListener('click', () => setSpeed(0.5));
  byId('btn-speed-10').addEventListener('click', () => setSpeed(1));
  byId('btn-speed-15').addEventListener('click', () => setSpeed(1.5));
  byId('btn-audio').addEventListener('click', toggleAudio);
  byId('btn-annotations').addEventListener('click', toggleAnnotations);
  byId('btn-compare').addEventListener('click', toggleCompare);
  byId('btn-hong-strong').addEventListener('click', () => setHongVariant('strong'));
  byId('btn-hong-weak').addEventListener('click', () => setHongVariant('weak'));
  byId('select-pulse-a').addEventListener('change', e => selectPulse(e.target.value));
  byId('select-pulse-b').addEventListener('change', e => onSelectCompareB(e.target.value));
  byId('time-scrubber').addEventListener('input', e => onScrubTime(e.target.value));
  byId('pulse-grid').addEventListener('click', event => {
    const button = event.target.closest('[data-pulse]');
    if (button) selectPulse(button.dataset.pulse);
  });
  byId('matrix-tbody').addEventListener('click', event => {
    const row = event.target.closest('[data-pulse]');
    if (row) selectPulseFromTable(row.dataset.pulse);
  });
}

bindControls();
initApp();
