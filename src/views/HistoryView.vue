<template>
  <section class="page-title">
    <p class="eyebrow">LocalStorage Records</p>
    <h1>历史记录</h1>
    <p>本页面展示缓存在浏览器 localStorage 中的测试记录和最近一次 BMI 结果。</p>
  </section>

  <div class="history-toolbar">
    <div>
      <strong>共 {{ records.length }} 条测试记录</strong>
      <span v-if="latestBmi">最近 BMI：{{ latestBmi.bmi }}（{{ latestBmi.category }}）</span>
    </div>
    <button class="btn danger" type="button" :disabled="!records.length" @click="clearRecords">
      清空记录
    </button>
  </div>

  <section v-if="trend" class="trend-panel">
    <div class="section-heading compact">
      <p class="eyebrow">Trend Feedback</p>
      <h2>与上次结果对比</h2>
    </div>
    <p>{{ trend.summary }}</p>
    <div class="trend-grid">
      <span class="trend-item" :class="trend.total.status">
        综合评分：{{ trend.total.label }}
      </span>
      <span
        v-for="dimension in dimensions"
        :key="dimension.key"
        class="trend-item"
        :class="trend.dimensions[dimension.key].status"
      >
        {{ dimension.name }}：{{ trend.dimensions[dimension.key].label }}
      </span>
    </div>
  </section>

  <section v-if="records.length" class="history-list">
    <article v-for="record in records" :key="record.id" class="history-card">
      <div class="history-card-header">
        <div>
          <p class="eyebrow">{{ record.createdAt }}</p>
          <h2>{{ record.level }}</h2>
        </div>
        <strong>{{ record.totalScore }} 分</strong>
      </div>

      <div class="history-score-grid">
        <span v-for="dimension in dimensions" :key="dimension.key">
          {{ dimension.name }}：{{ record.scores[dimension.key] }} 分
        </span>
      </div>

      <p>
        BMI 结果：{{ record.bmiResult.bmi }}，体重状态为 {{ record.bmiResult.category }}。
      </p>
    </article>
  </section>

  <section v-else class="empty-panel">
    <h2>暂无历史记录</h2>
    <p>完成健康测试后，结果会自动保存到 localStorage，并显示在这里。</p>
    <RouterLink class="btn primary" to="/test">开始健康测试</RouterLink>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { calculateTrend, dimensions, enrichProfile } from '../utils/score'
import { clearHistoryRecords, getHistoryRecords, getLatestBmi } from '../utils/storage'

const records = ref(getHistoryRecords().map((record) => enrichProfile(record)))
const latestBmi = ref(getLatestBmi())
// 使用最近两次测试记录计算趋势，帮助用户观察健康习惯变化。
const trend = computed(() => calculateTrend(records.value[0], records.value[1]))

function clearRecords() {
  // 清空按钮会同步清除缓存和当前页面列表。
  clearHistoryRecords()
  records.value = []
}
</script>
