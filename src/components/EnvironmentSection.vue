<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  Landmark,
  Flower2,
  Trees,
  BookMarked,
  Sparkles,
  Leaf,
  ShieldCheck,
  Compass,
  Rotate3d,
  ZoomIn,
  ZoomOut,
  Sun,
  Sunset,
  RotateCcw,
} from 'lucide-vue-next'
import { ecoPrinciples } from '../data/pagodaData'
import { createPagoda3DViewer, PAGODA_WAYPOINTS } from '../utils/pagoda3DScene'

const iconMap = {
  compass: Compass,
  landmark: Landmark,
  sparkles: Sparkles,
  book: BookMarked,
  flower: Flower2,
  trees: Trees,
}

const mountRef = ref(null)
const activeIndex = ref(0)
const autoRotate = ref(true)
const lightingMode = ref('sunset')
const projectedPins = ref([])

let viewer = null

const activeWaypoint = computed(() => PAGODA_WAYPOINTS[activeIndex.value])

const selectWaypoint = (idx) => {
  activeIndex.value = idx
  autoRotate.value = idx === 0
  viewer?.flyToWaypoint(idx)
}

const toggleAutoRotate = () => {
  autoRotate.value = !autoRotate.value
  viewer?.setAutoRotate(autoRotate.value)
}

const toggleLighting = () => {
  lightingMode.value = lightingMode.value === 'sunset' ? 'day' : 'sunset'
  viewer?.setLightingMode(lightingMode.value)
}

const zoomIn = () => viewer?.zoomBy(0.8)
const zoomOut = () => viewer?.zoomBy(1.25)

onMounted(() => {
  if (!mountRef.value) return
  viewer = createPagoda3DViewer(mountRef.value, {
    onPinsUpdate: (pins) => {
      projectedPins.value = pins
    },
  })
})

onUnmounted(() => {
  viewer?.dispose()
  viewer = null
})
</script>

<template>
  <section id="environment" class="section section--alt env-section">
    <!-- Full-Screen Real Interactive Three.js 3D Pagoda Compound -->
    <div class="aerial-stage">
      <!-- Top HUD -->
      <div class="aerial-hud-top">
        <div class="hud-pill">
          <Rotate3d :size="15" class="hud-spin" />
          <span>អូស Mouse បង្វិល 360° • ចុច Pin ដើម្បីហោះមើល</span>
        </div>

        <!-- 3D Viewport Controls: Day/Sunset, Auto-Orbit, Zoom +/-, Reset -->
        <div class="hud-toolbar">
          <button
            type="button"
            class="tool-btn"
            :title="lightingMode === 'sunset' ? 'ប្ដូរទៅពន្លឺពេលថ្ងៃ' : 'ប្ដូរទៅពន្លឺពេលសន្ធ្យា'"
            @click="toggleLighting"
          >
            <Sun v-if="lightingMode === 'sunset'" :size="16" />
            <Sunset v-else :size="16" />
            <span>{{ lightingMode === 'sunset' ? 'ពេលថ្ងៃ' : 'ពេលសន្ធ្យា' }}</span>
          </button>

          <button
            type="button"
            class="tool-btn"
            :class="{ 'tool-btn--active': autoRotate }"
            title="បង្វិលមើល 360° ស្វ័យប្រវត្តិ"
            @click="toggleAutoRotate"
          >
            <Rotate3d :size="16" />
            <span>360°</span>
          </button>

          <button type="button" class="tool-icon-btn" aria-label="ពង្រីក" @click="zoomIn">
            <ZoomIn :size="16" />
          </button>
          <button type="button" class="tool-icon-btn" aria-label="បង្រួម" @click="zoomOut">
            <ZoomOut :size="16" />
          </button>
          <button
            type="button"
            class="tool-icon-btn"
            aria-label="ត្រឡប់មើលប្លង់រួម"
            @click="selectWaypoint(0)"
          >
            <RotateCcw :size="15" />
          </button>
        </div>
      </div>

      <!-- Interactive 3D Canvas Viewport -->
      <div class="aerial-viewport">
        <div ref="mountRef" class="canvas-host"></div>

        <!-- Real-Time Projected 3D Landmark Pins -->
        <div class="pins-layer" aria-hidden="false">
          <button
            v-for="pin in projectedPins"
            v-show="pin.visible"
            :key="pin.id"
            type="button"
            class="map-pin"
            :class="{ 'map-pin--active': activeIndex === pin.idx }"
            :style="{ transform: `translate3d(${pin.x}px, ${pin.y}px, 0) translate(-50%, -50%)` }"
            @click="selectWaypoint(pin.idx)"
          >
            <span class="pin-dot">{{ pin.idx }}</span>
            <span class="pin-label">{{ pin.label }}</span>
          </button>
        </div>
      </div>

      <!-- Bottom HUD: Floating Info Card + Waypoint Selector Pills -->
      <div class="aerial-hud-bottom">
        <transition name="card-swap" mode="out-in">
          <div :key="activeWaypoint.id" class="zone-float-card">
            <div class="zone-float-card__icon">
              <component :is="iconMap[activeWaypoint.icon]" :size="20" />
            </div>
            <div class="zone-float-card__text">
              <span class="zone-float-card__sub">{{ activeWaypoint.subtitle }}</span>
              <h3>{{ activeWaypoint.title }}</h3>
              <p>{{ activeWaypoint.description }}</p>
            </div>
          </div>
        </transition>

        <div class="waypoint-pills" role="tablist" aria-label="ជ្រើសរើសផ្នែកលើប្លង់ 3D">
          <button
            v-for="(wp, idx) in PAGODA_WAYPOINTS"
            :key="wp.id"
            type="button"
            role="tab"
            :aria-selected="activeIndex === idx"
            class="wp-pill"
            :class="{ 'wp-pill--active': activeIndex === idx }"
            @click="selectWaypoint(idx)"
          >
            <span class="wp-pill__idx">0{{ idx }}</span>
            <span>{{ wp.shortLabel }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Eco & Mindfulness Guidelines -->
    <div class="container">
      <div class="eco-box">
        <div class="eco-box__header">
          <ShieldCheck :size="22" class="eco-box__icon" />
          <div>
            <h3>គោលការណ៍រួមគ្នាថែរក្សាបរិស្ថាន និងភាពស្ងប់ស្ងាត់ក្នុងវត្ត</h3>
            <p>សូមពុទ្ធបរិស័ទ និងភ្ញៀវទេសចរមេត្តាចូលរួមអនុវត្តតាមការណែនាំខាងក្រោម</p>
          </div>
        </div>
        <ul class="eco-list">
          <li v-for="(rule, index) in ecoPrinciples" :key="index">
            <span class="eco-num">{{ index + 1 }}</span>
            <span>{{ rule }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.env-section {
  padding-top: 0;
  overflow: clip;
}

.env-section::before,
.env-section::after {
  display: none;
}

/* Full-Screen 3D Interactive Stage */
.aerial-stage {
  position: relative;
  width: 100%;
  height: min(92svh, 860px);
  min-height: 600px;
  overflow: hidden;
  background: #2b0b03;
  border-top: 1px solid rgba(255, 214, 153, 0.22);
  border-bottom: 1px solid rgba(255, 214, 153, 0.22);
  display: flex;
  flex-direction: column;
  margin-bottom: 56px;
}

/* Top HUD */
.aerial-hud-top {
  position: absolute;
  top: 22px;
  left: 26px;
  right: 26px;
  z-index: 6;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  pointer-events: none;
}

.hud-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 9999px;
  background: rgba(34, 10, 4, 0.8);
  border: 1px solid rgba(255, 224, 168, 0.3);
  color: #fff5ea;
  font-size: 0.82rem;
  font-weight: 600;
  backdrop-filter: blur(12px);
}

.hud-spin {
  color: var(--gold-300);
}

.hud-toolbar {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px;
  border-radius: 9999px;
  background: rgba(34, 10, 4, 0.82);
  border: 1px solid rgba(255, 224, 168, 0.28);
  backdrop-filter: blur(14px);
}

.tool-btn,
.tool-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: none;
  border-radius: 9999px;
  background: transparent;
  color: #fff5ea;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.tool-btn {
  padding: 7px 13px;
}

.tool-icon-btn {
  width: 32px;
  height: 32px;
}

.tool-btn:hover,
.tool-icon-btn:hover {
  background: rgba(255, 255, 255, 0.14);
}

.tool-btn--active {
  background: #ffffff;
  color: #170602;
}

/* 3D Canvas Host */
.aerial-viewport {
  position: relative;
  flex: 1;
  overflow: hidden;
}

.canvas-host {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  touch-action: pan-y;
}

.pins-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 4;
  overflow: hidden;
}

/* Projected 3D Building Pins */
.map-pin {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  will-change: transform;
}

.pin-dot {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--robe-700), var(--robe-500));
  border: 2px solid #ffffff;
  color: #ffffff;
  font-size: 0.76rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(24, 8, 3, 0.45);
  transition: transform 0.22s ease, background 0.22s ease;
}

.map-pin:hover .pin-dot,
.map-pin--active .pin-dot {
  transform: scale(1.16);
  background: linear-gradient(135deg, #f78a1e, #c73e08);
}

.pin-label {
  padding: 4px 10px;
  border-radius: 9999px;
  background: rgba(28, 9, 4, 0.82);
  border: 1px solid rgba(255, 224, 168, 0.35);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
  backdrop-filter: blur(8px);
  transition: background-color 0.22s ease, color 0.22s ease;
}

.map-pin--active .pin-label {
  background: #ffffff;
  color: #170602;
  border-color: #ffffff;
}

/* Bottom HUD */
.aerial-hud-bottom {
  position: absolute;
  left: 26px;
  right: 26px;
  bottom: 26px;
  z-index: 6;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  pointer-events: none;
}

.zone-float-card {
  pointer-events: auto;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  max-width: 460px;
  padding: 16px 20px;
  border-radius: 20px;
  background: rgba(28, 9, 4, 0.88);
  backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 208, 138, 0.28);
  box-shadow: 0 16px 38px rgba(10, 3, 1, 0.45);
}

.zone-float-card__icon {
  width: 42px;
  height: 42px;
  border-radius: 13px;
  background: linear-gradient(135deg, var(--robe-700), var(--robe-500));
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.zone-float-card__sub {
  display: block;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--gold-300);
  margin-bottom: 2px;
}

.zone-float-card__text h3 {
  font-family: var(--font-heading);
  font-size: 1.08rem;
  color: #ffffff;
  line-height: 1.4;
  margin-bottom: 4px;
}

.zone-float-card__text p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.65;
}

/* Waypoint Pills (lifted cleanly above floating audio pill) */
.waypoint-pills {
  pointer-events: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 6px;
  border-radius: 9999px;
  background: rgba(24, 10, 4, 0.86);
  border: 1px solid rgba(255, 224, 168, 0.28);
  backdrop-filter: blur(14px);
  margin-bottom: 54px;
}

.wp-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 12px;
  border-radius: 9999px;
  border: none;
  background: transparent;
  color: rgba(255, 244, 235, 0.86);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.wp-pill:hover,
.wp-pill--active {
  background: #ffffff;
  color: #140602;
}

.wp-pill__idx {
  font-size: 0.68rem;
  opacity: 0.7;
}

.card-swap-enter-active,
.card-swap-leave-active {
  transition: opacity 0.24s ease, transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}

.card-swap-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.card-swap-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* Eco Guidelines Card */
.eco-box {
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-left: 5px solid var(--robe-500);
  border-radius: var(--radius-md);
  padding: 28px;
  box-shadow: var(--shadow-sm);
}

.eco-box__header {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 20px;
}

.eco-box__icon {
  color: var(--gold-400);
  flex-shrink: 0;
  margin-top: 3px;
}

.eco-box__header h3 {
  font-family: var(--font-heading);
  font-size: 1.18rem;
  color: #ffffff;
  margin-bottom: 4px;
}

.eco-box__header p {
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.eco-list {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px 24px;
}

.eco-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 0.94rem;
  color: var(--text-primary);
}

.eco-num {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: rgba(232, 99, 10, 0.24);
  color: var(--gold-300);
  font-weight: 700;
  font-size: 0.84rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
}

@media (max-width: 960px) {
  .aerial-stage {
    height: auto;
    min-height: 0;
  }

  .aerial-hud-top {
    top: 14px;
    left: 14px;
    right: 14px;
  }

  .aerial-viewport {
    height: 54vh;
    min-height: 340px;
  }

  .aerial-hud-bottom {
    position: relative;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 16px;
    background: #360d03;
    pointer-events: auto;
    flex-direction: column;
    align-items: stretch;
  }

  .zone-float-card {
    max-width: 100%;
    padding: 14px 16px;
  }

  .waypoint-pills {
    width: 100%;
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
    margin-bottom: 0;
    padding: 6px;
  }

  .waypoint-pills::-webkit-scrollbar {
    display: none;
  }

  .wp-pill {
    flex-shrink: 0;
    white-space: nowrap;
  }

  .pin-label {
    display: none;
  }
}

@media (max-width: 680px) {
  .aerial-hud-top {
    justify-content: center;
  }

  .aerial-hud-top .hud-pill {
    display: none;
  }

  .hud-toolbar {
    max-width: 100%;
    flex-wrap: wrap;
    justify-content: center;
  }

  .aerial-viewport {
    height: 46vh;
    min-height: 300px;
  }

  .eco-box {
    padding: 20px 18px;
  }

  .eco-list {
    grid-template-columns: 1fr;
  }
}
</style>
