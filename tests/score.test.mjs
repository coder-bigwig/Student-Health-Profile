import assert from 'node:assert/strict'
import {
  calculateTrend,
  calculateBmi,
  calculateQuestionnaireResult,
  buildPersonalizedTips,
  buildSmartPersonalizedTips,
  dimensions,
  enrichProfile,
  evidenceMap,
  getHealthLevel,
  questions,
} from '../src/utils/score.js'

assert.equal(dimensions.length, 5)
assert.equal(questions.length, 15)
assert.equal(Object.keys(evidenceMap).length, 5)
assert.ok(evidenceMap.sleep.title.includes('PSQI'))
assert.ok(evidenceMap.exercise.url.includes('who.int'))

const perfectAnswers = Object.fromEntries(questions.map((question) => [question.id, 2]))
const result = calculateQuestionnaireResult(
  { age: 20, gender: '女', height: 165, weight: 55 },
  perfectAnswers,
)

assert.equal(result.totalScore, 100)
assert.equal(result.level, '健康状态良好')
assert.deepEqual(Object.values(result.scores), [100, 100, 100, 100, 100])
assert.ok(result.analysis.includes('你的综合健康评分为 100 分'))
assert.equal(result.analysis.includes('得分相对较低'), false)
assert.equal(result.profileType.name, '健康习惯均衡型')
assert.ok(result.riskTags.includes('整体状态良好'))
assert.equal(result.structuredAdvice.problem.includes('健康习惯整体较好'), true)
assert.ok(Array.isArray(result.structuredAdvice.actions))
assert.ok(result.goalCard.title.includes('健康习惯保持'))
assert.ok(Array.isArray(result.personalizedTips))
assert.ok(result.personalizedTips.some((tip) => tip.includes('继续保持')))

const weakSleepAnswers = Object.fromEntries(
  questions.map((question) => [question.id, question.dimension === 'sleep' ? 0 : 2]),
)
const weakSleep = calculateQuestionnaireResult(
  { age: 21, gender: '男', height: 175, weight: 70 },
  weakSleepAnswers,
)

assert.equal(weakSleep.scores.sleep, 0)
assert.equal(weakSleep.lowestDimension, 'sleep')
assert.ok(weakSleep.analysis.includes('睡眠'))
assert.equal(weakSleep.profileType.name, '睡眠恢复不足型')
assert.ok(weakSleep.structuredAdvice.problem.includes('睡眠'))
assert.ok(weakSleep.goalCard.title.includes('睡眠'))
assert.ok(weakSleep.personalizedTips.some((tip) => tip.includes('睡前 30 分钟') && tip.includes('手机')))
const weakSleepTipPrefixes = weakSleep.personalizedTips.map((tip) => tip.split(/[：。]/)[0])
assert.equal(new Set(weakSleepTipPrefixes).size, weakSleepTipPrefixes.length)

const weakSleepAndStressAnswers = Object.fromEntries(
  questions.map((question) => [
    question.id,
    ['sleep', 'stress'].includes(question.dimension) ? 0 : 2,
  ]),
)
const weakSleepAndStress = calculateQuestionnaireResult(
  { age: 21, gender: '女', height: 168, weight: 56 },
  weakSleepAndStressAnswers,
)

assert.equal(weakSleepAndStress.profileType.name, '身心恢复不足型')
assert.ok(weakSleepAndStress.riskTags.includes('睡眠与压力叠加'))

const weakExerciseAnswers = Object.fromEntries(
  questions.map((question) => [question.id, question.dimension === 'exercise' ? 0 : 2]),
)
const weakExerciseOverweight = calculateQuestionnaireResult(
  { age: 22, gender: '男', height: 170, weight: 78 },
  weakExerciseAnswers,
)

assert.equal(weakExerciseOverweight.profileType.name, '体重管理风险型')
assert.ok(weakExerciseOverweight.riskTags.includes('运动不足与 BMI 偏高叠加'))
assert.ok(weakExerciseOverweight.goalCard.title.includes('运动'))
assert.ok(weakExerciseOverweight.personalizedTips.some((tip) => tip.includes('每周 3 次') && tip.includes('20 分钟')))

const oldProfile = {
  scores: weakExerciseOverweight.scores,
  totalScore: weakExerciseOverweight.totalScore,
  lowestDimension: 'exercise',
  bmiResult: weakExerciseOverweight.bmiResult,
}
const enrichedOldProfile = enrichProfile(oldProfile)
assert.equal(enrichedOldProfile.profileType.name, '体重管理风险型')
assert.ok(enrichedOldProfile.structuredAdvice.actions.length >= 3)
assert.ok(Array.isArray(enrichedOldProfile.personalizedTips))

const oldPerfectProfile = {
  scores: result.scores,
  totalScore: result.totalScore,
  level: result.level,
  lowestDimension: 'sleep',
  bmiResult: result.bmiResult,
  analysis: '你的综合健康评分为 100 分，整体处于“健康状态良好”水平。其中睡眠维度得分相对较低。',
}
const enrichedOldPerfectProfile = enrichProfile(oldPerfectProfile)
assert.ok(enrichedOldPerfectProfile.analysis.includes('五个维度整体较均衡'))
assert.equal(enrichedOldPerfectProfile.analysis.includes('得分相对较低'), false)

const trend = calculateTrend(weakSleepAndStress, weakSleep)
assert.equal(trend.total.value, -20)
assert.equal(trend.total.label, '-20 分')
assert.equal(trend.dimensions.stress.value, -100)
assert.equal(trend.dimensions.sleep.value, 0)
assert.ok(trend.summary.includes('综合评分'))

assert.equal(calculateTrend(weakSleep, null), null)

assert.equal(getHealthLevel(82), '健康状态良好')
assert.equal(getHealthLevel(75), '健康状态一般')
assert.equal(getHealthLevel(59), '需要重点改善')

assert.deepEqual(calculateBmi(170, 45), {
  bmi: 15.6,
  category: '偏瘦',
  advice: '体重偏低，建议规律三餐，适当增加优质蛋白和力量训练，逐步提升体能。',
})

assert.deepEqual(calculateBmi(170, 68), {
  bmi: 23.5,
  category: '正常',
  advice: '体重处于正常范围，建议继续保持均衡饮食、规律运动和稳定作息。',
})

assert.deepEqual(calculateBmi(170, 78), {
  bmi: 27,
  category: '超重',
  advice: '体重略高，建议减少高糖高油食物摄入，增加每周有氧运动和日常步行量。',
})

assert.deepEqual(calculateBmi(170, 85), {
  bmi: 29.4,
  category: '肥胖',
  advice: '体重明显偏高，建议制定循序渐进的饮食和运动计划，必要时咨询专业人员。',
})

const weakDietAnswers = Object.fromEntries(
  questions.map((question) => [question.id, question.dimension === 'diet' ? 0 : 2]),
)
const weakDiet = calculateQuestionnaireResult(
  { age: 20, gender: '女', height: 165, weight: 55 },
  weakDietAnswers,
)

assert.ok(weakDiet.personalizedTips.some((tip) => tip.includes('奶茶') && tip.includes('炸物')))
assert.notDeepEqual(weakDiet.personalizedTips, weakSleep.personalizedTips)

const directTips = buildPersonalizedTips(weakDietAnswers, weakDiet)
assert.ok(directTips.length >= 3)
assert.ok(directTips.length <= 5)
assert.deepEqual(directTips, weakDiet.personalizedTips)

const smartTips = buildSmartPersonalizedTips(weakDietAnswers, weakDiet)
assert.ok(smartTips.length >= 3)
assert.ok(smartTips.length <= 5)
assert.ok(smartTips.some((tip) => tip.includes('饮食') && tip.includes('奶茶') && tip.includes('炸物')))
assert.equal(smartTips.every((tip) => tip.startsWith('观察到')), false)
const smartTipPrefixes = smartTips.map((tip) => tip.split(/[：。]/)[0])
assert.equal(new Set(smartTipPrefixes).size, smartTipPrefixes.length)
assert.deepEqual(smartTips, buildSmartPersonalizedTips(weakDietAnswers, weakDiet))

console.log('score tests passed')
