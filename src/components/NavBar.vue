<template>
  <aside class="side-nav" :class="{ collapsed: isCollapsed }">
    <div class="nav-head">
      <RouterLink class="brand" to="/" title="健康画像 学生自测工作台">
        <span class="brand-mark">HP</span>
        <span class="brand-text">
          <strong>健康画像</strong>
          <small>学生自测工作台</small>
        </span>
      </RouterLink>

      <button
        class="nav-toggle"
        type="button"
        :aria-label="isCollapsed ? '展开侧边栏' : '折叠侧边栏'"
        :aria-pressed="isCollapsed"
        @click="toggleNav"
      >
        <span>{{ isCollapsed ? '›' : '‹' }}</span>
      </button>
    </div>

    <nav class="nav-section" aria-label="主导航">
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        :title="item.label"
      >
        <span class="nav-icon">{{ item.icon }}</span>
        <span class="nav-label">{{ item.label }}</span>
      </RouterLink>
    </nav>
  </aside>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const STORAGE_KEY = 'health_nav_collapsed'
const emit = defineEmits(['collapse-change'])
const isCollapsed = ref(false)

// 导航项集中维护，便于侧边栏和报告中说明页面结构。
const navItems = [
  { to: '/', label: '总览', icon: '总' },
  { to: '/test', label: '健康测评', icon: '测' },
  { to: '/bmi', label: 'BMI 计算', icon: 'BMI' },
  { to: '/profile', label: '画像报告', icon: '像' },
  { to: '/advice', label: '健康建议', icon: '建' },
  { to: '/history', label: '记录追踪', icon: '记' },
]

function persistState() {
  // 折叠状态写入 localStorage，下次进入页面时保留用户习惯。
  localStorage.setItem(STORAGE_KEY, isCollapsed.value ? '1' : '0')
  emit('collapse-change', isCollapsed.value)
}

function toggleNav() {
  isCollapsed.value = !isCollapsed.value
  persistState()
}

onMounted(() => {
  // 初始化时读取缓存，并把状态同步给 App 调整主内容宽度。
  isCollapsed.value = localStorage.getItem(STORAGE_KEY) === '1'
  emit('collapse-change', isCollapsed.value)
})
</script>
