<template>
  <section class="hero-section">
    <div class="hero-content">
      <p class="eyebrow hero-kicker">STUDENT HEALTH PROFILE</p>
      <h1>大学生健康画像<br />自测工作台</h1>
      <p class="hero-text">
        围绕睡眠、饮食、运动、压力和体重管理建立五维健康记录，帮助学生快速完成自测、查看画像并追踪变化。
      </p>
      <div class="hero-actions">
        <RouterLink class="btn primary" to="/test">开始健康测评</RouterLink>
        <RouterLink class="btn secondary" to="/profile">查看画像报告</RouterLink>
      </div>
    </div>
    <div class="hero-panel">
      <span class="panel-label">Assessment</span>
      <div class="panel-score">5</div>
      <p>五个维度形成一份生活方式档案</p>
      <div class="mini-bars">
        <span style="height: 70%"></span>
        <span style="height: 48%"></span>
        <span style="height: 84%"></span>
        <span style="height: 62%"></span>
        <span style="height: 76%"></span>
      </div>
    </div>
  </section>

  <p class="notice">
    本平台仅用于健康习惯自测和生活方式参考，不作为医学诊断依据。
  </p>

  <section class="section-block">
    <div class="section-heading">
      <p class="eyebrow">Assessment Dimensions</p>
      <h2>五个健康评估维度</h2>
    </div>
    <div class="dimension-list">
      <HealthCard
        v-for="(dimension, index) in dimensions"
        :key="dimension.key"
        :title="dimension.name"
        :description="dimension.description"
        :number="String(index + 1).padStart(2, '0')"
      />
    </div>
  </section>

  <section class="section-block">
    <div class="section-heading">
      <p class="eyebrow">Quick Entry</p>
      <h2>操作入口</h2>
    </div>
    <div class="action-list">
      <RouterLink class="entry-item" to="/test">
        <strong>开始健康测评</strong>
        <span>填写基础信息和五维度问卷</span>
      </RouterLink>
      <RouterLink class="entry-item" to="/bmi">
        <strong>BMI 计算</strong>
        <span>输入身高体重，判断体重状态</span>
      </RouterLink>
      <RouterLink class="entry-item" to="/profile">
        <strong>查看画像报告</strong>
        <span>查看综合评分、雷达图、风险标签和目标卡</span>
      </RouterLink>
      <RouterLink class="entry-item" to="/advice">
        <strong>健康依据与建议</strong>
        <span>按维度查看生活方式建议和参考来源</span>
      </RouterLink>
      <RouterLink class="entry-item" to="/history">
        <strong>历史记录</strong>
        <span>查看本地记录和本次趋势变化</span>
      </RouterLink>
    </div>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
import HealthCard from '../components/HealthCard.vue'
import { dimensions } from '../utils/score'
</script>
