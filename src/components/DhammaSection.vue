<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  BookOpen,
  Clock,
  MapPin,
  UserCheck,
  ArrowRight,
  ArrowUpRight,
  Quote,
  Sparkles,
  Play,
  ExternalLink,
  Home,
  ChevronRight,
} from 'lucide-vue-next'
import { dhammaPrograms, dailySchedule, dhammaQuotes, dhammaTalks } from '../data/pagodaData'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const activeTabId = ref(dhammaPrograms[0].id)
const quoteIndex = ref(0)

const programImages = {
  meditation: '/images/hero-pagoda.jpg',
  chanting: '/images/buddha-6.jpg',
  study: '/images/abbot.jpg',
}

const activeProgram = computed(
  () => dhammaPrograms.find((p) => p.id === activeTabId.value) || dhammaPrograms[0]
)

const activeProgramImage = computed(
  () => programImages[activeProgram.value.id] || '/images/dhamma-practice.jpg'
)

const currentQuote = computed(() => dhammaQuotes[quoteIndex.value])

const nextQuote = () => {
  quoteIndex.value = (quoteIndex.value + 1) % dhammaQuotes.length
}
</script>

<template>
  <div id="dhamma" class="dhamma-wrap">
    <!-- Full-Bleed Dhamma Breadcrumb Hero Banner -->
    <header class="dhamma-hero">
      <div class="dhamma-hero__bg" aria-hidden="true">
        <img
          src="/images/dhamma-practice.jpg"
          alt="ការប្រតិបត្តិសមាធិ និងសូត្រមន្តក្នុងវត្តមហាសង្ឃាធិបតី"
          fetchpriority="high"
        />
        <div class="dhamma-hero__scrim"></div>
      </div>

      <div class="dhamma-wide dhamma-hero__inner">
        <!-- Breadcrumb -->
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <ol class="breadcrumb__list">
            <li>
              <RouterLink to="/" class="breadcrumb__link">
                <Home :size="14" />
                <span>{{ t('ទំព័រដើម', 'Home') }}</span>
              </RouterLink>
            </li>
            <li class="breadcrumb__sep" aria-hidden="true">
              <ChevronRight :size="14" />
            </li>
            <li class="breadcrumb__current" aria-current="page">
              {{ t('ការប្រតិបត្តិធម៌', 'Dhamma Practice') }}
            </li>
          </ol>
        </nav>

        <div class="dhamma-hero__content">
          <div class="dhamma-hero__text">
            <span class="hero-eyebrow">
              <BookOpen :size="14" />
              <span>{{ t('សីល • សមាធិ • បញ្ញា', 'Virtue • Concentration • Wisdom') }}</span>
            </span>

            <h1 class="dhamma-hero__title">
              {{ t('ការប្រតិបត្តិធម៌ និងកាលវិភាគប្រចាំថ្ងៃ', 'Dhamma Practice & Daily Schedule') }}
            </h1>

            <p class="dhamma-hero__subtitle">
              {{
                t(
                  'កម្មវិធីសមាធិ សូត្រមន្តព្រឹក-ល្ងាច និងសិក្សាព្រះធម៌ជារៀងរាល់ថ្ងៃ ដើម្បីផ្ដល់ភាពស្ងប់ស្ងាត់ផ្លូវចិត្ត និងបណ្ដុះបញ្ញាញាណដល់ពុទ្ធបរិស័ទគ្រប់វ័យ។',
                  'Daily meditation, morning and evening chanting, and Dhamma study sessions open to everyone seeking inner peace and mindfulness.'
                )
              }}
            </p>
          </div>

          <div class="dhamma-hero__side">
            <div class="hero-highlights">
              <div class="hero-stat">
                <strong>០៥:៣០ ព្រឹក</strong>
                <span>{{ t('សូត្រមន្តព្រឹក', 'Morning Chanting') }}</span>
              </div>
              <div class="hero-stat">
                <strong>០៦:០០ ល្ងាច</strong>
                <span>{{ t('សូត្រមន្តល្ងាច', 'Evening Chanting') }}</span>
              </div>
            </div>

            <RouterLink to="/contact" class="btn btn--gold hero-cta">
              <span>{{ t('ចូលរួមបដិបត្តិធម៌នៅវត្ត', 'Join Practice at Monastery') }}</span>
              <ArrowUpRight :size="16" />
            </RouterLink>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Dhamma Practice & Schedule Body -->
    <section class="section dhamma-section">
      <div class="dhamma-wide">
        <!-- Segmented Program Switcher Row -->
        <div class="program-bar">
          <div class="program-bar__label">
            <Sparkles :size="15" class="program-bar__icon" />
            <h2>{{ t('ជ្រើសរើសកម្មវិធីប្រតិបត្តិធម៌', 'Explore Dhamma Programs') }}</h2>
          </div>

          <div class="segmented-tabs" role="tablist" aria-label="កម្មវិធីប្រតិបត្តិធម៌">
            <button
              v-for="program in dhammaPrograms"
              :key="program.id"
              type="button"
              role="tab"
              :aria-selected="activeTabId === program.id"
              class="seg-btn"
              :class="{ 'seg-btn--active': activeTabId === program.id }"
              @click="activeTabId = program.id"
            >
              {{ program.tabLabel }}
            </button>
          </div>
        </div>

        <!-- Modern Bento Grid -->
        <div class="bento-grid">
          <!-- 1. Full-bleed Split Feature Card (12 cols) -->
          <article class="bento-feature">
            <div class="bento-feature__media">
              <transition name="fade-slide" mode="out-in">
                <img
                  :key="activeProgram.id"
                  :src="activeProgramImage"
                  :alt="activeProgram.title"
                  loading="lazy"
                />
              </transition>
              <div class="media-gradient" aria-hidden="true"></div>
              <div class="media-floating-meta">
                <div class="floating-chip">
                  <UserCheck :size="15" />
                  <span>{{ activeProgram.leadMonk }}</span>
                </div>
                <div class="floating-chip floating-chip--soft">
                  <MapPin :size="15" />
                  <span>{{ activeProgram.location }}</span>
                </div>
              </div>
            </div>

            <transition name="fade-slide" mode="out-in">
              <div :key="activeProgram.id" class="bento-feature__content">
                <div class="feature-kicker">
                  <Sparkles :size="14" />
                  <span>{{ activeProgram.tabLabel }}</span>
                </div>
                <h3 class="feature-title">{{ activeProgram.title }}</h3>
                <p class="feature-desc">{{ activeProgram.description }}</p>

                <div class="highlight-cards">
                  <div
                    v-for="(item, idx) in activeProgram.highlights"
                    :key="idx"
                    class="highlight-item"
                  >
                    <span class="highlight-num">0{{ idx + 1 }}</span>
                    <span class="highlight-text">{{ item }}</span>
                  </div>
                </div>
              </div>
            </transition>
          </article>

          <!-- 2. Modern Vertical Timeline Card (7 cols) -->
          <div class="bento-schedule">
            <div class="bento-card-head">
              <div class="bento-card-head__left">
                <span class="icon-badge">
                  <Clock :size="18" />
                </span>
                <div>
                  <h3>កាលវិភាគវត្តប្រតិបត្តិប្រចាំថ្ងៃ</h3>
                  <p>ពេលវេលាសូត្រមន្ត បិណ្ឌបាត និងសមាធិ</p>
                </div>
              </div>
              <span class="live-pill">ជារៀងរាល់ថ្ងៃ</span>
            </div>

            <ol class="timeline">
              <li v-for="(slot, i) in dailySchedule" :key="slot.time" class="timeline-row">
                <div class="timeline-rail" aria-hidden="true">
                  <span class="timeline-dot" :class="{ 'timeline-dot--accent': i === 1 || i === 5 }"></span>
                </div>
                <div class="timeline-body">
                  <span class="timeline-time">{{ slot.time }}</span>
                  <p class="timeline-text">{{ slot.activity }}</p>
                </div>
              </li>
            </ol>
          </div>

          <!-- 3. Sculptural Modern Dhamma Quote Card (5 cols) -->
          <aside class="bento-quote" aria-label="ពុទ្ធភាសិតប្រចាំថ្ងៃ">
            <div class="quote-watermark" aria-hidden="true">
              <Quote :size="140" />
            </div>

            <div class="quote-top">
              <span class="quote-tag">
                <Sparkles :size="13" />
                <span>ពុទ្ធភាសិតប្រចាំថ្ងៃ</span>
              </span>

              <div class="quote-dots" aria-hidden="true">
                <span
                  v-for="(q, idx) in dhammaQuotes"
                  :key="q.pali"
                  class="q-dot"
                  :class="{ 'q-dot--active': idx === quoteIndex }"
                ></span>
              </div>
            </div>

            <transition name="fade-slide" mode="out-in">
              <div :key="quoteIndex" class="quote-center">
                <p class="quote-pali">« {{ currentQuote.pali }} »</p>
                <p class="quote-khmer">{{ currentQuote.khmer }}</p>
              </div>
            </transition>

            <div class="quote-bottom">
              <span class="quote-source">{{ currentQuote.source }}</span>
              <button
                type="button"
                class="quote-btn"
                title="មើលពុទ្ធភាសិតផ្សេងទៀត"
                @click="nextQuote"
              >
                <span>{{ t('ពុទ្ធភាសិតបន្ទាប់', 'Next Quote') }}</span>
                <ArrowRight :size="15" />
              </button>
            </div>
          </aside>
        </div>

        <!-- Dhamma Talks & Live Streams Showcase -->
        <div class="talks-block">
          <div class="talks-head">
            <div>
              <span class="section-eyebrow">
                <Play :size="13" />
                <span>{{ t('ព្រះធម៌ទេសនា និងការផ្សាយផ្ទាល់', 'Dhamma Talks & Live Streams') }}</span>
              </span>
              <h3 class="talks-title">{{ t('ទស្សនា និងស្ដាប់ព្រះធម៌ទេសនាតាមអនឡាញ', 'Watch & Listen to Dhamma Teachings') }}</h3>
            </div>
          </div>

          <div class="talks-grid">
            <a
              v-for="talk in dhammaTalks"
              :key="talk.id"
              :href="talk.url"
              target="_blank"
              rel="noopener noreferrer"
              class="talk-card"
            >
              <div class="talk-card__media">
                <img :src="talk.thumbnail" :alt="talk.title" loading="lazy" />
                <div class="talk-card__scrim" aria-hidden="true"></div>
                <span class="talk-platform">{{ talk.platform }}</span>
                <span class="talk-play" aria-hidden="true">
                  <Play :size="18" />
                </span>
                <span class="talk-dur">{{ talk.duration }}</span>
              </div>
              <div class="talk-card__body">
                <h4>{{ t(talk.title, talk.titleEn) }}</h4>
                <div class="talk-meta">
                  <span>{{ talk.speaker }}</span>
                  <ExternalLink :size="14" />
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.dhamma-wrap {
  width: 100%;
}

.dhamma-wide {
  width: 100%;
  max-width: 1340px;
  margin-inline: auto;
  padding-inline: clamp(20px, 4vw, 48px);
}

/* =========================================================
   FULL-BLEED DHAMMA BREADCRUMB HERO BANNER
   ========================================================= */
.dhamma-hero {
  position: relative;
  min-height: clamp(390px, 48vh, 500px);
  display: flex;
  align-items: flex-end;
  padding-top: calc(var(--nav-height) + 56px);
  padding-bottom: clamp(36px, 4.5vw, 56px);
  overflow: hidden;
  background-color: #2b0b03;
}

.dhamma-hero__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.dhamma-hero__bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 42%;
  transform: scale(1.02);
}

.dhamma-hero__scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      95deg,
      rgba(28, 6, 2, 0.92) 0%,
      rgba(52, 13, 4, 0.72) 52%,
      rgba(28, 6, 2, 0.42) 100%
    ),
    linear-gradient(
      180deg,
      rgba(24, 5, 2, 0.68) 0%,
      rgba(24, 5, 2, 0.14) 38%,
      rgba(61, 15, 3, 0.96) 100%
    );
}

.dhamma-hero__inner {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Breadcrumb Pill */
.breadcrumb__list {
  list-style: none;
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 9999px;
  background: rgba(28, 7, 2, 0.62);
  border: 1px solid rgba(255, 214, 153, 0.28);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  font-size: 0.82rem;
}

.breadcrumb__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: rgba(255, 240, 224, 0.86);
  transition: color 0.2s ease;
}

.breadcrumb__link:hover {
  color: #ffffff;
}

.breadcrumb__sep {
  display: inline-flex;
  color: rgba(255, 214, 153, 0.55);
}

.breadcrumb__current {
  color: var(--gold-300);
  font-weight: 600;
}

.dhamma-hero__content {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
}

.dhamma-hero__text {
  max-width: 720px;
}

.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--gold-300);
  margin-bottom: 10px;
}

.dhamma-hero__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.6vw, 3.1rem);
  font-weight: 700;
  line-height: 1.28;
  color: #ffffff;
  text-shadow: 0 8px 26px rgba(15, 3, 1, 0.52);
  margin-bottom: 12px;
}

.dhamma-hero__subtitle {
  font-size: clamp(0.95rem, 1.15vw, 1.04rem);
  color: rgba(255, 245, 236, 0.9);
  line-height: 1.8;
}

.dhamma-hero__side {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 14px;
  flex-shrink: 0;
}

.hero-highlights {
  display: flex;
  gap: 10px;
}

.hero-stat {
  padding: 11px 18px;
  border-radius: 16px;
  background: rgba(28, 7, 2, 0.66);
  border: 1px solid rgba(255, 214, 153, 0.28);
  backdrop-filter: blur(12px);
  text-align: center;
  min-width: 132px;
}

.hero-stat strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.05rem;
  color: var(--gold-300);
}

.hero-stat span {
  display: block;
  font-size: 0.74rem;
  color: rgba(255, 242, 230, 0.85);
}

.hero-cta {
  padding: 12px 22px;
  font-size: 0.92rem;
}

/* =========================================================
   MAIN BODY & PROGRAM SWITCHER
   ========================================================= */
.dhamma-section {
  padding-top: clamp(48px, 5vw, 68px);
  padding-bottom: clamp(72px, 7vw, 104px);
  background:
    radial-gradient(circle at 12% 12%, rgba(247, 138, 30, 0.24) 0%, transparent 46%),
    linear-gradient(165deg, #521404 0%, #3d0f03 100%);
}

.program-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 28px;
}

.program-bar__label {
  display: inline-flex;
  align-items: center;
  gap: 9px;
}

.program-bar__icon {
  color: var(--gold-300);
}

.program-bar__label h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.2rem, 2vw, 1.5rem);
  font-weight: 700;
  color: #ffffff;
}

/* Segmented Pill Switcher */
.segmented-tabs {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 5px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 208, 138, 0.18);
}

.seg-btn {
  padding: 9px 18px;
  border-radius: 9999px;
  border: none;
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.22s ease;
}

.seg-btn:hover {
  color: #ffffff;
}

.seg-btn--active {
  background: linear-gradient(135deg, var(--robe-700), var(--robe-500));
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(199, 62, 8, 0.36);
}

/* 12-Col Bento Grid */
.bento-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
}

/* 1. Full-Bleed Feature Card */
.bento-feature {
  grid-column: span 12;
  display: grid;
  grid-template-columns: 1.08fr 1fr;
  background: var(--surface);
  border-radius: 28px;
  overflow: hidden;
  border: 1px solid var(--border-warm);
  box-shadow: var(--shadow-md);
}

.bento-feature__media {
  position: relative;
  min-height: 410px;
  overflow: hidden;
  background: #220803;
}

.bento-feature__media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.bento-feature:hover .bento-feature__media img {
  transform: scale(1.04);
}

.media-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 48%, rgba(31, 8, 3, 0.82) 100%);
}

.media-floating-meta {
  position: absolute;
  bottom: 20px;
  left: 20px;
  right: 20px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.floating-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.94);
  color: var(--robe-950);
  font-size: 0.83rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.14);
}

.floating-chip--soft {
  background: rgba(31, 8, 3, 0.68);
  color: #fff3e3;
  border: 1px solid rgba(255, 196, 117, 0.3);
}

.bento-feature__content {
  padding: 38px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.feature-kicker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--gold-300);
  text-transform: uppercase;
  margin-bottom: 10px;
}

.feature-title {
  font-family: var(--font-heading);
  font-size: 1.52rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.45;
  margin-bottom: 12px;
}

.feature-desc {
  font-size: 0.96rem;
  color: var(--text-secondary);
  line-height: 1.85;
  margin-bottom: 24px;
}

.highlight-cards {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.highlight-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 12px 16px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 208, 138, 0.12);
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.highlight-item:hover {
  transform: translateX(4px);
  background: rgba(232, 99, 10, 0.16);
  border-color: rgba(255, 208, 138, 0.3);
}

.highlight-num {
  font-size: 0.78rem;
  font-weight: 700;
  color: #ffffff;
  background: linear-gradient(135deg, var(--robe-700), var(--robe-500));
  padding: 3px 8px;
  border-radius: 8px;
  flex-shrink: 0;
  margin-top: 2px;
}

.highlight-text {
  font-size: 0.92rem;
  color: var(--text-primary);
  font-weight: 500;
  line-height: 1.65;
}

/* 2. Modern Vertical Timeline Card */
.bento-schedule {
  grid-column: span 7;
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-radius: 28px;
  padding: 30px 32px;
  box-shadow: var(--shadow-sm);
}

.bento-card-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 24px;
}

.bento-card-head__left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.icon-badge {
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--robe-700), var(--robe-500));
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 6px 16px rgba(199, 62, 8, 0.3);
}

.bento-card-head h3 {
  font-family: var(--font-heading);
  font-size: 1.18rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.35;
}

.bento-card-head p {
  font-size: 0.84rem;
  color: var(--text-muted);
}

.live-pill {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--gold-300);
  background: rgba(232, 99, 10, 0.16);
  border: 1px solid rgba(255, 208, 138, 0.26);
  padding: 5px 12px;
  border-radius: 9999px;
  white-space: nowrap;
}

.timeline {
  list-style: none;
  display: flex;
  flex-direction: column;
}

.timeline-row {
  display: flex;
  gap: 16px;
  padding: 9px 12px;
  border-radius: 14px;
  transition: background-color 0.2s ease;
}

.timeline-row:hover {
  background: rgba(255, 255, 255, 0.05);
}

.timeline-rail {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 7px;
  width: 14px;
  flex-shrink: 0;
}

.timeline-rail::after {
  content: '';
  position: absolute;
  top: 20px;
  bottom: -18px;
  width: 1.5px;
  background: rgba(255, 208, 138, 0.2);
}

.timeline-row:last-child .timeline-rail::after {
  display: none;
}

.timeline-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--robe-400);
  border: 2px solid var(--surface);
  box-shadow: 0 0 0 2px rgba(247, 138, 30, 0.32);
  z-index: 1;
}

.timeline-dot--accent {
  background: #ffd08a;
  box-shadow: 0 0 0 3px rgba(255, 208, 138, 0.3);
}

.timeline-body {
  display: flex;
  align-items: baseline;
  gap: 14px;
  flex: 1;
}

.timeline-time {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--gold-300);
  min-width: 96px;
  flex-shrink: 0;
}

.timeline-text {
  font-size: 0.92rem;
  color: var(--text-primary);
  line-height: 1.65;
}

/* 3. Sculptural Quote Card */
.bento-quote {
  grid-column: span 5;
  position: relative;
  overflow: hidden;
  border-radius: 28px;
  padding: 32px;
  background:
    radial-gradient(circle at 88% 14%, rgba(255, 168, 60, 0.48) 0%, transparent 48%),
    linear-gradient(150deg, #4f1204 0%, #9b2b07 52%, #dc550b 100%);
  color: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  box-shadow: 0 18px 42px rgba(110, 26, 5, 0.24);
}

.quote-watermark {
  position: absolute;
  right: -14px;
  top: 44px;
  color: rgba(255, 255, 255, 0.06);
  pointer-events: none;
  transform: rotate(8deg);
}

.quote-top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.quote-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 13px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 0.8rem;
  font-weight: 600;
  color: #fff4e5;
  backdrop-filter: blur(8px);
}

.quote-dots {
  display: flex;
  gap: 6px;
}

.q-dot {
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.32);
  transition: width 0.25s ease, background-color 0.25s ease;
}

.q-dot--active {
  width: 22px;
  background: #ffffff;
}

.quote-center {
  position: relative;
  z-index: 1;
  margin-block: 36px;
}

.quote-pali {
  font-family: var(--font-heading);
  font-size: clamp(1.45rem, 2.2vw, 1.8rem);
  font-weight: 700;
  color: #ffe0a8;
  line-height: 1.55;
  margin-bottom: 14px;
}

.quote-khmer {
  font-size: 1.1rem;
  font-weight: 500;
  color: #ffffff;
  line-height: 1.85;
}

.quote-bottom {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 18px;
  border-top: 1px solid rgba(255, 255, 255, 0.18);
}

.quote-source {
  font-size: 0.85rem;
  color: rgba(255, 240, 224, 0.85);
}

.quote-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 16px;
  border-radius: 9999px;
  border: none;
  background: #ffffff;
  color: var(--robe-950);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 6px 16px rgba(31, 8, 3, 0.2);
  transition: transform 0.2s ease, background-color 0.2s ease;
}

.quote-btn:hover {
  transform: translateY(-1px);
  background: #fff6ed;
}

/* Dhamma Talks Grid */
.talks-block {
  margin-top: 48px;
}

.talks-head {
  margin-bottom: 24px;
}

.talks-title {
  font-family: var(--font-heading);
  font-size: clamp(1.35rem, 2.3vw, 1.75rem);
  font-weight: 700;
  color: #ffffff;
}

.talks-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.talk-card {
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-radius: 22px;
  overflow: hidden;
  box-shadow: var(--shadow-sm);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease;
}

.talk-card:hover {
  transform: translateY(-5px);
  border-color: rgba(255, 214, 153, 0.55);
}

.talk-card__media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.talk-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.talk-card:hover .talk-card__media img {
  transform: scale(1.06);
}

.talk-card__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(25, 6, 2, 0.2) 0%, rgba(25, 6, 2, 0.72) 100%);
}

.talk-platform {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 4px 11px;
  border-radius: 9999px;
  background: rgba(34, 9, 3, 0.8);
  border: 1px solid rgba(255, 214, 153, 0.36);
  color: var(--gold-300);
  font-size: 0.74rem;
  font-weight: 600;
}

.talk-play {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  color: var(--robe-700);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 26px rgba(15, 3, 1, 0.45);
  transition: transform 0.25s ease, background-color 0.25s ease;
}

.talk-card:hover .talk-play {
  transform: translate(-50%, -50%) scale(1.1);
  background: #ffffff;
}

.talk-dur {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 3px 9px;
  border-radius: 8px;
  background: rgba(20, 5, 2, 0.82);
  color: #ffffff;
  font-size: 0.74rem;
  font-weight: 600;
}

.talk-card__body {
  padding: 18px 20px 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.talk-card__body h4 {
  font-size: 0.98rem;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.55;
  margin-bottom: 12px;
  flex: 1;
}

.talk-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.8rem;
  color: var(--gold-300);
}

/* Smooth Transitions */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.24s ease, transform 0.24s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (max-width: 980px) {
  .dhamma-hero__content {
    flex-direction: column;
    align-items: flex-start;
  }

  .dhamma-hero__side {
    align-items: flex-start;
  }

  .talks-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .bento-feature {
    grid-template-columns: 1fr;
  }

  .bento-feature__media {
    min-height: 290px;
  }

  .bento-feature__content {
    padding: 28px 24px;
  }

  .bento-schedule,
  .bento-quote {
    grid-column: span 12;
  }
}

@media (max-width: 640px) {
  .dhamma-hero {
    min-height: 310px;
    padding-top: calc(var(--nav-height) + 26px);
    padding-bottom: 28px;
  }

  .dhamma-hero__inner {
    gap: 14px;
  }

  .breadcrumb__list {
    padding: 4px 11px;
    font-size: 0.74rem;
  }

  .hero-eyebrow {
    font-size: 0.76rem;
    margin-bottom: 6px;
  }

  .dhamma-hero__title {
    font-size: clamp(1.42rem, 5.8vw, 1.72rem);
    margin-bottom: 8px;
  }

  .dhamma-hero__subtitle {
    font-size: 0.85rem;
    line-height: 1.7;
  }

  .dhamma-hero__content {
    gap: 18px;
  }

  .hero-highlights {
    width: 100%;
    gap: 8px;
  }

  .hero-stat {
    flex: 1;
    min-width: 0;
    padding: 9px 10px;
    border-radius: 13px;
  }

  .hero-stat strong {
    font-size: 0.9rem;
    white-space: nowrap;
  }

  .hero-stat span {
    font-size: 0.68rem;
  }

  .hero-cta {
    width: 100%;
    padding: 10px 16px;
    font-size: 0.85rem;
  }

  .talks-grid {
    grid-template-columns: 1fr;
  }

  .segmented-tabs {
    width: 100%;
    display: flex;
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .segmented-tabs::-webkit-scrollbar {
    display: none;
  }

  .seg-btn {
    flex: 1 0 auto;
    white-space: nowrap;
    padding: 8px 14px;
    font-size: 0.84rem;
  }

  .bento-feature {
    border-radius: 22px;
  }

  .bento-feature__media {
    min-height: 230px;
  }

  .media-floating-meta {
    bottom: 12px;
    left: 12px;
    right: 12px;
    gap: 6px;
  }

  .floating-chip {
    font-size: 0.74rem;
    padding: 5px 11px;
  }

  .bento-feature__content {
    padding: 22px 18px;
  }

  .feature-title {
    font-size: 1.28rem;
  }

  .bento-schedule,
  .bento-quote {
    border-radius: 22px;
    padding: 22px 18px;
  }

  .bento-card-head {
    flex-wrap: wrap;
  }

  .timeline-body {
    flex-direction: column;
    gap: 2px;
  }

  .quote-center {
    margin-block: 24px;
  }

  .quote-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
