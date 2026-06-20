<template>
  <div class="app-shell" :class="{ 'is-nav-collapsed': isNavCollapsed }">
    <NavBar @collapse-change="isNavCollapsed = $event" />
    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'

const isNavCollapsed = ref(false)
</script>
