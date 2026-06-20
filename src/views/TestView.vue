<template>
  <section class="page-title">
    <p class="eyebrow">Health Questionnaire</p>
    <h1>健康问卷测试</h1>
    <p>请根据最近两周的实际生活习惯作答，系统会自动计算五个维度得分。</p>
  </section>

  <p class="notice">
    本平台仅用于健康习惯自测和生活方式参考，不作为医学诊断依据。
  </p>

  <form class="form-layout" @submit.prevent="submitTest">
    <section class="form-card">
      <div class="section-heading compact">
        <p class="eyebrow">Basic Information</p>
        <h2>健康信息填写</h2>
      </div>
      <div class="form-grid">
        <label>
          年龄
          <input v-model.number="userInfo.age" type="number" min="16" max="35" placeholder="例如：20" />
        </label>
        <label>
          性别
          <select v-model="userInfo.gender">
            <option value="">请选择</option>
            <option value="男">男</option>
            <option value="女">女</option>
            <option value="其他">其他</option>
          </select>
        </label>
        <label>
          身高 cm
          <input v-model.number="userInfo.height" type="number" min="120" max="230" placeholder="例如：170" />
        </label>
        <label>
          体重 kg
          <input v-model.number="userInfo.weight" type="number" min="30" max="200" placeholder="例如：60" />
        </label>
      </div>
    </section>

    <section
      v-for="dimension in dimensions"
      :key="dimension.key"
      class="question-group"
    >
      <div class="group-header">
        <div>
          <p class="eyebrow">{{ dimension.description }}</p>
          <h2>{{ dimension.name }}维度</h2>
        </div>
        <span>{{ dimensionQuestions(dimension.key).length }} 题</span>
      </div>

      <article class="evidence-note">
        <strong>评估依据：{{ evidenceMap[dimension.key].title }}</strong>
        <p>{{ evidenceMap[dimension.key].summary }}</p>
        <a :href="evidenceMap[dimension.key].url" target="_blank" rel="noreferrer">
          查看参考来源
        </a>
      </article>

      <article
        v-for="question in dimensionQuestions(dimension.key)"
        :key="question.id"
        class="question-card"
      >
        <h3>{{ question.title }}</h3>
        <div class="option-list">
          <label
            v-for="option in question.options"
            :key="option.label"
            class="option-item"
            :class="{ selected: answers[question.id] === option.value }"
          >
            <input
              v-model.number="answers[question.id]"
              type="radio"
              :name="question.id"
              :value="option.value"
            />
            <span>{{ option.label }}</span>
          </label>
        </div>
      </article>
    </section>

    <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>

    <div class="sticky-submit">
      <span>已完成 {{ answeredCount }} / {{ questions.length }} 题</span>
      <button class="btn primary" type="submit">提交并生成健康画像</button>
    </div>
  </form>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { calculateQuestionnaireResult, dimensions, evidenceMap, questions } from '../utils/score'
import { addHistoryRecord, saveLatestProfile } from '../utils/storage'

const router = useRouter()
const errorMessage = ref('')
const userInfo = reactive({
  age: '',
  gender: '',
  height: '',
  weight: '',
})
const answers = reactive({})

// 实时统计已答题数量，用于底部提交栏提示完成进度。
const answeredCount = computed(
  () => questions.filter((question) => answers[question.id] !== undefined).length,
)

function dimensionQuestions(key) {
  return questions.filter((question) => question.dimension === key)
}

function validateForm() {
  // 先校验基础信息和问卷完整性，避免生成无效健康画像。
  if (!userInfo.age || userInfo.age < 16 || userInfo.age > 35) return '请输入 16 到 35 之间的年龄。'
  if (!userInfo.gender) return '请选择性别。'
  if (!userInfo.height || userInfo.height < 120 || userInfo.height > 230) return '请输入合理的身高。'
  if (!userInfo.weight || userInfo.weight < 30 || userInfo.weight > 200) return '请输入合理的体重。'
  if (answeredCount.value < questions.length) return '请完成所有问卷题目后再提交。'
  return ''
}

function submitTest() {
  errorMessage.value = validateForm()
  if (errorMessage.value) return

  // 计算结果同时保存为最近画像和历史记录，随后跳转到报告页查看结果。
  const result = calculateQuestionnaireResult(userInfo, answers)
  saveLatestProfile(result)
  addHistoryRecord(result)
  router.push('/profile')
}
</script>
