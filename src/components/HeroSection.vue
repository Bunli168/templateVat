<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { Clock, CalendarHeart, Sparkles, Compass, ArrowUpRight } from 'lucide-vue-next'
import { pagodaInfo } from '../data/pagodaData'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const slides = [
  {
    src: '/images/hero-pagoda.jpg',
    alt: 'ព្រះវិហារវត្តសន្តិភាពនាពេលសន្ធ្យា',
    label: 'ព្រះវិហារ និងស្រះឈូក',
    labelEn: 'Sanctuary & Lotus Pond',
  },
  {
    src: '/images/dhamma-practice.jpg',
    alt: 'ការប្រតិបត្តិសមាធិ និងសូត្រមន្តពេលព្រឹក',
    label: 'ការប្រតិបត្តិធម៌',
    labelEn: 'Dhamma Practice',
  },
  {
    src: '/images/buddhist-festival.jpg',
    alt: 'ពិធីដង្ហែប្រទីបក្នុងកម្មវិធីបុណ្យធំ',
    label: 'ពិធីបុណ្យប្រពៃណី',
    labelEn: 'Traditional Festivals',
  },
]

const particles = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${(i * 6.1 + 4) % 92}%`,
  size: `${4 + (i % 4) * 2.2}px`,
  duration: `${9 + (i % 6) * 2.4}s`,
  delay: `${-(i * 1.4)}s`,
  drift: `${(i % 2 === 0 ? 1 : -1) * (16 + (i % 4) * 9)}px`,
  opacity: 0.32 + (i % 4) * 0.15,
}))

const currentSlide = ref(0)
const mouseX = ref(0)
const mouseY = ref(0)
let slideTimer = null

const startSlider = () => {
  stopSlider()
  slideTimer = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % slides.length
  }, 7000)
}

const stopSlider = () => {
  if (slideTimer) {
    clearInterval(slideTimer)
    slideTimer = null
  }
}

const selectSlide = (idx) => {
  currentSlide.value = idx
  startSlider()
}

const handleMouseMove = (e) => {
  const { innerWidth, innerHeight } = window
  mouseX.value = (e.clientX / innerWidth - 0.5) * 16
  mouseY.value = (e.clientY / innerHeight - 0.5) * 12
}

onMounted(() => {
  startSlider()
})

onUnmounted(() => {
  stopSlider()
})
</script>

<template>
  <section id="home" class="hero" @mousemove="handleMouseMove">
    <!-- Animated Ken Burns Background Slideshow -->
    <div
      class="hero__slides"
      :style="{ transform: `translate3d(${-mouseX * 0.5}px, ${-mouseY * 0.5}px, 0)` }"
    >
      <div
        v-for="(slide, idx) in slides"
        :key="slide.src"
        class="hero__slide"
        :class="{ 'hero__slide--active': currentSlide === idx }"
      >
        <img
          :src="slide.src"
          :alt="slide.alt"
          class="hero__bg"
          :fetchpriority="idx === 0 ? 'high' : 'auto'"
        />
      </div>
    </div>

    <!-- Ambient Warm Saffron Glow -->
    <div class="hero__orbs" aria-hidden="true">
      <span
        class="orb orb--1"
        :style="{ transform: `translate3d(${mouseX * 0.8}px, ${mouseY * 0.8}px, 0)` }"
      ></span>
    </div>

    <!-- Directional Editorial Scrim (keeps right/center photography crystal clear) -->
    <div class="hero__overlay" aria-hidden="true"></div>

    <!-- Floating Golden Lantern Motes -->
    <div class="hero__particles" aria-hidden="true">
      <span
        v-for="p in particles"
        :key="p.id"
        class="particle"
        :style="{
          left: p.left,
          width: p.size,
          height: p.size,
          animationDuration: p.duration,
          animationDelay: p.delay,
          '--drift': p.drift,
          '--p-opacity': p.opacity,
        }"
      ></span>
    </div>

    <!-- Asymmetric Editorial Layout: Left Typography + Bottom-Right Floating Info -->
    <div class="container hero__layout">
      <!-- Left Column: Bold Editorial Title & CTAs -->
      <div class="hero__left">
        <div class="hero__badge reveal reveal--1">
          <Sparkles :size="14" class="sparkle-spin" />
          <span>{{ t('សូមស្វាគមន៍មកកាន់ទីអារាមដ៏ស្ងប់ស្ងាត់', 'Welcome to a Sanctuary of Peace & Dhamma') }}</span>
        </div>

        <h1 class="hero__title reveal reveal--2">
          {{ t(pagodaInfo.name, 'Wat Mahasanghadhipati Iowa') }}
        </h1>

        <p class="hero__lead reveal reveal--3">
          {{
            t(
              pagodaInfo.tagline,
              'A peaceful Khmer Theravada Buddhist monastery in Sioux City, Iowa — dedicated to meditation, Dhamma study, and preserving Cambodian Buddhist heritage.'
            )
          }}
        </p>

        <div class="hero__actions reveal reveal--4">
          <RouterLink to="/donate" class="btn btn--gold">
            <Compass :size="18" />
            <span>{{ t('ឧបត្ថម្ភកសាងវត្តថ្មី', 'Support New Temple') }}</span>
            <ArrowUpRight :size="16" />
          </RouterLink>
          <RouterLink to="/festivals" class="btn btn--outline-light">
            <CalendarHeart :size="18" />
            <span>{{ t('មើលកម្មវិធីបុណ្យ', 'View Festivals') }}</span>
          </RouterLink>
        </div>
      </div>

      <!-- Right Column (Bottom-Aligned): Compact Frosted Info & Slide Switcher -->
      <div class="hero__right reveal reveal--5">
        <div class="hero-card">
          <div class="hero-card__row">
            <Clock :size="17" class="hero-card__icon" />
            <div>
              <span class="hero-card__label">{{ t('ម៉ោងបើកទ្វារវត្ត', 'Monastery Hours') }}</span>
              <strong class="hero-card__val">{{ t(pagodaInfo.openHours, '6:00 AM – 8:00 PM Daily') }}</strong>
            </div>
          </div>

          <div class="hero-card__sep" aria-hidden="true"></div>

          <div class="hero-card__row">
            <CalendarHeart :size="17" class="hero-card__icon" />
            <div>
              <span class="hero-card__label">{{ t('ការអំពាវនាវបង់ដីវត្តថ្មី', 'New Land Fund Appeal') }}</span>
              <strong class="hero-card__val">
                {{ t(pagodaInfo.nextHolyDay, 'New Temple Land Appeal — $50 per m² (10.71 acres)') }}
              </strong>
            </div>
          </div>
        </div>

        <!-- Slide Indicator Bar -->
        <div class="slide-bar" role="tablist" aria-label="រូបភាពផ្ទៃខាងក្រោយ">
          <span class="slide-bar__label">{{ t(slides[currentSlide].label, slides[currentSlide].labelEn) }}</span>
          <div class="slide-dots">
            <button
              v-for="(slide, idx) in slides"
              :key="slide.src"
              type="button"
              class="slide-dot"
              :class="{ 'slide-dot--active': currentSlide === idx }"
              :aria-label="t(slide.label, slide.labelEn)"
              :aria-selected="currentSlide === idx"
              @click="selectSlide(idx)"
            >
              <span class="slide-dot__fill"></span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: flex-end;
  padding-top: calc(var(--nav-height) + 48px);
  padding-bottom: 56px;
  overflow: hidden;
  background-color: #3d0f03;
  color: #ffffff;
}

/* Ken Burns Background Slideshow */
.hero__slides {
  position: absolute;
  inset: -24px;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.hero__slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 1.8s ease-in-out;
  z-index: 0;
}

.hero__slide--active {
  opacity: 1;
  z-index: 1;
}

.hero__bg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 38%;
  transform: scale(1.03);
  will-change: transform;
}

.hero__slide--active .hero__bg {
  animation: kenBurns 12s ease-out forwards;
}

@keyframes kenBurns {
  0% {
    transform: scale(1.03) translate3d(0, 0, 0);
  }
  100% {
    transform: scale(1.12) translate3d(-1.2%, -0.8%, 0);
  }
}

/* Ambient Warm Light Orb */
.hero__orbs {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}

.orb--1 {
  position: absolute;
  width: 560px;
  height: 560px;
  bottom: -140px;
  left: -60px;
  border-radius: 50%;
  filter: blur(80px);
  background: radial-gradient(circle, rgba(247, 138, 30, 0.42) 0%, transparent 70%);
  animation: orbPulse 9s ease-in-out infinite alternate;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes orbPulse {
  0% {
    opacity: 0.45;
    scale: 0.94;
  }
  100% {
    opacity: 0.85;
    scale: 1.08;
  }
}

/* Directional Editorial Overlay — darker on left/bottom for crisp text, open on upper-right for photo */
.hero__overlay {
  position: absolute;
  inset: 0;
  z-index: 2;
  background:
    linear-gradient(
      95deg,
      rgba(66, 16, 4, 0.92) 0%,
      rgba(104, 27, 6, 0.62) 44%,
      rgba(66, 16, 4, 0.14) 100%
    ),
    linear-gradient(
      180deg,
      rgba(56, 14, 4, 0.32) 0%,
      transparent 35%,
      rgba(56, 14, 4, 0.86) 100%
    );
}

/* Floating Golden Motes */
.hero__particles {
  position: absolute;
  inset: 0;
  z-index: 3;
  pointer-events: none;
  overflow: hidden;
}

.particle {
  position: absolute;
  bottom: -20px;
  border-radius: 50%;
  background: radial-gradient(circle, #ffe4a3 0%, rgba(247, 146, 38, 0.65) 55%, transparent 100%);
  box-shadow: 0 0 12px rgba(255, 196, 117, 0.65);
  opacity: 0;
  animation-name: floatUp;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}

@keyframes floatUp {
  0% {
    transform: translate3d(0, 0, 0) scale(0.6);
    opacity: 0;
  }
  15% {
    opacity: var(--p-opacity);
  }
  75% {
    opacity: var(--p-opacity);
  }
  100% {
    transform: translate3d(var(--drift), -105vh, 0) scale(1.15);
    opacity: 0;
  }
}

/* Asymmetric Split Layout */
.hero__layout {
  position: relative;
  z-index: 4;
  display: grid;
  grid-template-columns: 1.25fr 0.85fr;
  align-items: end;
  gap: 40px;
}

.hero__left {
  text-align: left;
  max-width: 640px;
}

/* Staggered Entrance */
.reveal {
  opacity: 0;
  transform: translateY(20px);
  animation: heroReveal 0.85s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.reveal--1 {
  animation-delay: 0.08s;
}
.reveal--2 {
  animation-delay: 0.18s;
}
.reveal--3 {
  animation-delay: 0.3s;
}
.reveal--4 {
  animation-delay: 0.42s;
}
.reveal--5 {
  animation-delay: 0.54s;
}

@keyframes heroReveal {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 5px 14px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 214, 153, 0.4);
  color: var(--gold-300);
  font-size: 0.8rem;
  font-weight: 500;
  backdrop-filter: blur(10px);
  margin-bottom: 14px;
}

.sparkle-spin {
  animation: gentlePulse 3s ease-in-out infinite;
}

@keyframes gentlePulse {
  0%,
  100% {
    opacity: 0.8;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.18);
  }
}

.hero__title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(2.1rem, 3.8vw, 3.15rem);
  line-height: 1.3;
  letter-spacing: 0.01em;
  color: #ffffff;
  text-shadow: 0 8px 28px rgba(30, 6, 2, 0.45);
  margin-bottom: 12px;
}

.hero__lead {
  font-size: clamp(0.92rem, 1.25vw, 1.02rem);
  font-weight: 400;
  color: rgba(255, 246, 238, 0.9);
  max-width: 580px;
  margin-bottom: 24px;
  line-height: 1.8;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.hero__actions .btn {
  padding: 11px 22px;
  font-size: 0.9rem;
  white-space: nowrap;
}

/* Right Compact Frosted Card */
.hero__right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;
}

.hero-card {
  width: 100%;
  max-width: 390px;
  padding: 20px 22px;
  border-radius: 22px;
  background: rgba(56, 14, 4, 0.68);
  border: 1px solid rgba(255, 214, 153, 0.28);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 18px 42px rgba(24, 5, 1, 0.34);
}

.hero-card__row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.hero-card__icon {
  color: var(--gold-300);
  flex-shrink: 0;
  margin-top: 3px;
}

.hero-card__label {
  display: block;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--gold-300);
  margin-bottom: 2px;
}

.hero-card__val {
  display: block;
  font-size: 0.88rem;
  font-weight: 500;
  color: #ffffff;
  line-height: 1.55;
}

.hero-card__sep {
  height: 1px;
  background: rgba(255, 214, 153, 0.18);
  margin-block: 14px;
}

/* Slide Switcher Bar */
.slide-bar {
  width: 100%;
  max-width: 390px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
  border-radius: 9999px;
  background: rgba(56, 14, 4, 0.58);
  border: 1px solid rgba(255, 214, 153, 0.22);
  backdrop-filter: blur(12px);
}

.slide-bar__label {
  font-size: 0.78rem;
  font-weight: 600;
  color: rgba(255, 240, 224, 0.88);
}

.slide-dots {
  display: flex;
  align-items: center;
  gap: 8px;
}

.slide-dot {
  position: relative;
  width: 24px;
  height: 4px;
  border-radius: 9999px;
  border: none;
  background: rgba(255, 255, 255, 0.28);
  overflow: hidden;
  cursor: pointer;
  padding: 0;
  transition: width 0.3s ease, background-color 0.3s ease;
}

.slide-dot:hover {
  background: rgba(255, 255, 255, 0.5);
}

.slide-dot--active {
  width: 44px;
  background: rgba(255, 255, 255, 0.28);
}

.slide-dot__fill {
  display: block;
  height: 100%;
  width: 0%;
  border-radius: inherit;
  background: #ffffff;
}

.slide-dot--active .slide-dot__fill {
  animation: progressFill 7s linear forwards;
}

@keyframes progressFill {
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
}

@media (max-width: 960px) {
  .hero {
    align-items: flex-end;
    padding-top: calc(var(--nav-height) + 44px);
    padding-bottom: 84px;
  }

  .hero__layout {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .hero__left {
    max-width: 100%;
  }

  .hero__right {
    align-items: stretch;
  }

  .hero-card,
  .slide-bar {
    max-width: 100%;
  }
}

@media (max-width: 560px) {
  .hero {
    padding-top: calc(var(--nav-height) + 34px);
    padding-bottom: 78px;
  }

  .hero__layout {
    gap: 18px;
  }

  .hero__badge {
    font-size: 0.74rem;
    padding: 4px 11px;
    margin-bottom: 10px;
  }

  .hero__title {
    font-size: clamp(1.65rem, 6.8vw, 2.05rem);
    margin-bottom: 8px;
  }

  .hero__lead {
    font-size: 0.88rem;
    line-height: 1.7;
    margin-bottom: 16px;
  }

  .hero__actions {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }

  .hero__actions .btn {
    width: 100%;
    flex: none;
    justify-content: center;
    white-space: nowrap;
    min-height: 46px;
    padding: 11px 18px;
    font-size: 0.88rem;
  }

  .hero-card {
    padding: 14px 16px;
    border-radius: 16px;
  }

  .hero-card__sep {
    margin-block: 10px;
  }

  .hero-card__val {
    font-size: 0.82rem;
  }

  .slide-bar {
    padding: 8px 13px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__slide--active .hero__bg,
  .orb--1,
  .particle,
  .reveal,
  .sparkle-spin,
  .slide-dot--active .slide-dot__fill {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .particle {
    display: none;
  }
}
</style>
