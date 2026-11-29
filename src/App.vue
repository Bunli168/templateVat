<script setup>
import { RouterView } from 'vue-router'
import Navbar from './components/Navbar.vue'
import ContactFooter from './components/ContactFooter.vue'
import AmbientFlutePlayer from './components/AmbientFlutePlayer.vue'
</script>

<template>
  <div class="page-shell">
    <Navbar />
    <main>
      <RouterView v-slot="{ Component, route }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" :key="route.path" />
        </transition>
      </RouterView>
    </main>
    <ContactFooter />
    <AmbientFlutePlayer />
  </div>
</template>

<style scoped>
.page-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}

.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.24s ease, transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.page-fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
