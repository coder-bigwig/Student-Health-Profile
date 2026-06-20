<template>
  <section class="page-title">
    <p class="eyebrow">Health Advice</p>
    <h1>健康知识科普</h1>
    <p>按五个维度整理大学生日常生活中容易执行的健康建议。</p>
  </section>

  <p class="notice">
    本平台仅用于健康习惯自测和生活方式参考，不作为医学诊断依据。
  </p>

  <section class="advice-grid">
    <article v-for="item in adviceList" :key="item.key" class="advice-card">
      <p class="eyebrow">{{ item.subtitle }}</p>
      <h2>{{ item.title }}</h2>
      <ul>
        <li v-for="advice in item.items" :key="advice">{{ advice }}</li>
      </ul>
    </article>
  </section>

  <section class="section-block">
    <div class="section-heading">
      <p class="eyebrow">Evidence Sources</p>
      <h2>参考依据说明</h2>
    </div>
    <div class="evidence-grid">
      <article v-for="dimension in dimensions" :key="dimension.key" class="evidence-card">
        <p class="eyebrow">{{ dimension.name }}</p>
        <h3>{{ evidenceMap[dimension.key].title }}</h3>
        <p>{{ evidenceMap[dimension.key].summary }}</p>
        <a :href="evidenceMap[dimension.key].url" target="_blank" rel="noreferrer">
          查看来源
        </a>
      </article>
    </div>
  </section>
</template>

<script setup>
import { dimensions, evidenceMap } from '../utils/score'

const adviceList = [
  {
    key: 'sleep',
    title: '睡眠建议',
    subtitle: 'Sleep',
    items: ['尽量保持固定入睡和起床时间。', '睡前减少长时间刷手机、打游戏或看剧。', '午休控制在 20 到 30 分钟，避免影响夜间睡眠。'],
  },
  {
    key: 'diet',
    title: '饮食建议',
    subtitle: 'Diet',
    items: ['尽量按时吃早餐，避免空腹上课。', '每餐搭配主食、蔬菜和优质蛋白。', '减少奶茶、含糖饮料、油炸食品和夜宵频率。'],
  },
  {
    key: 'exercise',
    title: '运动建议',
    subtitle: 'Exercise',
    items: ['每周安排 3 次左右中等强度运动。', '学习 1 到 2 小时后起身活动 5 分钟。', '优先选择容易坚持的运动，如快走、慢跑、球类或跳操。'],
  },
  {
    key: 'stress',
    title: '心理压力管理建议',
    subtitle: 'Stress',
    items: ['把任务拆成小目标，减少拖延带来的压力。', '保留固定放松时间，如散步、听音乐或深呼吸。', '压力持续较大时，主动和同学、老师、家人或学校心理中心沟通。'],
  },
  {
    key: 'weight',
    title: '体重管理建议',
    subtitle: 'Weight',
    items: ['定期记录身高体重，了解 BMI 变化。', '通过规律饮食和运动管理体重，避免极端节食。', '关注体能、精神状态和作息，不只关注体重数字。'],
  },
]
</script>
