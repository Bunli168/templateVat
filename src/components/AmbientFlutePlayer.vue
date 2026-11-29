<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Volume2, VolumeX, Music } from 'lucide-vue-next'
import { khloyPlayer } from '../utils/khloyAudio'

const isPlaying = ref(false)
const userMuted = ref(false)
const volume = ref(42)
const showControls = ref(false)

const tryStartAudio = async () => {
  if (userMuted.value || isPlaying.value) return
  const started = await khloyPlayer.start()
  if (started) {
    isPlaying.value = true
    removeUnlockListeners()
  }
}

const handleFirstGesture = () => {
  tryStartAudio()
}

const addUnlockListeners = () => {
  window.addEventListener('pointerdown', handleFirstGesture, { passive: true })
  window.addEventListener('keydown', handleFirstGesture, { passive: true })
}

const removeUnlockListeners = () => {
  window.removeEventListener('pointerdown', handleFirstGesture)
  window.removeEventListener('keydown', handleFirstGesture)
}

const toggleAudio = async () => {
  if (isPlaying.value) {
    userMuted.value = true
    khloyPlayer.stop()
    isPlaying.value = false
    removeUnlockListeners()
  } else {
    userMuted.value = false
    const started = await khloyPlayer.start()
    isPlaying.value = started
  }
}

const onVolumeChange = (e) => {
  const val = Number(e.target.value)
  volume.value = val
  khloyPlayer.setVolume(val / 100)
  if (val > 0 && !isPlaying.value && !userMuted.value) {
    toggleAudio()
  }
}

onMounted(() => {
  // Attempt immediate playback; if browser blocks autoplay, unlock seamlessly on first user gesture
  tryStartAudio()
  addUnlockListeners()
})

onUnmounted(() => {
  removeUnlockListeners()
  khloyPlayer.stop()
})
</script>

<template>
  <div
    class="flute-widget"
    @mouseenter="showControls = true"
    @mouseleave="showControls = false"
  >
    <!-- Subtle Volume Slider on Hover -->
    <transition name="vol-slide">
      <div v-if="showControls && isPlaying" class="flute-volume">
        <input
          type="range"
          min="0"
          max="100"
          :value="volume"
          aria-label="កម្រិតសំឡេងខ្លុយ"
          class="vol-slider"
          @input="onVolumeChange"
        />
      </div>
    </transition>

    <!-- Floating Capsule Button -->
    <button
      type="button"
      class="flute-pill"
      :class="{ 'flute-pill--playing': isPlaying }"
      :aria-label="isPlaying ? 'បិទសំឡេងខ្លុយ' : 'បើកសំឡេងខ្លុយ'"
      @click="toggleAudio"
    >
      <span class="flute-icon">
        <Volume2 v-if="isPlaying" :size="16" />
        <VolumeX v-else-if="userMuted" :size="16" />
        <Music v-else :size="16" />
      </span>

      <span class="flute-label">
        <template v-if="isPlaying">សំឡេងខ្លុយគ្រីស្នា</template>
        <template v-else-if="userMuted">បានបិទសំឡេង</template>
        <template v-else>ចុចស្ដាប់សំឡេងខ្លុយគ្រីស្នា</template>
      </span>

      <!-- Animated Calm Sound Waves -->
      <span v-if="isPlaying" class="wave-bars" aria-hidden="true">
        <span class="bar bar--1"></span>
        <span class="bar bar--2"></span>
        <span class="bar bar--3"></span>
      </span>
    </button>
  </div>
</template>

<style scoped>
.flute-widget {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 180;
  display: flex;
  align-items: center;
  gap: 8px;
}

.flute-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 9px 16px 9px 10px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 214, 153, 0.32);
  background: rgba(94, 25, 7, 0.9);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  color: #ffffff;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 12px 30px rgba(10, 2, 0, 0.42);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
}

.flute-pill:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 36px rgba(10, 2, 0, 0.55);
  border-color: rgba(255, 208, 138, 0.55);
}

.flute-icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--robe-700), var(--robe-500));
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.flute-pill--playing .flute-icon {
  animation: softGlow 3s ease-in-out infinite;
}

@keyframes softGlow {
  0%,
  100% {
    box-shadow: 0 0 0 0 rgba(232, 99, 10, 0.45);
  }
  50% {
    box-shadow: 0 0 0 7px rgba(232, 99, 10, 0);
  }
}

.flute-label {
  white-space: nowrap;
}

/* Calm Equalizer Bars */
.wave-bars {
  display: inline-flex;
  align-items: flex-end;
  gap: 2.5px;
  height: 14px;
  padding-left: 2px;
}

.bar {
  width: 2.5px;
  border-radius: 9999px;
  background: var(--gold-300);
  animation: wave 1.4s ease-in-out infinite;
}

.bar--1 {
  height: 6px;
  animation-delay: 0s;
}

.bar--2 {
  height: 13px;
  animation-delay: 0.25s;
}

.bar--3 {
  height: 8px;
  animation-delay: 0.5s;
}

@keyframes wave {
  0%,
  100% {
    transform: scaleY(0.45);
  }
  50% {
    transform: scaleY(1);
  }
}

/* Volume Pill */
.flute-volume {
  display: flex;
  align-items: center;
  padding: 10px 14px;
  border-radius: 9999px;
  background: rgba(34, 10, 4, 0.92);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 208, 138, 0.24);
  box-shadow: 0 10px 26px rgba(10, 2, 0, 0.4);
}

.vol-slider {
  width: 78px;
  accent-color: var(--robe-600);
  cursor: pointer;
}

.vol-slide-enter-active,
.vol-slide-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.vol-slide-enter-from,
.vol-slide-leave-to {
  opacity: 0;
  transform: translateX(8px);
}

@media (max-width: 600px) {
  .flute-widget {
    right: 12px;
    bottom: 12px;
  }

  .flute-pill {
    padding: 6px;
    gap: 6px;
  }

  .flute-label {
    display: none;
  }

  .wave-bars {
    padding-right: 6px;
  }

  .flute-volume {
    display: none;
  }

  .flute-pill {
    padding: 7px 12px 7px 7px;
    font-size: 0.76rem;
    gap: 8px;
  }

  .flute-icon {
    width: 28px;
    height: 28px;
  }
}
</style>
