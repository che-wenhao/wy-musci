<template>
  <div class="home">
    <Head />
    <RouterView />
    
  </div>
</template>

<script setup lang="ts">
import Head from '@/views/Head.vue'
// import MusicHall from '@/views/MusicHall.vue'
</script>
<style scoped>
.home {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f5f7fb;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue',
    Arial, 'Noto Sans', sans-serif;
}
</style>