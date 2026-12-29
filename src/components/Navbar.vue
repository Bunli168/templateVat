<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X, ArrowUpRight, Globe } from 'lucide-vue-next'
import { pagodaInfo, navLinks } from '../data/pagodaData'
import { useI18n } from '../composables/useI18n'

const route = useRoute()
const { locale, toggleLocale, t } = useI18n()
const isScrolled = ref(false)
const mobileOpen = ref(false)

const trackRef = ref(null)
const linkRefs = ref([])
const indicatorStyle = ref({
  width: '0px',
  transform: 'translate3d(0px, 0, 0)',
  opacity: 0,
})

const isActivePath = (path) => route.path === path

const updateIndicator = () => {
  const idx = navLinks.findIndex((l) => l.to === route.path)
  if (idx === -1) {
    indicatorStyle.value = {
      ...indicatorStyle.value,
      opacity: 0,
    }
    return
  }
  const rawEl = linkRefs.value[idx]
  const el = rawEl?.$el || rawEl
  if (!el) return
  indicatorStyle.value = {
    width: `${el.offsetWidth}px`,
    transform: `translate3d(${el.offsetLeft}px, 0, 0)`,
    opacity: 1,
  }
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 28
}

const closeMobile = () => {
  mobileOpen.value = false
}

watch(
  [() => route.path, locale],
  () => {
    closeMobile()
    nextTick(() => {
      updateIndicator()
      setTimeout(updateIndicator, 60)
    })
  }
)

let resizeObserver = null

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  handleScroll()
  nextTick(updateIndicator)

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => nextTick(updateIndicator))
  }
  if (trackRef.value) {
    resizeObserver = new ResizeObserver(() => updateIndicator())
    resizeObserver.observe(trackRef.value)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  resizeObserver?.disconnect()
})
</script>

<template>
  <header class="nav-wrapper" :class="{ 'nav-wrapper--scrolled': isScrolled }">
    <div class="nav-capsule">
      <!-- Brand -->
      <RouterLink to="/" class="brand" @click="closeMobile">
        <span class="brand__emblem" aria-hidden="true">
          <img src="/images/wat-logo.png" alt="" class="brand__logo" width="44" height="44" />
        </span>
        <span class="brand__name">{{ t(pagodaInfo.name, 'Watt Mahasanghadhipati') }}</span>
      </RouterLink>

      <!-- Segmented Pill Nav Track with Spring-Sliding Active Pill -->
      <nav ref="trackRef" class="nav-track" aria-label="ម៉ឺនុយចម្បង">
        <span class="nav-indicator" :style="indicatorStyle" aria-hidden="true"></span>
        <RouterLink
          v-for="(link, idx) in navLinks"
          :key="link.id"
          :ref="(el) => { if (el) linkRefs[idx] = el }"
          :to="link.to"
          class="nav-item"
          :class="{ 'nav-item--active': isActivePath(link.to) }"
        >
          {{ t(link.label, link.labelEn) }}
        </RouterLink>
      </nav>

      <!-- Language Switcher + Donate Action Button -->
      <div class="nav-right">
        <button
          type="button"
          class="lang-btn"
          :aria-label="locale === 'km' ? 'Switch to English' : 'ប្ដូរទៅភាសាខ្មែរ'"
          @click="toggleLocale"
        >
          <Globe :size="14" />
          <span>{{ locale === 'km' ? 'EN' : 'ខ្មែរ' }}</span>
        </button>

        <RouterLink to="/donate" class="nav-cta">
          <span>{{ t('ឧបត្ថម្ភវត្ត', 'Donate') }}</span>
          <span class="nav-cta__circle" aria-hidden="true">
            <ArrowUpRight :size="14" />
          </span>
        </RouterLink>

        <button
          type="button"
          class="menu-toggle"
          :aria-expanded="mobileOpen"
          aria-label="បើក ឬបិទម៉ឺនុយ"
          @click="mobileOpen = !mobileOpen"
        >
          <X v-if="mobileOpen" :size="20" />
          <Menu v-else :size="20" />
        </button>
      </div>
    </div>

    <!-- Floating Mobile Menu Card -->
    <transition name="drop-fade">
      <div v-if="mobileOpen" class="mobile-card">
        <nav class="mobile-nav" aria-label="ម៉ឺនុយទូរស័ព្ទ">
          <RouterLink
            v-for="link in navLinks"
            :key="link.id"
            :to="link.to"
            class="mobile-nav__link"
            :class="{ 'mobile-nav__link--active': isActivePath(link.to) }"
            @click="closeMobile"
          >
            {{ t(link.label, link.labelEn) }}
          </RouterLink>
          <RouterLink to="/donate" class="nav-cta mobile-nav__cta" @click="closeMobile">
            <span>{{ t('ចូលរួមឧបត្ថម្ភកសាងវត្តថ្មី', 'Support New Temple Fund') }}</span>
            <span class="nav-cta__circle" aria-hidden="true">
              <ArrowUpRight :size="14" />
            </span>
          </RouterLink>
        </nav>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.nav-wrapper {
  position: fixed;
  top: 0;
  inset-inline: 0;
  z-index: 100;
  padding: 16px 20px 0;
  pointer-events: none;
  transition: padding 0.25s ease;
}

.nav-wrapper--scrolled {
  padding-top: 12px;
}

/* Floating Capsule Island — Warm Monk-Robe Crimson Glass */
.nav-capsule {
  pointer-events: auto;
  max-width: 1320px;
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 7px 8px 7px 14px;
  border-radius: 9999px;
  background: rgba(94, 25, 7, 0.8);
  backdrop-filter: blur(22px) saturate(160%);
  -webkit-backdrop-filter: blur(22px) saturate(160%);
  border: 1px solid rgba(255, 214, 153, 0.28);
  box-shadow:
    0 14px 38px rgba(45, 10, 2, 0.32),
    inset 0 1px 0 rgba(255, 232, 200, 0.16);
  transition: background-color 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.nav-wrapper--scrolled .nav-capsule {
  background: rgba(82, 21, 6, 0.92);
  border-color: rgba(255, 214, 153, 0.34);
  box-shadow:
    0 16px 42px rgba(40, 8, 2, 0.4),
    inset 0 1px 0 rgba(255, 232, 200, 0.18);
}

/* Brand */
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding-right: 6px;
  flex-shrink: 0;
}

.brand__emblem {
  width: 44px;
  height: 44px;
  border-radius: 0;
  background: transparent;
  padding: 0;
  box-shadow: none;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: transform 0.22s ease;
}

.brand__logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 2px 8px rgba(0, 0, 0, 0.45));
}

.brand:hover .brand__emblem {
  transform: scale(1.06);
}

.brand__name {
  font-family: var(--font-heading);
  font-size: 1.06rem;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Segmented Pill Track with Animated Sliding Pill */
.nav-track {
  position: relative;
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 4px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 208, 138, 0.12);
}

.nav-indicator {
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 0;
  border-radius: 9999px;
  background: linear-gradient(135deg, var(--robe-700), var(--robe-500));
  box-shadow:
    0 4px 16px rgba(232, 99, 10, 0.48),
    inset 0 1px 0 rgba(255, 232, 200, 0.28);
  pointer-events: none;
  z-index: 0;
  will-change: transform, width;
  transition:
    transform 0.46s cubic-bezier(0.34, 1.32, 0.64, 1),
    width 0.38s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.2s ease;
}

.nav-item {
  position: relative;
  z-index: 1;
  padding: 7px 14px;
  border-radius: 9999px;
  font-size: 0.88rem;
  font-weight: 500;
  color: rgba(255, 240, 224, 0.82);
  white-space: nowrap;
  transition: color 0.24s ease, transform 0.18s ease;
}

.nav-item:hover {
  color: #ffffff;
}

.nav-item:active {
  transform: scale(0.96);
}

.nav-item--active {
  color: #ffffff;
  font-weight: 600;
}

/* Right Action Pill + Language Switcher */
.nav-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.lang-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 7px 11px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: rgba(255, 255, 255, 0.08);
  color: #fff3e3;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.lang-btn:hover {
  background: #ffffff;
  border-color: #ffffff;
  color: #170602;
}

.nav-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 6px 6px 6px 16px;
  border-radius: 9999px;
  background: linear-gradient(135deg, var(--robe-800) 0%, var(--robe-600) 60%, var(--robe-500) 100%);
  color: #ffffff;
  font-size: 0.86rem;
  font-weight: 600;
  box-shadow: 0 6px 16px rgba(155, 43, 7, 0.28);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.nav-cta:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 22px rgba(199, 62, 8, 0.36);
  filter: brightness(1.05);
}

.nav-cta__circle {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #ffffff;
  color: var(--robe-700);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.22s ease;
}

.nav-cta:hover .nav-cta__circle {
  transform: translate(1px, -1px) rotate(12deg);
}

/* Mobile Toggle */
.menu-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(255, 208, 138, 0.26);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.menu-toggle:hover {
  background: var(--robe-700);
}

/* Floating Mobile Dropdown Card */
.mobile-card {
  pointer-events: auto;
  max-width: 1240px;
  margin: 10px auto 0;
  padding: 14px;
  border-radius: 22px;
  background: rgba(34, 10, 4, 0.96);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 208, 138, 0.24);
  box-shadow: 0 20px 44px rgba(10, 2, 0, 0.45);
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mobile-nav__link {
  padding: 11px 16px;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 500;
  color: rgba(255, 240, 224, 0.88);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.mobile-nav__link:hover,
.mobile-nav__link--active {
  background: rgba(232, 99, 10, 0.22);
  color: #ffd08a;
  font-weight: 600;
}

.mobile-nav__cta {
  margin-top: 8px;
  padding: 9px 9px 9px 18px;
  width: 100%;
  justify-content: space-between;
}

.drop-fade-enter-active,
.drop-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.drop-fade-enter-from,
.drop-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.98);
}

@media (max-width: 1240px) {
  .nav-item {
    padding: 7px 11px;
    font-size: 0.84rem;
  }

  .brand__name {
    font-size: 0.98rem;
  }
}

@media (max-width: 1100px) {
  .brand {
    min-width: 0;
    flex: 1 1 auto;
  }

  .nav-track,
  .nav-right .nav-cta {
    display: none;
  }

  .menu-toggle {
    display: inline-flex;
  }
}

@media print {
  .nav-wrapper {
    display: none !important;
  }
}

@media (max-width: 560px) {
  .nav-wrapper {
    padding: 10px 12px 0;
  }

  .nav-capsule {
    gap: 8px;
    padding: 6px 8px 6px 10px;
  }

  .brand {
    gap: 7px;
    padding-right: 0;
  }

  .brand__emblem {
    width: 36px;
    height: 36px;
  }

  .brand__name {
    font-size: clamp(0.84rem, 3.8vw, 0.96rem);
  }

  .nav-right {
    gap: 6px;
  }

  .lang-btn {
    padding: 6px 9px;
    font-size: 0.74rem;
    gap: 4px;
  }

  .menu-toggle {
    width: 34px;
    height: 34px;
    flex-shrink: 0;
  }
}
</style>
