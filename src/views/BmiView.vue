<template>
  <section class="page-title">
    <p class="eyebrow">BMI Calculator</p>
    <h1>BMI 计算</h1>
    <p>BMI 可作为体重管理维度的参考指标，结果会保存到本地缓存。</p>
  </section>

  <p class="notice">
    本平台仅用于健康习惯自测和生活方式参考，不作为医学诊断依据。
  </p>

  <section class="two-column">
    <form class="form-card" @submit.prevent="saveResult">
      <div class="section-heading compact">
        <p class="eyebrow">Input</p>
        <h2>输入身高和体重</h2>
      </div>
      <div class="form-grid single">
        <label>
          身高 cm
          <input v-model.number="height" type="number" min="120" max="230" placeholder="例如：170" />
        </label>
        <label>
          体重 kg
          <input v-model.number="weight" type="number" min="30" max="200" placeholder="例如：60" />
        </label>
      </div>
      <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
      <button class="btn primary full bmi-submit" type="submit">保存 BMI 结果</button>
    </form>

    <aside class="result-panel">
      <template v-if="bmiResult">
        <p class="eyebrow">Result</p>
        <div class="bmi-number">{{ bmiResult.bmi }}</div>
        <h2>{{ bmiResult.category }}</h2>
        <p>{{ bmiResult.advice }}</p>
        <div class="status-line">
          <span>体重管理关联</span>
          <strong>建议结合问卷中的体重管理维度一起查看</strong>
        </div>
      </template>
      <template v-else>
        <p class="empty-state">输入身高和体重后，将自动显示 BMI 数值、体重分类和建议。</p>
      </template>
    </aside>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { calculateBmi, formatDate } from '../utils/score'
import { saveLatestBmi } from '../utils/storage'

const height = ref('')
const weight = ref('')
const errorMessage = ref('')

const isValid = computed(
  () => height.value >= 120 && height.value <= 230 && weight.value >= 30 && weight.value <= 200,
)

// 输入合法时即时计算 BMI，输入不完整时保持空状态。
const bmiResult = computed(() => (isValid.value ? calculateBmi(height.value, weight.value) : null))

function saveResult() {
  // 保存前再次校验，防止不合理身高体重写入本地缓存。
  if (!isValid.value) {
    errorMessage.value = '请输入合理的身高和体重后再保存。'
    return
  }

  errorMessage.value = ''
  saveLatestBmi({
    createdAt: formatDate(),
    height: Number(height.value),
    weight: Number(weight.value),
    ...bmiResult.value,
  })
}
</script>
