// 五个评估维度是整个平台的基础配置，问卷、雷达图、历史趋势都会复用这里的顺序。
export const dimensions = [
  { key: 'sleep', name: '睡眠', description: '作息规律、睡眠时长与睡前习惯' },
  { key: 'diet', name: '饮食', description: '早餐、膳食结构与高糖高油摄入' },
  { key: 'exercise', name: '运动', description: '运动频率、久坐情况与日常活动量' },
  { key: 'stress', name: '心理压力', description: '压力感受、情绪调节与放松方式' },
  { key: 'weight', name: '体重管理', description: '体重认知、BMI 状态与管理习惯' },
]

export const dimensionNames = Object.fromEntries(dimensions.map((item) => [item.key, item.name]))

// 每个维度对应一个参考依据，用于在问卷页和科普页展示“为什么这样评估”。
export const evidenceMap = {
  sleep: {
    title: 'PSQI 睡眠质量评估',
    source: 'Buysse et al., 1989',
    url: 'https://pubmed.ncbi.nlm.nih.gov/2748771/',
    summary: '参考 PSQI 对睡眠时长、睡眠习惯和睡前影响因素的评估思想，结合大学生作息特点进行简化设计。',
  },
  diet: {
    title: '中国居民膳食指南 2022',
    source: '中国疾病预防控制中心',
    url: 'https://en.chinacdc.cn/health_topics/nutrition_health/202206/t20220622_259773.html',
    summary: '参考膳食宝塔和平衡膳食结构，关注早餐规律、蔬果蛋白摄入和高糖高油食物控制。',
  },
  exercise: {
    title: 'WHO 身体活动和久坐指南',
    source: 'World Health Organization',
    url: 'https://www.who.int/publications/i/item/9789240015128',
    summary: '参考身体活动频率、运动强度和久坐管理建议，关注每周运动、连续久坐和日常活动量。',
  },
  stress: {
    title: 'PSS 压力感知量表与心理健康促进行动',
    source: 'Cohen et al., 1983 / 健康中国行动',
    url: 'https://pubmed.ncbi.nlm.nih.gov/6668417/',
    summary: '参考压力感知、自我调节和社会支持相关思路，评估近期压力、放松方式和主动交流情况。',
  },
  weight: {
    title: 'BMI 分类与健康体重管理',
    source: '健康中国行动（2019—2030年）',
    url: 'https://www.nhc.gov.cn/guihuaxxs/c100133/201907/2a6ed52f1c264203b5351bdbbadd2da8.shtml',
    summary: '参考 BMI 指标和健康体重管理理念，结合体重认知、规律饮食运动和避免极端管理方式。',
  },
}

// 每个维度设置 3 道题，每题 0/1/2 分，后续会换算成百分制维度得分。
export const questions = [
  {
    id: 'sleep_1',
    dimension: 'sleep',
    title: '你每天的睡眠时间通常能达到 7 小时以上吗？',
    options: [
      { label: '经常达不到 6 小时', value: 0 },
      { label: '偶尔能达到 7 小时', value: 1 },
      { label: '基本能达到 7 小时以上', value: 2 },
    ],
  },
  {
    id: 'sleep_2',
    dimension: 'sleep',
    title: '你是否经常熬夜或凌晨后入睡？',
    options: [
      { label: '经常熬夜', value: 0 },
      { label: '偶尔熬夜', value: 1 },
      { label: '很少熬夜', value: 2 },
    ],
  },
  {
    id: 'sleep_3',
    dimension: 'sleep',
    title: '你睡前是否会长时间使用手机、电脑等电子设备？',
    options: [
      { label: '几乎每天都会', value: 0 },
      { label: '有时会', value: 1 },
      { label: '会主动控制使用时间', value: 2 },
    ],
  },
  {
    id: 'diet_1',
    dimension: 'diet',
    title: '你是否按时吃早餐？',
    options: [
      { label: '经常不吃早餐', value: 0 },
      { label: '偶尔吃早餐', value: 1 },
      { label: '基本每天吃早餐', value: 2 },
    ],
  },
  {
    id: 'diet_2',
    dimension: 'diet',
    title: '你每天是否能摄入蔬菜、水果或优质蛋白？',
    options: [
      { label: '很少注意搭配', value: 0 },
      { label: '有时会注意', value: 1 },
      { label: '基本能均衡搭配', value: 2 },
    ],
  },
  {
    id: 'diet_3',
    dimension: 'diet',
    title: '你是否经常摄入高糖、高油、重口味食物？',
    options: [
      { label: '经常摄入', value: 0 },
      { label: '偶尔摄入', value: 1 },
      { label: '较少摄入', value: 2 },
    ],
  },
  {
    id: 'exercise_1',
    dimension: 'exercise',
    title: '你每周进行中等强度运动的次数大约是多少？',
    options: [
      { label: '0 到 1 次', value: 0 },
      { label: '2 次左右', value: 1 },
      { label: '3 次及以上', value: 2 },
    ],
  },
  {
    id: 'exercise_2',
    dimension: 'exercise',
    title: '你是否经常连续久坐超过 2 小时？',
    options: [
      { label: '经常久坐', value: 0 },
      { label: '偶尔久坐', value: 1 },
      { label: '会主动起身活动', value: 2 },
    ],
  },
  {
    id: 'exercise_3',
    dimension: 'exercise',
    title: '你日常是否会选择步行、骑行、爬楼梯等活动方式？',
    options: [
      { label: '很少主动活动', value: 0 },
      { label: '有时会选择', value: 1 },
      { label: '经常主动增加活动量', value: 2 },
    ],
  },
  {
    id: 'stress_1',
    dimension: 'stress',
    title: '最近一段时间，你是否感到学习或生活压力较大？',
    options: [
      { label: '经常压力很大', value: 0 },
      { label: '偶尔有压力', value: 1 },
      { label: '压力整体可控', value: 2 },
    ],
  },
  {
    id: 'stress_2',
    dimension: 'stress',
    title: '遇到压力时，你是否有适合自己的放松方式？',
    options: [
      { label: '几乎没有', value: 0 },
      { label: '有但不稳定', value: 1 },
      { label: '有比较固定的方式', value: 2 },
    ],
  },
  {
    id: 'stress_3',
    dimension: 'stress',
    title: '你是否愿意和同学、朋友、老师或家人交流压力？',
    options: [
      { label: '很少交流', value: 0 },
      { label: '偶尔交流', value: 1 },
      { label: '愿意主动交流', value: 2 },
    ],
  },
  {
    id: 'weight_1',
    dimension: 'weight',
    title: '你是否了解自己的身高、体重和大致 BMI 状态？',
    options: [
      { label: '不了解', value: 0 },
      { label: '大致了解', value: 1 },
      { label: '比较清楚', value: 2 },
    ],
  },
  {
    id: 'weight_2',
    dimension: 'weight',
    title: '你是否会通过规律饮食和运动管理体重？',
    options: [
      { label: '基本不会', value: 0 },
      { label: '偶尔会', value: 1 },
      { label: '会长期坚持', value: 2 },
    ],
  },
  {
    id: 'weight_3',
    dimension: 'weight',
    title: '你是否会避免极端节食、暴饮暴食等不良管理方式？',
    options: [
      { label: '不太注意', value: 0 },
      { label: '有时注意', value: 1 },
      { label: '会主动避免', value: 2 },
    ],
  },
]

const personalizedTipRules = {
  sleep_1: {
    0: '最近先把睡眠目标定为“连续 7 天不少于 6.5 小时”，每天固定起床时间，再把入睡时间提前 15 到 30 分钟。',
    1: '睡眠时长已经接近目标，建议本周先选 3 天在同一时间上床，逐步稳定到 7 小时以上。',
  },
  sleep_2: {
    0: '如果经常熬夜，先给自己设一个 23:30 的睡前提醒，到了时间只保留洗漱、放松和上床这三件事。',
    1: '偶尔熬夜时，第二天不要大幅补觉，优先固定起床时间，避免作息继续后移。',
  },
  sleep_3: {
    0: '睡前 30 分钟把手机放到床边以外，改成纸质阅读、热水泡脚或简单拉伸，减少屏幕刺激。',
    1: '睡前用手机时给自己设 20 分钟倒计时，到点后切到勿扰模式，避免越刷越晚。',
  },
  diet_1: {
    0: '经常不吃早餐时，先准备牛奶、鸡蛋、全麦面包或水果这类低准备成本食物，保证上午有基础能量。',
    1: '早餐不稳定时，建议把早餐固定到起床后 1 小时内，先做到一周 5 天不断档。',
  },
  diet_2: {
    0: '每餐按“主食 + 蔬菜 + 蛋白质”搭配，食堂可优先选择青菜、鸡蛋、豆制品、鱼肉或瘦肉。',
    1: '已有搭配意识，可以把每天至少一餐升级为半盘蔬菜，再补一份优质蛋白。',
  },
  diet_3: {
    0: '奶茶、炸物、重油外卖先控制到每周 1 到 2 次，想喝甜饮时优先换成无糖茶、低糖豆浆或水果。',
    1: '高糖高油食物偶尔摄入没关系，建议提前设定次数，不把它当作每天的固定奖励。',
  },
  exercise_1: {
    0: '本周先安排每周 3 次、每次 20 分钟的快走、跳操、慢跑或球类活动，强度以微微出汗为宜。',
    1: '运动频率已经起步，建议把每周 2 次逐步加到 3 次，并固定到课后或晚饭前后。',
  },
  exercise_2: {
    0: '连续学习或久坐 60 到 90 分钟后起身 5 分钟，做肩颈拉伸、爬一层楼或走到室外接水。',
    1: '偶尔久坐时，可以给电脑或手机设整点提醒，用短暂走动打断久坐。',
  },
  exercise_3: {
    0: '日常先增加低门槛活动：短距离步行、少坐一站公交、走楼梯或饭后散步 10 分钟。',
    1: '已有主动活动意识，建议每天给自己设一个 6000 到 8000 步的小目标。',
  },
  stress_1: {
    0: '压力很大时，把任务拆成“今天必须完成的 3 件事”，先处理最小可完成动作，减少同时焦虑多件事。',
    1: '偶尔有压力时，建议每天留 5 分钟做深呼吸、散步或低糖菊花茶放松，形成固定缓冲。',
  },
  stress_2: {
    0: '如果几乎没有放松方式，先试 5 分钟腹式呼吸、听一首歌或绕操场走一圈，选一个最容易坚持的。',
    1: '放松方式不稳定时，把它绑定到晚饭后或睡前，固定时间比偶尔想起来更有效。',
  },
  stress_3: {
    0: '压力不太交流时，先找一位可信任的同学、老师或家人说清楚一件具体困扰，不需要一次解决所有问题。',
    1: '偶尔交流已经有帮助，建议在压力升高前主动约一次聊天，别等到情绪很满才开口。',
  },
  weight_1: {
    0: '先记录一次身高、体重并计算 BMI，之后每周同一时间记录 1 次，不需要每天反复称重。',
    1: '已经大致了解 BMI，可以把体重记录和睡眠、饮食、运动放在一起看，不只盯数字变化。',
  },
  weight_2: {
    0: '体重管理先从规律三餐和每周 3 次 20 分钟活动开始，不建议靠极端节食快速改变。',
    1: '偶尔管理体重时，建议先固定一个可持续动作，比如晚餐少点油炸菜或饭后走 10 分钟。',
  },
  weight_3: {
    0: '避免用极端节食或暴饮暴食管理体重，先保证三餐规律，想控制摄入时从少喝甜饮开始。',
    1: '有时注意体重管理方式时，建议提前准备正餐，减少饿过头后暴食的情况。',
  },
}

const balancedTips = [
  '继续保持当前节奏，每周复盘一次睡眠、饮食、运动、压力和体重记录，及时发现小波动。',
  '在稳定习惯基础上选一个小目标，比如每周多一次 20 分钟运动，避免一次改太多。',
  '保持规律作息和均衡三餐，如果某一周压力变大，优先保住睡眠和早餐这两个基础习惯。',
]

const scoreFallbackTips = {
  sleep: '睡眠维度偏弱时，优先固定起床时间，睡前 30 分钟远离手机和电脑，给身体明确的入睡信号。',
  diet: '饮食维度偏弱时，先保证早餐和每餐一份蔬菜，把奶茶、炸物、重油外卖控制到每周 1 到 2 次。',
  exercise: '运动维度偏弱时，从每周 3 次、每次 20 分钟快走或跳操开始，同时用 5 分钟活动打断久坐。',
  stress: '压力维度偏弱时，每天固定 5 分钟深呼吸、散步或低糖菊花茶放松，并主动找可信任的人交流。',
  weight: '体重管理维度偏弱时，每周同一时间记录体重和 BMI，用规律饮食与运动替代极端节食。',
}

function uniqueTips(tips) {
  return [...new Set(tips)].slice(0, 5)
}

function uniqueTipCandidates(candidates) {
  const seen = new Set()
  return candidates.filter((candidate) => {
    if (seen.has(candidate.text)) return false
    seen.add(candidate.text)
    return true
  })
}

function buildScoreFallbackTipCandidates(profile) {
  if (!profile?.scores) return balancedTips

  const weakDimensions = dimensions
    .filter((dimension) => profile.scores[dimension.key] <= 60)
    .map((dimension) => ({
      dimension: dimension.key,
      text: scoreFallbackTips[dimension.key],
      source: 'score',
    }))

  return weakDimensions.length
    ? uniqueTipCandidates(weakDimensions).slice(0, 5)
    : balancedTips.map((text) => ({ dimension: 'balanced', text, source: 'balanced' }))
}

function buildScoreFallbackTips(profile) {
  return buildScoreFallbackTipCandidates(profile).map((candidate) => candidate.text)
}

function buildRuleTipCandidates(answers = {}, result = null) {
  const answerCandidates = questions
    .map((question, index) => {
      const value = Number(answers[question.id])
      const text = personalizedTipRules[question.id]?.[value]
      return text
        ? {
            value,
            index,
            dimension: question.dimension,
            text,
            source: 'answer',
          }
        : null
    })
    .filter(Boolean)
    .sort((a, b) => a.value - b.value || a.index - b.index)

  const fallbackCandidates = buildScoreFallbackTipCandidates(result)
  const balancedCandidates = balancedTips.map((text) => ({
    dimension: 'balanced',
    text,
    source: 'balanced',
  }))

  return uniqueTipCandidates([...answerCandidates, ...fallbackCandidates, ...balancedCandidates]).slice(0, 5)
}

const smartTipLeadIns = {
  sleep: [
    '睡眠先从节奏稳定开始',
    '如果最近偶尔熬夜',
    '睡前干扰可以先小步减少',
    '睡眠目标先定得具体一点',
    '作息调整先抓最容易执行的一项',
  ],
  diet: [
    '饮食先抓最容易失控的选择',
    '三餐节奏可以先稳下来',
    '高糖高油不用一次完全戒掉',
    '餐盘结构先做一个小调整',
    '饮食改善先从本周能做到的事开始',
  ],
  exercise: [
    '运动已经可以从低门槛开始',
    '久坐打断比一次练很久更容易坚持',
    '运动频率先逐步加上去',
    '日常活动量可以先设一个小目标',
    '身体活动先固定到具体时间段',
  ],
  stress: [
    '压力管理先留出固定缓冲',
    '情绪紧绷时先做短时间放松',
    '交流支持可以提前安排',
    '压力升高前先给自己一个出口',
    '放松方式先绑定到每天固定时间',
  ],
  weight: [
    '体重管理先用记录建立参照',
    '体重调整不适合靠极端方式',
    '控制摄入可以先从甜饮开始',
    '规律三餐比快速改变更重要',
    '体重习惯先固定一个可持续动作',
  ],
  balanced: [
    '当前节奏可以继续保持',
    '稳定习惯上再加一个小目标',
    '状态较稳时也适合做轻量复盘',
    '本周重点是守住基础习惯',
    '保持期更适合观察小波动',
  ],
}

const smartTipCleanupRules = [
  ['睡眠维度偏弱时，', ''],
  ['饮食维度偏弱时，', ''],
  ['运动维度偏弱时，', ''],
  ['压力维度偏弱时，', ''],
  ['体重管理维度偏弱时，', ''],
]

function cleanTipAction(text) {
  return smartTipCleanupRules
    .reduce((nextText, [pattern, replacement]) => nextText.replace(pattern, replacement), text)
    .replace(/。$/, '')
}

function pickSmartTipLeadIn(candidate, position, usedLeadIns) {
  const leadIns = smartTipLeadIns[candidate.dimension] ?? smartTipLeadIns.balanced
  const startIndex = Number.isFinite(candidate.index) ? candidate.index : position

  for (let offset = 0; offset < leadIns.length; offset += 1) {
    const leadIn = leadIns[(startIndex + offset) % leadIns.length]
    if (!usedLeadIns.has(leadIn)) {
      usedLeadIns.add(leadIn)
      return leadIn
    }
  }

  const fallbackLeadIn = `${dimensionNames[candidate.dimension] ?? '习惯'}建议 ${position + 1}`
  usedLeadIns.add(fallbackLeadIn)
  return fallbackLeadIn
}

function toSmartTip(candidate, position, usedLeadIns) {
  return `${pickSmartTipLeadIn(candidate, position, usedLeadIns)}：${cleanTipAction(candidate.text)}。`
}

function isSmartTip(tip) {
  return typeof tip === 'string' && tip.includes('：')
}

export function buildSmartPersonalizedTips(answers = {}, result = null) {
  const usedLeadIns = new Set()
  return buildRuleTipCandidates(answers, result).map((candidate, position) =>
    toSmartTip(candidate, position, usedLeadIns),
  )
}

export function buildPersonalizedTips(answers = {}, result = null) {
  return buildSmartPersonalizedTips(answers, result)
}

// 根据最低维度生成总结文字，让健康画像不仅有分数，也能解释主要短板。
const profileAdvice = {
  sleep:
    '睡眠维度得分较低，说明你可能存在熬夜、睡眠时间不足或作息不规律等问题。建议后续重点改善睡眠习惯，保持规律作息，减少睡前使用电子设备。',
  diet:
    '饮食维度得分较低，说明你的三餐规律、营养搭配或高糖高油食物控制还有提升空间。建议按时吃早餐，增加蔬菜水果和优质蛋白，减少重口味外卖和含糖饮料。',
  exercise:
    '运动维度得分较低，说明你可能存在运动不足或久坐时间较长的问题。建议从每周 3 次轻中等强度运动开始，并在学习间隙主动起身活动。',
  stress:
    '心理压力维度得分较低，说明你近期可能感到压力较大，或缺少稳定的情绪调节方式。建议合理安排学习任务，保留休息时间，并主动与信任的人交流。',
  weight:
    '体重管理维度得分较低，说明你对体重状态、BMI 或日常管理习惯的关注不足。建议定期了解身高体重变化，通过均衡饮食和规律运动进行管理，避免极端方式。',
}

// 三段式建议包含问题识别、可能影响和行动建议，便于报告页面直接展示。
const structuredAdviceMap = {
  sleep: {
    problem: '睡眠维度较低，可能存在睡眠时长不足、熬夜或睡前电子设备使用过久的问题。',
    impact: '长期作息不稳定可能影响白天精力、学习效率和情绪稳定性。',
    actions: ['本周先固定起床时间，减少作息大幅波动。', '睡前 30 分钟减少刷手机、打游戏或看剧。', '连续 7 天记录入睡时间和醒来后的精神状态。'],
  },
  diet: {
    problem: '饮食维度较低，说明三餐规律、膳食搭配或高糖高油食物控制仍有提升空间。',
    impact: '饮食结构不稳定可能影响体能、注意力和长期体重管理。',
    actions: ['本周至少 5 天按时吃早餐。', '每餐尽量搭配主食、蔬菜和一种优质蛋白。', '把奶茶、含糖饮料或油炸夜宵减少到每周 1 到 2 次以内。'],
  },
  exercise: {
    problem: '运动维度较低，可能存在运动频率不足、连续久坐或日常活动量偏少的问题。',
    impact: '活动不足可能影响心肺体能、体重管理和压力释放。',
    actions: ['本周安排 3 次 20 分钟轻中等强度运动。', '学习 1 到 2 小时后起身活动 5 分钟。', '优先选择快走、慢跑、球类、跳操等容易坚持的运动。'],
  },
  stress: {
    problem: '心理压力维度较低，说明近期压力感较强，或缺少稳定的情绪调节方式。',
    impact: '压力长期累积可能影响睡眠、专注力、人际互动和学习节奏。',
    actions: ['把近期任务拆成每天可完成的小目标。', '每天保留 5 分钟深呼吸、散步或音乐放松时间。', '压力持续较大时，主动和同学、老师、家人或学校心理中心沟通。'],
  },
  weight: {
    problem: '体重管理维度较低，说明你对 BMI 状态、体重变化或日常管理习惯的关注不足。',
    impact: '体重管理方式不稳定可能和饮食、运动、作息相互影响。',
    actions: ['每周固定记录 1 次体重和 BMI，不频繁焦虑称重。', '用规律饮食和运动管理体重，避免极端节食或暴饮暴食。', '同时关注体能、精神状态和作息，不只看体重数字。'],
  },
  balanced: {
    problem: '健康习惯整体较好，五个维度没有明显短板。',
    impact: '继续保持稳定习惯，有助于形成更长期的生活方式优势。',
    actions: ['保持当前作息、饮食和运动节奏。', '每周复盘一次睡眠、运动和压力状态。', '选择一个最想提升的维度设置小目标，避免习惯松动。'],
  },
}

// 目标卡把建议转成短周期可执行任务，增强项目的实用性。
const goalCardMap = {
  sleep: {
    title: '睡眠改善目标卡',
    cycle: '7 天',
    target: '连续 7 天在 23:30 前进入睡前准备状态。',
    checklist: ['固定起床时间', '睡前 30 分钟减少电子设备使用', '记录入睡时间'],
  },
  diet: {
    title: '饮食改善目标卡',
    cycle: '7 天',
    target: '本周至少 5 天按时吃早餐，并完成基础膳食搭配。',
    checklist: ['早餐不空腹上课', '每日至少一次蔬菜水果', '减少含糖饮料和油炸夜宵'],
  },
  exercise: {
    title: '运动改善目标卡',
    cycle: '7 天',
    target: '本周完成 3 次 20 分钟轻中等强度运动。',
    checklist: ['选择一项容易坚持的运动', '久坐后主动起身活动', '记录每次运动时长'],
  },
  stress: {
    title: '压力调节目标卡',
    cycle: '7 天',
    target: '每天进行 5 分钟放松记录，形成稳定减压入口。',
    checklist: ['列出当天最重要的 3 件事', '完成一次深呼吸或散步', '需要时主动交流压力'],
  },
  weight: {
    title: '体重管理目标卡',
    cycle: '21 天',
    target: '每周记录 1 次体重和 BMI，并用规律饮食运动管理变化。',
    checklist: ['固定时间记录体重', '避免极端节食', '每周复盘饮食和运动'],
  },
  balanced: {
    title: '健康习惯保持目标卡',
    cycle: '21 天',
    target: '保持当前健康节奏，并选择一个维度做轻量提升。',
    checklist: ['每周复盘一次五维状态', '保持规律作息', '继续记录健康变化'],
  },
}

function isBmiHigh(bmiResult) {
  return ['超重', '肥胖'].includes(bmiResult?.category)
}

function getLowDimensions(scores) {
  return dimensions.filter((dimension) => scores?.[dimension.key] <= 60).map((dimension) => dimension.key)
}

export function getHealthProfileType(scores, bmiResult, lowestDimension) {
  const lowDimensions = getLowDimensions(scores)
  const hasLow = (key) => lowDimensions.includes(key)

  // 多维度同时偏低时优先识别组合风险，比只看最低分更符合健康画像的表达。
  if (hasLow('sleep') && hasLow('exercise') && hasLow('stress')) {
    return {
      name: '生活节律紊乱型',
      description: '睡眠、运动和压力调节同时偏弱，提示生活节奏需要系统调整。',
      tags: ['睡眠不足', '运动不足', '压力偏高'],
    }
  }

  if (hasLow('sleep') && hasLow('stress')) {
    return {
      name: '身心恢复不足型',
      description: '睡眠恢复和压力调节同时偏弱，建议优先改善作息与减压方式。',
      tags: ['睡眠与压力叠加', '恢复不足'],
    }
  }

  // BMI 偏高与运动或饮食短板叠加时，画像会优先提示体重管理相关风险。
  if (hasLow('exercise') && isBmiHigh(bmiResult)) {
    return {
      name: '体重管理风险型',
      description: '运动不足与 BMI 偏高同时出现，建议从增加活动量和饮食节奏入手。',
      tags: ['运动不足与 BMI 偏高叠加', '体重管理'],
    }
  }

  if (hasLow('diet') && isBmiHigh(bmiResult)) {
    return {
      name: '饮食结构失衡型',
      description: '饮食维度偏弱且 BMI 偏高，建议重点调整膳食结构和高糖高油摄入。',
      tags: ['饮食结构', 'BMI 偏高'],
    }
  }

  if (hasLow('exercise')) {
    return {
      name: '活动不足型',
      description: '运动和日常活动量偏少，建议增加可持续、低门槛的身体活动。',
      tags: ['运动不足', '久坐管理'],
    }
  }

  if (hasLow('sleep')) {
    return {
      name: '睡眠恢复不足型',
      description: '睡眠相关习惯偏弱，建议优先稳定作息并减少睡前干扰。',
      tags: ['睡眠不足', '作息管理'],
    }
  }

  if (hasLow('diet')) {
    return {
      name: '膳食规律改善型',
      description: '饮食规律和膳食搭配仍有提升空间，建议先从早餐和餐盘结构入手。',
      tags: ['饮食规律', '膳食搭配'],
    }
  }

  if (hasLow('stress')) {
    return {
      name: '压力调节不足型',
      description: '压力感受或放松方式偏弱，建议建立稳定的任务拆解和情绪调节习惯。',
      tags: ['压力管理', '情绪调节'],
    }
  }

  if (hasLow('weight')) {
    return {
      name: '体重认知改善型',
      description: '体重管理认知或习惯偏弱，建议用温和、持续的记录方式了解身体变化。',
      tags: ['体重认知', '习惯记录'],
    }
  }

  return {
    name: '健康习惯均衡型',
    description: '五个维度整体较均衡，建议继续保持并进行轻量自我监测。',
    tags: ['整体状态良好', dimensionNames[lowestDimension] ? `${dimensionNames[lowestDimension]}保持关注` : '持续保持'],
  }
}

export function getStructuredAdvice(lowestDimension, scores) {
  const hasMeaningfulLow = scores?.[lowestDimension] <= 60
  return structuredAdviceMap[hasMeaningfulLow ? lowestDimension : 'balanced']
}

export function getGoalCard(lowestDimension, scores) {
  const hasMeaningfulLow = scores?.[lowestDimension] <= 60
  return goalCardMap[hasMeaningfulLow ? lowestDimension : 'balanced']
}

export function buildProfileAnalysis(profile) {
  const lowestDimension = profile.lowestDimension
  const lowestName = dimensionNames[lowestDimension]
  const level = profile.level ?? getHealthLevel(profile.totalScore)
  const hasMeaningfulLow = profile.scores?.[lowestDimension] <= 60

  // 只有最低维度不高于 60 分时才强调短板，避免满分或高分结果出现误导性提示。
  if (hasMeaningfulLow) {
    return `你的综合健康评分为 ${profile.totalScore} 分，整体处于“${level}”水平。其中${lowestName}维度得分相对较低，${profileAdvice[lowestDimension]}`
  }

  return `你的综合健康评分为 ${profile.totalScore} 分，整体处于“${level}”水平。五个维度整体较均衡，建议继续保持规律作息、均衡饮食、适量运动和稳定的自我监测。`
}

export function buildProfileInsights(profile) {
  const profileType = getHealthProfileType(profile.scores, profile.bmiResult, profile.lowestDimension)

  return {
    profileType,
    riskTags: profileType.tags,
    structuredAdvice: getStructuredAdvice(profile.lowestDimension, profile.scores),
    goalCard: getGoalCard(profile.lowestDimension, profile.scores),
  }
}

export function enrichProfile(profile) {
  if (!profile) return null

  const personalizedTips =
    Array.isArray(profile.personalizedTips) && profile.personalizedTips.every(isSmartTip)
      ? profile.personalizedTips
      : buildSmartPersonalizedTips({}, profile)

  // 旧记录可能只保存基础分数，通过补充字段保证历史记录也能展示最新画像信息。
  return {
    ...profile,
    analysis: buildProfileAnalysis(profile),
    ...buildProfileInsights(profile),
    personalizedTips,
  }
}

function formatTrendValue(value) {
  if (value > 0) return `+${value} 分`
  if (value < 0) return `${value} 分`
  return '持平'
}

function getTrendStatus(value) {
  if (value > 0) return 'up'
  if (value < 0) return 'down'
  return 'flat'
}

export function calculateTrend(current, previous) {
  if (!current || !previous) return null

  // 趋势比较以最近两次记录为对象，分别计算总分变化和各维度变化。
  const totalValue = current.totalScore - previous.totalScore
  const dimensionTrend = Object.fromEntries(
    dimensions.map((dimension) => {
      const value = current.scores[dimension.key] - previous.scores[dimension.key]
      return [
        dimension.key,
        {
          value,
          label: formatTrendValue(value),
          status: getTrendStatus(value),
        },
      ]
    }),
  )

  const strongestChange = Object.entries(dimensionTrend)
    .map(([key, trend]) => ({ key, ...trend }))
    .sort((a, b) => Math.abs(b.value) - Math.abs(a.value))[0]

  return {
    total: {
      value: totalValue,
      label: formatTrendValue(totalValue),
      status: getTrendStatus(totalValue),
    },
    dimensions: dimensionTrend,
    summary: `综合评分较上次${formatTrendValue(totalValue)}，变化最明显的维度是${dimensionNames[strongestChange.key]}（${strongestChange.label}）。`,
  }
}

export function getHealthLevel(score) {
  if (score >= 80) return '健康状态良好'
  if (score >= 60) return '健康状态一般'
  return '需要重点改善'
}

export function calculateBmi(height, weight) {
  const heightNumber = Number(height)
  const weightNumber = Number(weight)
  const bmi = Number((weightNumber / (heightNumber / 100) ** 2).toFixed(1))

  // 采用常见 BMI 分段，结果只作为生活方式参考，不作为医学诊断依据。
  if (bmi < 18.5) {
    return {
      bmi,
      category: '偏瘦',
      advice: '体重偏低，建议规律三餐，适当增加优质蛋白和力量训练，逐步提升体能。',
    }
  }

  if (bmi < 24) {
    return {
      bmi,
      category: '正常',
      advice: '体重处于正常范围，建议继续保持均衡饮食、规律运动和稳定作息。',
    }
  }

  if (bmi < 28) {
    return {
      bmi,
      category: '超重',
      advice: '体重略高，建议减少高糖高油食物摄入，增加每周有氧运动和日常步行量。',
    }
  }

  return {
    bmi,
    category: '肥胖',
    advice: '体重明显偏高，建议制定循序渐进的饮食和运动计划，必要时咨询专业人员。',
  }
}

export function formatDate(date = new Date()) {
  const pad = (value) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`
}

export function calculateQuestionnaireResult(userInfo, answers) {
  const scores = {}

  // 将每个维度的题目原始得分换算为百分制，便于雷达图和分数条统一展示。
  dimensions.forEach((dimension) => {
    const dimensionQuestions = questions.filter((question) => question.dimension === dimension.key)
    const actual = dimensionQuestions.reduce((sum, question) => sum + Number(answers[question.id] ?? 0), 0)
    const full = dimensionQuestions.length * 2
    scores[dimension.key] = Math.round((actual / full) * 100)
  })

  const totalScore = Math.round(
    Object.values(scores).reduce((sum, score) => sum + score, 0) / dimensions.length,
  )
  const level = getHealthLevel(totalScore)
  const lowestDimension = Object.entries(scores).sort((a, b) => a[1] - b[1])[0][0]
  const bmiResult = calculateBmi(userInfo.height, userInfo.weight)

  // 生成一份完整画像记录，提交后会同时保存为最近记录和历史记录。
  const baseProfile = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    createdAt: formatDate(),
    userInfo: {
      age: Number(userInfo.age),
      gender: userInfo.gender,
      height: Number(userInfo.height),
      weight: Number(userInfo.weight),
    },
    scores,
    totalScore,
    level,
    lowestDimension,
    bmiResult,
  }

  const enrichedProfile = enrichProfile(baseProfile)

  return {
    ...enrichedProfile,
    personalizedTips: buildPersonalizedTips(answers, enrichedProfile),
  }
}
