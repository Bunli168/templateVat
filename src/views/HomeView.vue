<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ArrowUpRight,
  ScrollText,
  BookOpen,
  CalendarHeart,
  Images,
  HeartHandshake,
  Clock,
} from 'lucide-vue-next'
import HeroSection from '../components/HeroSection.vue'
import EditorialArticle from '../components/EditorialArticle.vue'
import EditorialShowcaseCarousel from '../components/EditorialShowcaseCarousel.vue'
import {
  pagodaHistory,
  abbotData,
  dailySchedule,
  festivals,
  donationData,
  editorialShowcaseSlides,
} from '../data/pagodaData'
import { useI18n } from '../composables/useI18n'

const { t, isEn } = useI18n()

const keySchedule = dailySchedule.filter((_, idx) => [1, 3, 4, 5].includes(idx))
const featuredFestivals = festivals.filter((f) => f.category === 'annual').slice(0, 6)
const activeFestivalId = ref(featuredFestivals[0]?.id || '')
const activeFestival = computed(
  () => featuredFestivals.find((f) => f.id === activeFestivalId.value) || featuredFestivals[0]
)
const activeFestivalIndex = computed(() =>
  Math.max(0, featuredFestivals.findIndex((f) => f.id === activeFestival.value?.id))
)
const formatTwoDigits = (n) => String(n).padStart(2, '0')
const selectFestival = (id) => {
  activeFestivalId.value = id
}

const progressPercent = computed(() =>
  Math.min(100, Math.round((donationData.raisedAmount / donationData.goalAmount) * 100))
)
const formattedRaised = computed(() => `$${donationData.raisedAmount.toLocaleString('en-US')}`)
const formattedGoal = computed(() => `$${donationData.goalAmount.toLocaleString('en-US')}`)
</script>

<template>
  <div class="home-page">
    <HeroSection />

    <!-- Band 1: Full-Width Photo-Above-Text Showcase + 2-Column Khmer Editorial History -->
    <section class="section home-story">
      <div class="home-showcase-bleed">
        <EditorialShowcaseCarousel
          :slides="editorialShowcaseSlides"
          aria-label="ទិដ្ឋភាពវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា"
        />
      </div>

      <div class="home-wide">
        <div class="story-editorial-block">
          <EditorialArticle
            :title="pagodaHistory.editorialTitle"
            :title-en="pagodaHistory.editorialTitleEn"
            :paragraphs="pagodaHistory.editorialParagraphs"
          >
            <template #footer>
              <div class="story-metrics">
                <div v-for="stat in pagodaHistory.stats" :key="stat.value" class="metric-cell">
                  <strong>{{ t(stat.value, stat.valueEn || stat.value) }}</strong>
                  <span>{{ t(stat.label, stat.labelEn || stat.label) }}</span>
                </div>
              </div>

              <div class="story-bottom-row">
                <div class="abbot-row">
                  <img :src="abbotData.current.image" :alt="abbotData.current.title" loading="lazy" />
                  <div>
                    <span>{{ t('ព្រះគ្រូចៅអធិការស្ថាបនិក • ប្រធានហេរញ្ញិក', 'Founding Abbot & Treasurer') }}</span>
                    <strong>{{ abbotData.current.title }}</strong>
                  </div>
                </div>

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
            </template>
          </EditorialArticle>
        </div>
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
              <RouterLink to="/calendar" class="btn btn--outline-light">
                <CalendarHeart :size="16" />
                <span>{{ t('ប្រតិទិន ២០២៧', '2027 Calendar') }}</span>
              </RouterLink>
              <RouterLink to="/gallery" class="btn btn--outline-light">
                <Images :size="16" />
                <span>{{ t('កម្រងរូបភាព', 'Gallery') }}</span>
              </RouterLink>
            </div>
          </div>

          <!-- 1. Interactive Featured Festival Spotlight (Unobstructed Photo + Editorial Panel) -->
          <div v-if="activeFestival" class="fest-spotlight">
            <div
              class="fest-spotlight__media"
              :style="activeFestival.imageBg ? { backgroundColor: activeFestival.imageBg } : undefined"
            >
              <Transition name="fest-fade" mode="out-in">
                <div :key="activeFestival.id" class="fest-spotlight__stage">
                  <img
                    v-if="activeFestival.imageFit === 'contain'"
                    :src="activeFestival.image"
                    alt=""
                    aria-hidden="true"
                    class="fest-spotlight__ambient"
                  />
                  <img
                    :src="activeFestival.image"
                    :alt="t(activeFestival.name, activeFestival.nameEn || activeFestival.name)"
                    :class="[
                      'fest-spotlight__img',
                      { 'fest-spotlight__img--contain': activeFestival.imageFit === 'contain' },
                    ]"
                  />
                </div>
              </Transition>
            </div>

            <div class="fest-spotlight__body">
              <Transition name="fest-fade" mode="out-in">
                <div :key="`body-${activeFestival.id}`" class="fest-spotlight__content">
                  <div class="fest-spotlight__kicker">
                    <CalendarHeart :size="15" />
                    <span>
                      {{ t(activeFestival.monthBadge, activeFestival.monthBadgeEn || activeFestival.monthBadge) }} •
                      {{ t(activeFestival.khmerDate, activeFestival.khmerDateEn || activeFestival.khmerDate) }}
                    </span>
                  </div>

                  <h3 class="fest-spotlight__title" :class="{ 'is-en': isEn }">
                    {{ t(activeFestival.name, activeFestival.nameEn || activeFestival.name) }}
                  </h3>

                  <p class="fest-spotlight__desc">
                    {{
                      t(
                        activeFestival.editorialParagraphs?.[0]?.kh || activeFestival.fullDescription,
                        activeFestival.editorialParagraphs?.[0]?.en || activeFestival.fullDescription
                      )
                    }}
                  </p>

                  <ul v-if="activeFestival.schedule?.length" class="fest-spotlight__schedule">
                    <li v-for="(step, idx) in activeFestival.schedule.slice(0, 2)" :key="idx">
                      {{ step }}
                    </li>
                  </ul>
                </div>
              </Transition>

              <div class="fest-spotlight__footer">
                <RouterLink to="/festivals" class="fest-spotlight__cta">
                  <span>{{ t('មើលព័ត៌មានលម្អិត', 'View Full Details') }}</span>
                  <ArrowUpRight :size="16" />
                </RouterLink>
                <span class="fest-spotlight__counter">
                  {{ formatTwoDigits(activeFestivalIndex + 1) }} / {{ formatTwoDigits(featuredFestivals.length) }}
                </span>
              </div>
            </div>
          </div>

          <!-- 2. Clean 6-Card Photo-Above-Text Selector Grid -->
          <div class="fest-grid" role="list" :aria-label="t('ជ្រើសរើសពិធីបុណ្យប្រចាំឆ្នាំ', 'Select an annual festival')">
            <button
              v-for="(fest, idx) in featuredFestivals"
              :key="fest.id"
              type="button"
              role="listitem"
              class="fest-tile"
              :class="{ 'is-active': fest.id === activeFestival?.id }"
              :aria-pressed="fest.id === activeFestival?.id"
              @click="selectFestival(fest.id)"
            >
              <div
                class="fest-tile__media"
                :style="fest.imageBg ? { backgroundColor: fest.imageBg } : undefined"
              >
                <img
                  v-if="fest.imageFit === 'contain'"
                  :src="fest.image"
                  alt=""
                  aria-hidden="true"
                  class="fest-tile__ambient"
                />
                <img
                  :src="fest.image"
                  :alt="t(fest.name, fest.nameEn || fest.name)"
                  :class="[
                    'fest-tile__img',
                    { 'fest-tile__img--contain': fest.imageFit === 'contain' },
                  ]"
                  loading="lazy"
                />
              </div>

              <div class="fest-tile__dock">
                <div class="fest-tile__meta">
                  <span class="fest-tile__month">
                    {{ t(fest.monthBadge, fest.monthBadgeEn || fest.monthBadge) }}
                  </span>
                  <span class="fest-tile__num">{{ formatTwoDigits(idx + 1) }}</span>
                </div>
                <h4 class="fest-tile__title">{{ t(fest.name, fest.nameEn || fest.name) }}</h4>
                <span class="fest-tile__date">
                  {{ t(fest.khmerDate, fest.khmerDateEn || fest.khmerDate) }}
                </span>
              </div>
            </button>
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
   BAND 1: WIDESCREEN SHOWCASE + 2-COLUMN EDITORIAL HISTORY
   ========================================================= */
.home-story {
  padding-top: 0;
  padding-bottom: clamp(64px, 7vw, 104px);
}

.home-showcase-bleed {
  width: 100%;
  padding-inline: 0;
}

.story-editorial-block {
  margin-top: clamp(56px, 6.5vw, 88px);
  padding-top: clamp(52px, 6vw, 80px);
  border-top: 1px solid rgba(255, 214, 153, 0.2);
}

.story-bottom-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.abbot-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 18px 10px 10px;
  border-radius: 9999px;
  background: rgba(255, 245, 235, 0.055);
  border: 1px solid rgba(255, 214, 153, 0.22);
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
  margin-bottom: 24px;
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

/* Editorial Festival Spotlight + Clean 6-Card Selector Grid */
.fest-spotlight {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(255, 214, 153, 0.24);
  background: rgba(28, 7, 2, 0.72);
  box-shadow: var(--shadow-lg);
  margin-bottom: 24px;
}

.fest-spotlight__media {
  position: relative;
  aspect-ratio: 16 / 10;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background: #1e0702;
}

.fest-spotlight__stage {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.fest-spotlight__ambient,
.fest-tile__ambient {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(26px) saturate(1.18);
  transform: scale(1.15);
  opacity: 0.56;
  pointer-events: none;
}

.fest-spotlight__img,
.fest-tile__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  display: block;
}

.fest-spotlight__img--contain,
.fest-tile__img--contain {
  position: relative;
  z-index: 1;
  object-fit: contain;
  object-position: center center;
}

.fest-spotlight__body {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  padding: clamp(24px, 3vw, 36px);
  background:
    radial-gradient(circle at 92% 12%, rgba(247, 138, 30, 0.14) 0%, transparent 55%),
    rgba(32, 8, 3, 0.9);
  border-left: 1px solid rgba(255, 214, 153, 0.16);
}

.fest-spotlight__kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--gold-300);
  margin-bottom: 10px;
}

.fest-spotlight__title {
  font-family: var(--font-moul);
  font-weight: 400;
  font-size: clamp(1.3rem, 2.2vw, 1.75rem);
  line-height: 1.55;
  color: #ffd08a;
  margin-bottom: 12px;
}

.fest-spotlight__title.is-en {
  font-family: var(--font-heading);
  font-weight: 700;
  line-height: 1.35;
}

.fest-spotlight__desc {
  font-size: clamp(0.92rem, 1vw, 0.98rem);
  color: var(--text-secondary);
  line-height: 1.88;
  text-align: justify;
  margin-bottom: 16px;
}

.fest-spotlight__schedule {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-top: 14px;
  border-top: 1px solid rgba(255, 214, 153, 0.14);
}

.fest-spotlight__schedule li {
  position: relative;
  padding-left: 16px;
  font-size: 0.86rem;
  color: rgba(255, 240, 224, 0.88);
  line-height: 1.55;
}

.fest-spotlight__schedule li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 9px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--gold-400);
}

.fest-spotlight__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 214, 153, 0.16);
}

.fest-spotlight__cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 24px;
  border-radius: 9999px;
  background: linear-gradient(135deg, #9b2210, #bd3615);
  border: 1px solid rgba(255, 208, 138, 0.42);
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 600;
  box-shadow: 0 8px 20px rgba(10, 2, 0, 0.34);
  transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
}

.fest-spotlight__cta:hover {
  transform: translateY(-2px);
  background: linear-gradient(135deg, #b32812, #d44419);
  border-color: var(--gold-300);
}

.fest-spotlight__counter {
  font-size: 0.82rem;
  font-weight: 700;
  color: rgba(255, 208, 138, 0.72);
  letter-spacing: 0.08em;
  font-variant-numeric: tabular-nums;
}

.fest-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

.fest-tile {
  display: flex;
  flex-direction: column;
  text-align: left;
  padding: 0;
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid rgba(255, 214, 153, 0.2);
  background: rgba(30, 8, 3, 0.66);
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.24s ease, box-shadow 0.24s ease, background-color 0.24s ease;
}

.fest-tile:hover {
  transform: translateY(-3px);
  border-color: rgba(255, 208, 138, 0.5);
  box-shadow: var(--shadow-md);
}

.fest-tile.is-active {
  border-color: rgba(255, 208, 138, 0.85);
  background: rgba(58, 16, 5, 0.88);
  box-shadow: 0 14px 32px rgba(10, 2, 0, 0.48), 0 0 0 1px rgba(255, 208, 138, 0.35);
  transform: translateY(-2px);
}

.fest-tile__media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: #1e0702;
}

.fest-tile:hover .fest-tile__img {
  transform: scale(1.04);
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.fest-tile__dock {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 14px 16px 16px;
  width: 100%;
  border-top: 1px solid rgba(255, 214, 153, 0.14);
}

.fest-tile__meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.fest-tile__month {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 9999px;
  background: rgba(232, 99, 10, 0.18);
  border: 1px solid rgba(255, 214, 153, 0.28);
  color: var(--gold-300);
  font-size: 0.72rem;
  font-weight: 600;
}

.fest-tile__num {
  font-size: 0.74rem;
  font-weight: 700;
  color: rgba(255, 208, 138, 0.52);
  font-variant-numeric: tabular-nums;
}

.fest-tile.is-active .fest-tile__num {
  color: var(--gold-300);
}

.fest-tile__title {
  font-family: var(--font-heading);
  font-size: 0.98rem;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.45;
  margin: 2px 0 0;
}

.fest-tile__date {
  font-size: 0.78rem;
  color: var(--text-muted);
  line-height: 1.45;
}

.fest-fade-enter-active,
.fest-fade-leave-active {
  transition: opacity 0.22s ease;
}

.fest-fade-enter-from,
.fest-fade-leave-to {
  opacity: 0;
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
  .home-appeal__content {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 980px) {
  .fest-spotlight {
    grid-template-columns: 1fr;
  }

  .fest-spotlight__body {
    border-left: none;
    border-top: 1px solid rgba(255, 214, 153, 0.16);
  }

  .fest-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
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

  .home-appeal__actions {
    width: 100%;
  }

  .home-appeal__actions .btn {
    flex: 1 1 200px;
  }
}

@media (max-width: 560px) {
  .fest-spotlight__body {
    padding: 20px 18px;
  }

  .fest-grid {
    grid-template-columns: 1fr;
  }
}
</style>
