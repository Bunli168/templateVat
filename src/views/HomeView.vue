<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ArrowUpRight,
  ScrollText,
  BookOpen,
  Compass,
  CalendarHeart,
  Images,
  HeartHandshake,
  Clock,
  Sparkles,
  Quote,
} from 'lucide-vue-next'
import HeroSection from '../components/HeroSection.vue'
import {
  pagodaInfo,
  pagodaHistory,
  abbotData,
  dailySchedule,
  dhammaQuotes,
  festivals,
  donationData,
} from '../data/pagodaData'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const featuredQuote = dhammaQuotes[0]
const keySchedule = dailySchedule.filter((_, idx) => [1, 3, 4, 5].includes(idx))
const annualFestivals = festivals.filter((f) => f.category === 'annual' || f.category === 'temple')
const marqueeFestivals = [...annualFestivals, ...annualFestivals]

const progressPercent = computed(() =>
  Math.min(100, Math.round((donationData.raisedAmount / donationData.goalAmount) * 100))
)
const formattedRaised = computed(() => `$${donationData.raisedAmount.toLocaleString('en-US')}`)
const formattedGoal = computed(() => `$${donationData.goalAmount.toLocaleString('en-US')}`)
</script>

<template>
  <div class="home-page">
    <HeroSection />

    <!-- Band 1: Clean Side-by-Side Text (Left) + Golden Temple Showcase (Right) -->
    <section class="section home-story">
      <div class="home-wide story-split">
        <!-- Left Half: Editorial Text, Abbot Profile, Key Metrics & CTAs -->
        <div class="story-text">
          <span class="section-eyebrow">
            <ScrollText :size="14" />
            <span>{{ t('អំពីទីអារាម និងចក្ខុវិស័យកសាង', 'About Our Sanctuary & Vision') }}</span>
          </span>

          <h2 class="story-title">
            {{
              t(
                'ម្លប់ព្រះពុទ្ធសាសនា និងវប្បធម៌ខ្មែរនៅរដ្ឋអាយអូវ៉ា',
                'A Sanctuary of Khmer Buddhism & Peace in Iowa'
              )
            }}
          </h2>

          <p class="story-lead">{{ pagodaHistory.summary }}</p>

          <!-- Clean Abbot Attribution Row -->
          <div class="abbot-row">
            <img :src="abbotData.current.image" :alt="abbotData.current.title" loading="lazy" />
            <div>
              <span>{{ t('ព្រះគ្រូចៅអធិការស្ថាបនិក • ប្រធានហេរញ្ញិក', 'Founding Abbot & Treasurer') }}</span>
              <strong>{{ abbotData.current.title }}</strong>
            </div>
          </div>

          <!-- Key Architectural Metrics -->
          <div class="story-metrics">
            <div v-for="stat in pagodaHistory.stats" :key="stat.value" class="metric-cell">
              <strong>{{ stat.value }}</strong>
              <span>{{ stat.label }}</span>
            </div>
          </div>

          <!-- Actions -->
          <div class="story-actions">
            <RouterLink to="/donate" class="btn btn--gold">
              <HeartHandshake :size="17" />
              <span>{{ t('ចូលរួមឧបត្ថម្ភបង់ដី ($50/m²)', 'Sponsor Land ($50/m²)') }}</span>
              <ArrowUpRight :size="16" />
            </RouterLink>
            <RouterLink to="/history" class="btn btn--outline-light">
              <ScrollText :size="16" />
              <span>{{ t('អានប្រវត្តិ និងលិខិតផ្លូវការ', 'History & Appeal') }}</span>
            </RouterLink>
          </div>
        </div>

        <!-- Right Half: Full-Height Golden Pagoda Visual + Floating Pali Quote -->
        <article class="stage-canvas">
          <img
            src="/images/hero-pagoda.jpg"
            alt="ចក្ខុវិស័យព្រះវិហារវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា"
            class="stage-canvas__img"
            loading="lazy"
          />
          <div class="stage-canvas__scrim" aria-hidden="true"></div>
          <div class="stage-canvas__frame" aria-hidden="true"></div>

          <div class="stage-canvas__top">
            <span class="stage-chip">
              <Sparkles :size="13" />
              <span>{{ t('Sioux City, IA • ១០.៧១ អេកឺ', 'Sioux City, IA • 10.71 Acres') }}</span>
            </span>
            <RouterLink to="/environment" class="stage-3d-btn">
              <Compass :size="15" />
              <span>{{ t('ប្លង់វត្ត 3D 360°', '3D Tour 360°') }}</span>
              <ArrowUpRight :size="14" />
            </RouterLink>
          </div>

          <blockquote class="stage-quote">
            <Quote :size="18" class="stage-quote__icon" aria-hidden="true" />
            <div>
              <p class="stage-quote__pali">« {{ featuredQuote.pali }} »</p>
              <p class="stage-quote__kh">{{ featuredQuote.khmer }}</p>
              <cite class="stage-quote__src">— {{ featuredQuote.source }}</cite>
            </div>
          </blockquote>
        </article>
      </div>
    </section>

    <!-- Band 2: Open Daily Dhamma Rhythm Strip + Visual Festival Showcase (No Bulky Cards) -->
    <section class="section section--alt home-life">
      <div class="home-wide">
        <!-- Part A: Clean Open 4-Column Daily Dhamma Schedule Strip -->
        <div class="rhythm-block">
          <div class="life-head">
            <div>
              <span class="section-eyebrow">
                <BookOpen :size="14" />
                <span>{{ t('សីល • សមាធិ • បញ្ញា', 'Daily Monastery Rhythm') }}</span>
              </span>
              <h2 class="life-title">
                {{ t('កាលវិភាគប្រតិបត្តិធម៌ប្រចាំថ្ងៃ', 'Daily Dhamma Practice Schedule') }}
              </h2>
            </div>

            <RouterLink to="/dhamma" class="btn btn--outline">
              <Clock :size="16" />
              <span>{{ t('មើលកម្មវិធីធម៌ទាំងអស់', 'Full Dhamma Schedule') }}</span>
              <ArrowUpRight :size="16" />
            </RouterLink>
          </div>

          <ol class="rhythm-strip">
            <li v-for="(item, idx) in keySchedule" :key="item.time" class="rhythm-slot">
              <div class="rhythm-slot__top">
                <span class="rhythm-index">0{{ idx + 1 }}</span>
                <span class="rhythm-time">
                  <Clock :size="13" />
                  <span>{{ item.time }}</span>
                </span>
              </div>
              <p class="rhythm-desc">{{ item.activity }}</p>
            </li>
          </ol>
        </div>

        <!-- Part B: Visual Annual Festivals Poster Row -->
        <div class="festivals-block">
          <div class="life-head">
            <div>
              <span class="section-eyebrow">
                <CalendarHeart :size="14" />
                <span>{{ t('ប្រតិទិនពុទ្ធសាសនាខ្មែរ', 'Khmer Buddhist Calendar') }}</span>
              </span>
              <h2 class="life-title">
                {{ t('ពិធីបុណ្យប្រពៃណីធំៗប្រចាំឆ្នាំ', 'Major Annual Buddhist Festivals') }}
              </h2>
            </div>

            <div class="life-head__actions">
              <RouterLink to="/festivals" class="btn btn--gold">
                <span>{{ t('មើលពិធីបុណ្យទាំងអស់', 'All Festivals') }}</span>
                <ArrowUpRight :size="16" />
              </RouterLink>
              <RouterLink to="/gallery" class="btn btn--outline-light">
                <Images :size="16" />
                <span>{{ t('កម្រងរូបភាព', 'Gallery') }}</span>
              </RouterLink>
            </div>
          </div>

          <div class="poster-marquee" aria-label="ពិធីបុណ្យប្រពៃណីធំៗប្រចាំឆ្នាំ">
            <div class="poster-track">
              <RouterLink
                v-for="(fest, idx) in marqueeFestivals"
                :key="`${fest.id}-${idx}`"
                to="/festivals"
                class="poster-card"
                :aria-hidden="idx >= annualFestivals.length"
                :tabindex="idx >= annualFestivals.length ? -1 : 0"
              >
                <img :src="fest.image" :alt="fest.name" class="poster-card__img" loading="lazy" />
                <div class="poster-card__sheen" aria-hidden="true"></div>
                <div class="poster-card__scrim" aria-hidden="true"></div>
                <span class="poster-card__month">{{ fest.monthBadge }}</span>
                <div class="poster-card__info">
                  <h3>{{ fest.name }}</h3>
                  <span>{{ fest.khmerDate }}</span>
                </div>
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Band 3: Full-Bleed Edge-to-Edge Cinematic Land Appeal Banner -->
    <section class="home-appeal-band">
      <div class="home-appeal__bg" aria-hidden="true">
        <img src="/images/buddhist-festival.jpg" alt="" loading="lazy" />
        <div class="home-appeal__scrim"></div>
      </div>

      <div class="home-wide home-appeal__center">
        <span class="appeal-pill">
          <HeartHandshake :size="14" />
          <span>{{ t('សុំបិណ្ឌបាតបង់ដីវត្តថ្មី • ១០.៧១ អេកឺ • Sioux City, IA', 'New Temple Land Appeal • 10.71 Acres • Sioux City, IA') }}</span>
        </span>

        <h2 class="appeal-title">
          {{ t('រួមសទ្ធាកសាងវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា', 'Join Us in Building Wat Mahasanghadhipati Iowa') }}
        </h2>

        <p class="appeal-desc">
          {{
            t(
              'ឧបត្ថម្ភបង់ដីវត្តថ្មី ១ ម៉ែត្រការ៉េ ស្មើនឹង $50 — រួមគ្នាកសាងម្លប់ព្រះពុទ្ធសាសនា និងកេរ្តិ៍មរតកវប្បធម៌ខ្មែរដ៏គង់វង្ស។',
              'Sponsor new monastery land at $50 per square meter — together we build a lasting sanctuary for Khmer Buddhism in Iowa.'
            )
          }}
        </p>

        <div class="appeal-meter">
          <div class="appeal-meter__meta">
            <strong>{{ formattedRaised }}</strong>
            <span>{{ t(`សម្រេចបាន ${progressPercent}% ក្នុងគោលដៅ ${formattedGoal}`, `${progressPercent}% of ${formattedGoal} goal`) }}</span>
          </div>
          <div class="appeal-bar" role="progressbar" :aria-valuenow="progressPercent" aria-valuemin="0" aria-valuemax="100">
            <span class="appeal-bar__fill" :style="{ width: `${progressPercent}%` }"></span>
          </div>
        </div>

        <div class="home-appeal__actions">
          <RouterLink to="/donate" class="btn btn--gold">
            <HeartHandshake :size="17" />
            <span>{{ t('ចូលរួមឧបត្ថម្ភ ($50/m²)', 'Donate Now ($50/m²)') }}</span>
            <ArrowUpRight :size="16" />
          </RouterLink>
          <RouterLink to="/contact" class="btn btn--outline-light">
            <span>{{ t('ទំនាក់ទំនង និងផែនទីវត្ត', 'Contact & Map') }}</span>
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-wide {
  width: 100%;
  max-width: 1360px;
  margin-inline: auto;
  padding-inline: clamp(20px, 4vw, 52px);
}

/* =========================================================
   BAND 1: CLEAN SIDE-BY-SIDE TEXT + GOLDEN TEMPLE SHOWCASE
   ========================================================= */
.home-story {
  padding-block: clamp(72px, 7.5vw, 112px);
}

.story-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(32px, 4.5vw, 64px);
  align-items: stretch;
}

.story-text {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
}

.story-title {
  font-family: var(--font-heading);
  font-size: clamp(1.9rem, 3.1vw, 2.75rem);
  font-weight: 700;
  color: #ffffff;
  line-height: 1.32;
  margin-bottom: 18px;
}

.story-lead {
  font-size: 1.01rem;
  color: var(--text-secondary);
  line-height: 1.9;
  margin-bottom: 24px;
}

.abbot-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 18px 12px 12px;
  border-radius: 9999px;
  background: rgba(255, 245, 235, 0.055);
  border: 1px solid rgba(255, 214, 153, 0.22);
  margin-bottom: 26px;
}

.abbot-row img {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center 26%;
  border: 2px solid var(--gold-300);
  flex-shrink: 0;
}

.abbot-row span {
  display: block;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--gold-300);
}

.abbot-row strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 0.98rem;
  color: #ffffff;
}

.story-metrics {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  padding-block: 20px;
  border-block: 1px solid rgba(255, 214, 153, 0.18);
  margin-bottom: 28px;
}

.metric-cell + .metric-cell {
  border-left: 1px solid rgba(255, 214, 153, 0.18);
  padding-left: 16px;
}

.metric-cell strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.2rem;
  color: var(--gold-300);
  margin-bottom: 3px;
}

.metric-cell span {
  display: block;
  font-size: 0.78rem;
  color: var(--text-secondary);
  line-height: 1.45;
}

.story-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

/* Right Half: Full-Height Golden Pagoda Visual */
.stage-canvas {
  position: relative;
  min-height: 520px;
  border-radius: 30px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px 26px 26px;
  border: 1px solid rgba(255, 214, 153, 0.28);
  box-shadow: var(--shadow-lg);
}

.stage-canvas__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 42%;
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.stage-canvas:hover .stage-canvas__img {
  transform: scale(1.04);
}

.stage-canvas__scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(24, 6, 2, 0.48) 0%, rgba(24, 6, 2, 0.08) 44%, rgba(24, 6, 2, 0.92) 100%);
}

.stage-canvas__frame {
  position: absolute;
  inset: 12px;
  border-radius: 20px;
  border: 1px solid rgba(255, 214, 153, 0.22);
  pointer-events: none;
  z-index: 1;
}

.stage-canvas__top {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.stage-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 14px;
  border-radius: 9999px;
  background: rgba(24, 6, 2, 0.65);
  border: 1px solid rgba(255, 214, 153, 0.32);
  color: var(--gold-300);
  font-size: 0.78rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.stage-3d-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.32);
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  backdrop-filter: blur(12px);
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.stage-3d-btn:hover {
  background: #ffffff;
  color: #170602;
  transform: translateY(-1px);
}

.stage-quote {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 18px 20px;
  border-radius: 20px;
  background: rgba(24, 6, 2, 0.64);
  border: 1px solid rgba(255, 214, 153, 0.28);
  backdrop-filter: blur(14px);
}

.stage-quote__icon {
  color: var(--gold-300);
  flex-shrink: 0;
  margin-top: 3px;
}

.stage-quote__pali {
  font-family: var(--font-heading);
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--gold-300);
  margin-bottom: 4px;
}

.stage-quote__kh {
  font-size: 0.94rem;
  color: #ffffff;
  line-height: 1.65;
  margin-bottom: 4px;
}

.stage-quote__src {
  font-style: normal;
  font-size: 0.78rem;
  color: rgba(255, 232, 208, 0.78);
}

/* =========================================================
   BAND 2: OPEN DAILY SCHEDULE STRIP + VISUAL FESTIVAL POSTERS
   ========================================================= */
.home-life {
  padding-block: clamp(72px, 7.5vw, 108px);
}

.rhythm-block {
  margin-bottom: clamp(56px, 6vw, 84px);
}

.life-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 30px;
}

.life-head__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.life-title {
  font-family: var(--font-heading);
  font-size: clamp(1.65rem, 2.7vw, 2.3rem);
  font-weight: 700;
  color: #ffffff;
  line-height: 1.38;
}

/* Open 4-Column Architectural Schedule Strip (No Bulky Box Card) */
.rhythm-strip {
  list-style: none;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-block: 1px solid rgba(255, 214, 153, 0.22);
}

.rhythm-slot {
  padding: 26px 24px;
  transition: background-color 0.22s ease;
}

.rhythm-slot:hover {
  background: rgba(255, 245, 235, 0.04);
}

.rhythm-slot + .rhythm-slot {
  border-left: 1px solid rgba(255, 214, 153, 0.18);
}

.rhythm-slot__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 14px;
}

.rhythm-index {
  font-family: var(--font-heading);
  font-size: 0.78rem;
  font-weight: 700;
  color: rgba(255, 208, 138, 0.55);
  letter-spacing: 0.06em;
}

.rhythm-time {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 9999px;
  background: rgba(232, 99, 10, 0.18);
  border: 1px solid rgba(255, 214, 153, 0.28);
  color: var(--gold-300);
  font-size: 0.8rem;
  font-weight: 700;
}

.rhythm-desc {
  font-size: 0.94rem;
  color: #ffffff;
  line-height: 1.7;
}

/* Infinite Running Festival Poster Marquee */
.poster-marquee {
  position: relative;
  overflow: hidden;
  padding-block: 10px 14px;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 5%, #000 95%, transparent 100%);
}

.poster-track {
  display: flex;
  gap: 18px;
  width: max-content;
  animation: festivalMarquee 36s linear infinite;
  will-change: transform;
}

.poster-marquee:hover .poster-track,
.poster-marquee:focus-within .poster-track {
  animation-play-state: paused;
}

@keyframes festivalMarquee {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

.poster-card {
  position: relative;
  flex: 0 0 248px;
  border-radius: 22px;
  overflow: hidden;
  aspect-ratio: 3 / 4;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 16px;
  border: 1px solid rgba(255, 214, 153, 0.22);
  background: #230903;
  box-shadow: var(--shadow-md);
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.24s ease, box-shadow 0.3s ease;
}

.poster-card:hover {
  transform: translateY(-6px);
  border-color: var(--gold-300);
  box-shadow: 0 24px 48px rgba(10, 2, 0, 0.5);
}

.poster-card__sheen {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 28%,
    rgba(255, 232, 194, 0.24) 48%,
    transparent 68%
  );
  transform: translateX(-130%);
  transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
}

.poster-card:hover .poster-card__sheen {
  transform: translateX(130%);
}

.poster-card__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.poster-card:hover .poster-card__img {
  transform: scale(1.07);
}

.poster-card__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(24, 6, 2, 0.35) 0%,
    rgba(24, 6, 2, 0.08) 42%,
    rgba(24, 6, 2, 0.94) 100%
  );
}

.poster-card__month {
  position: relative;
  z-index: 1;
  align-self: flex-start;
  padding: 5px 11px;
  border-radius: 9999px;
  background: rgba(24, 6, 2, 0.72);
  border: 1px solid rgba(255, 214, 153, 0.36);
  color: var(--gold-300);
  font-size: 0.74rem;
  font-weight: 600;
  backdrop-filter: blur(8px);
}

.poster-card__info {
  position: relative;
  z-index: 1;
}

.poster-card__info h3 {
  font-family: var(--font-heading);
  font-size: 1.02rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.4;
  margin-bottom: 4px;
}

.poster-card__info span {
  display: block;
  font-size: 0.76rem;
  color: rgba(255, 232, 208, 0.85);
}

/* =========================================================
   BAND 3: FULL-BLEED CINEMATIC CLOSING APPEAL BAND
   ========================================================= */
.home-appeal-band {
  position: relative;
  width: 100%;
  padding-block: clamp(84px, 9vw, 132px);
  overflow: hidden;
  border-top: 1px solid rgba(255, 214, 153, 0.22);
}

.home-appeal__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.home-appeal__bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 46%;
  transform: scale(1.03);
}

.home-appeal__scrim {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 50% 45%, rgba(28, 6, 2, 0.56) 0%, rgba(28, 6, 2, 0.88) 100%),
    linear-gradient(180deg, rgba(44, 11, 3, 0.78) 0%, rgba(28, 6, 2, 0.35) 45%, rgba(30, 7, 2, 0.92) 100%);
}

.home-appeal__center {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 820px;
}

.appeal-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  border-radius: 9999px;
  background: rgba(24, 6, 2, 0.62);
  border: 1px solid rgba(255, 214, 153, 0.4);
  color: var(--gold-300);
  font-size: 0.82rem;
  font-weight: 600;
  backdrop-filter: blur(12px);
  margin-bottom: 18px;
}

.appeal-title {
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 3.4vw, 2.95rem);
  font-weight: 700;
  color: #ffffff;
  line-height: 1.3;
  text-shadow: 0 10px 30px rgba(10, 2, 0, 0.55);
  margin-bottom: 14px;
}

.appeal-desc {
  font-size: clamp(0.96rem, 1.2vw, 1.08rem);
  color: rgba(255, 246, 238, 0.92);
  line-height: 1.8;
  max-width: 660px;
  margin-bottom: 30px;
}

.appeal-meter {
  width: 100%;
  max-width: 520px;
  margin-bottom: 30px;
}

.appeal-meter__meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 10px;
}

.appeal-meter__meta strong {
  font-family: var(--font-heading);
  font-size: 1.6rem;
  color: #ffffff;
  text-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
}

.appeal-meter__meta span {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--gold-300);
}

.appeal-bar {
  height: 10px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 214, 153, 0.28);
  overflow: hidden;
  backdrop-filter: blur(6px);
}

.appeal-bar__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #ffdf9e 0%, #f79226 100%);
  box-shadow: 0 0 18px rgba(247, 146, 38, 0.75);
}

.home-appeal__actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
}

/* =========================================================
   RESPONSIVE
   ========================================================= */
@media (max-width: 1120px) {
  .rhythm-strip {
    grid-template-columns: repeat(2, 1fr);
  }

  .rhythm-slot:nth-child(3) {
    border-left: none;
  }

  .rhythm-slot:nth-child(n + 3) {
    border-top: 1px solid rgba(255, 214, 153, 0.18);
  }
}

@media (max-width: 1024px) {
  .story-split,
  .home-appeal__content {
    grid-template-columns: 1fr;
  }

  .stage-canvas {
    min-height: 400px;
  }
}

@media (max-width: 680px) {
  .stage-canvas {
    min-height: 360px;
    padding: 18px;
    border-radius: 24px;
  }

  .stage-canvas__frame {
    inset: 8px;
    border-radius: 16px;
  }

  .story-metrics {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .metric-cell + .metric-cell {
    border-left: none;
    border-top: 1px solid rgba(255, 214, 153, 0.16);
    padding-left: 0;
    padding-top: 12px;
  }

  .story-actions {
    width: 100%;
  }

  .story-actions .btn {
    flex: 1 1 200px;
  }

  .rhythm-strip {
    grid-template-columns: 1fr;
  }

  .rhythm-slot {
    padding: 18px 8px;
  }

  .rhythm-slot + .rhythm-slot {
    border-left: none;
    border-top: 1px solid rgba(255, 214, 153, 0.18);
  }

  .life-head {
    gap: 14px;
    margin-bottom: 20px;
  }

  .life-head__actions .btn {
    padding: 8px 14px;
    font-size: 0.82rem;
  }

  .poster-marquee {
    padding-block: 6px 10px;
    -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 3%, #000 97%, transparent 100%);
    mask-image: linear-gradient(90deg, transparent 0%, #000 3%, #000 97%, transparent 100%);
  }

  .poster-card {
    flex: 0 0 156px;
    aspect-ratio: 4 / 4.6;
    border-radius: 16px;
    padding: 11px;
  }

  .poster-card__month {
    font-size: 0.68rem;
    padding: 3px 9px;
  }

  .poster-card__info h3 {
    font-size: 0.86rem;
    line-height: 1.35;
  }

  .poster-card__info span {
    font-size: 0.7rem;
  }

  .poster-track {
    gap: 12px;
    animation-duration: 24s;
  }

  .home-appeal__actions {
    width: 100%;
  }

  .home-appeal__actions .btn {
    flex: 1 1 200px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .poster-track {
    animation: none;
  }
}
</style>
