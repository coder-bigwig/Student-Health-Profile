<template>
  <article class="health-card">
    <span class="dimension-accent"></span>
    <div class="card-topline">
      <span class="card-tag">{{ tag }}</span>
      <span class="card-number">{{ number }}</span>
    </div>
    <div class="health-card-body">
      <h3>{{ title }}</h3>
      <p>{{ description }}</p>
    </div>
  </article>
</template>

<script setup>
defineProps({
  title: { type: String, required: true },
  description: { type: String, required: true },
  tag: { type: String, default: '健康维度' },
  number: { type: String, default: '' },
})
</script>
