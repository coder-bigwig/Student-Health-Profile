<template>
  <section class="page-title profile-title">
    <div>
      <p class="eyebrow">Health Profile</p>
      <h1>健康画像评估</h1>
      <p>展示最近一次测试的综合评分、五维得分、健康等级和个性化分析。</p>
    </div>
    <button v-if="profile" class="tips-entry-card" type="button" @click="openTipsModal">
      <span>小贴士</span>
      <strong>查看本次个性化调整建议</strong>
    </button>
  </section>

  <p class="notice">
    本平台仅用于健康习惯自测和生活方式参考，不作为医学诊断依据。
  </p>

  <section v-if="profile" class="profile-layout">
    <div class="summary-panel">
      <p class="eyebrow">Total Score</p>
      <div class="total-score">{{ profile.totalScore }}</div>
      <h2>{{ profile.level }}</h2>
      <p>{{ profile.analysis }}</p>
      <div class="meta-grid">
        <span>测试时间：{{ profile.createdAt }}</span>
        <span>BMI：{{ profile.bmiResult.bmi }}（{{ profile.bmiResult.category }}）</span>
        <span>最低维度：{{ dimensionNames[profile.lowestDimension] }}</span>
      </div>
    </div>

    <div class="chart-panel">
      <div ref="chartRef" class="radar-chart" aria-label="健康雷达图"></div>
    </div>

    <div class="score-grid">
      <ScoreCard
        v-for="dimension in dimensions"
        :key="dimension.key"
        :label="`${dimension.name}得分`"
        :score="profile.scores[dimension.key]"
      />
    </div>

    <section class="insight-panel">
      <div class="section-heading compact">
        <p class="eyebrow">Combined Profile</p>
        <h2>{{ profile.profileType.name }}</h2>
      </div>
      <p>{{ profile.profileType.description }}</p>
      <div class="tag-list">
        <span v-for="tag in profile.riskTags" :key="tag">{{ tag }}</span>
      </div>
    </section>

    <section class="advice-panel">
      <div class="section-heading compact">
        <p class="eyebrow">Personalized Feedback</p>
        <h2>三段式个性化建议</h2>
      </div>
      <div class="advice-steps">
        <article>
          <strong>问题识别</strong>
          <p>{{ profile.structuredAdvice.problem }}</p>
        </article>
        <article>
          <strong>可能影响</strong>
          <p>{{ profile.structuredAdvice.impact }}</p>
        </article>
        <article>
          <strong>行动建议</strong>
          <ol>
            <li v-for="action in profile.structuredAdvice.actions" :key="action">{{ action }}</li>
          </ol>
        </article>
      </div>
    </section>

    <section class="goal-panel">
      <div>
        <p class="eyebrow">Goal Card</p>
        <h2>{{ profile.goalCard.title }}</h2>
        <p>{{ profile.goalCard.target }}</p>
      </div>
      <div class="goal-meta">
        <span>周期：{{ profile.goalCard.cycle }}</span>
        <ul>
          <li v-for="item in profile.goalCard.checklist" :key="item">{{ item }}</li>
        </ul>
      </div>
    </section>
  </section>

  <section v-else class="empty-panel">
    <h2>暂无健康画像</h2>
    <p>请先完成健康测试，系统会自动保存最近一次测试结果并生成画像。</p>
    <RouterLink class="btn primary" to="/test">开始健康测试</RouterLink>
  </section>

  <div v-if="showTipsModal && profile" class="tips-modal-backdrop" @click.self="closeTipsModal">
    <section class="tips-modal" role="dialog" aria-modal="true" aria-labelledby="tips-title">
      <button class="tips-modal-close" type="button" aria-label="关闭小贴士" @click="closeTipsModal">
        ×
      </button>
      <p class="eyebrow">Personal Tips</p>
      <h2 id="tips-title">小贴士</h2>
      <p class="tips-modal-intro">根据你本次问卷的具体作答智能整理，优先展示最需要调整的生活习惯。</p>
      <ul class="tips-list">
        <li v-for="tip in profile.personalizedTips" :key="tip">{{ tip }}</li>
      </ul>
      <div class="tips-modal-actions">
        <button class="btn primary" type="button" @click="closeTipsModal">知道了</button>
      </div>
    </section>
  </div>
</template>

<script setup>
import * as echarts from 'echarts'
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import ScoreCard from '../components/ScoreCard.vue'
import { dimensionNames, dimensions, enrichProfile } from '../utils/score'
import { getLatestProfile } from '../utils/storage'

const profile = ref(null)
const chartRef = ref(null)
const showTipsModal = ref(false)
const tipsShownProfileIds = 'tipsShownProfileIds'
let chart = null

function getTipsProfileId() {
  return profile.value?.id ?? 'legacy-profile'
}

function readTipsShownProfileIds() {
  try {
    return JSON.parse(localStorage.getItem(tipsShownProfileIds) || '[]')
  } catch {
    return []
  }
}

function hasTipsAutoShown() {
  return readTipsShownProfileIds().includes(getTipsProfileId())
}

function markTipsAutoShown() {
  const profileId = getTipsProfileId()
  const nextIds = [...new Set([...readTipsShownProfileIds(), profileId])]
  localStorage.setItem(tipsShownProfileIds, JSON.stringify(nextIds))
}

function openTipsModal() {
  showTipsModal.value = true
}

function closeTipsModal() {
  markTipsAutoShown()
  showTipsModal.value = false
}

function renderChart() {
  if (!profile.value || !chartRef.value) return

  // 使用 ECharts 雷达图展示五个维度得分，直观体现健康画像的强弱项。
  chart = echarts.init(chartRef.value)
  chart.setOption({
    color: ['#159a86'],
    tooltip: {},
    radar: {
      radius: '68%',
      indicator: dimensions.map((dimension) => ({
        name: dimension.name,
        max: 100,
      })),
      splitLine: { lineStyle: { color: '#d5ebe6' } },
      splitArea: { areaStyle: { color: ['#f8fffc', '#eefaf6'] } },
      axisName: { color: '#285b58', fontSize: 13 },
    },
    series: [
      {
        name: '健康维度得分',
        type: 'radar',
        data: [
          {
            value: dimensions.map((dimension) => profile.value.scores[dimension.key]),
            name: '当前得分',
            areaStyle: { color: 'rgba(21, 154, 134, 0.22)' },
            lineStyle: { width: 3 },
            symbolSize: 6,
          },
        ],
      },
    ],
  })
}

function resizeChart() {
  // 浏览器尺寸变化时同步调整图表，避免响应式布局下图表被压缩或留白。
  chart?.resize()
}

onMounted(async () => {
  // 页面加载后读取最近一次画像，并补充分析、标签和目标卡等派生信息。
  profile.value = enrichProfile(getLatestProfile())
  if (profile.value && !hasTipsAutoShown()) {
    showTipsModal.value = true
  }
  await nextTick()
  renderChart()
  window.addEventListener('resize', resizeChart)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeChart)
  chart?.dispose()
})
</script>
