<template>
  <article class="score-card score-meter">
    <div class="score-meter-main">
      <span>{{ label }}</span>
      <strong>{{ score }}</strong>
      <small>分</small>
    </div>
    <div class="score-track" aria-hidden="true">
      <span :style="{ width: meterWidth }"></span>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  score: { type: Number, required: true },
})

const meterWidth = computed(() => `${Math.min(100, Math.max(0, props.score))}%`)
</script>
