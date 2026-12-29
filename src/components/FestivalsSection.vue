<script setup>
import { ref, computed, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  Sparkles,
  ArrowUpRight,
  CalendarDays,
  HeartHandshake,
  X,
  Clock,
  Info,
  GripHorizontal,
  Home,
  ChevronRight,
} from 'lucide-vue-next'
import EditorialArticle from './EditorialArticle.vue'
import { festivals } from '../data/pagodaData'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const activeFilter = ref('all')
const selectedFestival = ref(null)

// Draggable modal state
const dragOffset = ref({ x: 0, y: 0 })
const isDragging = ref(false)
let dragStart = { x: 0, y: 0 }
let originOffset = { x: 0, y: 0 }

const filters = [
  { id: 'all', label: 'កម្មវិធីបុណ្យទាំងអស់', labelEn: 'All Festivals' },
  { id: 'annual', label: 'បុណ្យធំប្រចាំឆ្នាំ', labelEn: 'Annual Festivals' },
  { id: 'monthly', label: 'ថ្ងៃសីលប្រចាំខែ', labelEn: 'Monthly Holy Days' },
  { id: 'temple', label: 'កម្មវិធីកសាងវត្ត', labelEn: 'Temple Building' },
]

const filteredFestivals = computed(() => {
  if (activeFilter.value === 'all') return festivals
  return festivals.filter((f) => f.category === activeFilter.value)
})

const annualCount = computed(() => festivals.filter((f) => f.category === 'annual').length)
const templeCount = computed(() => festivals.filter((f) => f.category === 'temple').length)

const modalDragStyle = computed(() => ({
  transform: `translate3d(${dragOffset.value.x}px, ${dragOffset.value.y}px, 0)`,
}))

const onPointerMove = (e) => {
  if (!isDragging.value) return
  dragOffset.value = {
    x: originOffset.x + (e.clientX - dragStart.x),
    y: originOffset.y + (e.clientY - dragStart.y),
  }
}

const onPointerUp = () => {
  isDragging.value = false
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
}

const startDrag = (e) => {
  if (window.innerWidth <= 640 || e.target.closest('.modal-close')) return
  isDragging.value = true
  dragStart = { x: e.clientX, y: e.clientY }
  originOffset = { ...dragOffset.value }
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
}

const openFestival = (festival) => {
  dragOffset.value = { x: 0, y: 0 }
  selectedFestival.value = festival
  document.body.style.overflow = 'hidden'
}

const closeFestival = () => {
  onPointerUp()
  selectedFestival.value = null
  document.body.style.overflow = ''
}

onUnmounted(() => {
  onPointerUp()
  document.body.style.overflow = ''
})
</script>

<template>
  <div id="festivals" class="festivals-wrap">
    <!-- Full-Bleed Festival Breadcrumb Hero Banner -->
    <header class="festival-hero">
      <div class="festival-hero__bg" aria-hidden="true">
        <img
          src="/images/buddhist-festival.jpg"
          alt="ពិធីដង្ហែប្រទីបក្នុងកម្មវិធីបុណ្យព្រះពុទ្ធសាសនា"
          fetchpriority="high"
        />
        <div class="festival-hero__scrim"></div>
      </div>

      <div class="festivals-wide festival-hero__inner">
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
              {{ t('កម្មវិធីបុណ្យ', 'Festivals') }}
            </li>
          </ol>
        </nav>

        <div class="festival-hero__content">
          <div class="festival-hero__text">
            <span class="hero-eyebrow">
              <Sparkles :size="14" />
              <span>{{ t('ប្រតិទិនពុទ្ធសាសនាប្រចាំវត្ត', 'Monastery Buddhist Calendar') }}</span>
            </span>

            <h1 class="festival-hero__title">
              {{ t('កម្មវិធីបុណ្យ និងពិធីសាសនាផ្សេងៗ', 'Buddhist Festivals & Sacred Ceremonies') }}
            </h1>

            <p class="festival-hero__subtitle">
              {{
                t(
                  'សូមអញ្ជើញពុទ្ធបរិស័ទជិតឆ្ងាយចូលរួមក្នុងពិធីបុណ្យប្រពៃណីព្រះពុទ្ធសាសនា ដូចជា មាឃបូជា ចូលឆ្នាំខ្មែរ វិសាខបូជា ភ្ជុំបិណ្ឌ និងកឋិនទាន ដើម្បីសន្សំបុណ្យកុសល និងរក្សាវប្បធម៌ដ៏ផូរផង់របស់ជាតិខ្មែរ។',
                  'Join our monastery community for traditional Khmer Buddhist festivals, chanting, merit-making, and candlelight processions throughout the year.'
                )
              }}
            </p>
          </div>

          <div class="festival-hero__side">
            <div class="hero-highlights">
              <div class="hero-stat">
                <strong>{{ annualCount }} ពិធី</strong>
                <span>{{ t('បុណ្យធំប្រចាំឆ្នាំ', 'Major Annual') }}</span>
              </div>
              <div class="hero-stat">
                <strong>៤ ដង/ខែ</strong>
                <span>{{ t('ពិធីថ្ងៃសីល', 'Monthly Holy Days') }}</span>
              </div>
              <div class="hero-stat">
                <strong>{{ templeCount }} កម្មវិធី</strong>
                <span>{{ t('កម្មវិធីកសាងវត្ត', 'Temple Building') }}</span>
              </div>
            </div>

            <RouterLink to="/contact" class="btn btn--gold hero-cta">
              <span>{{ t('ទំនាក់ទំនងចូលរួមចាប់មគ្គផល', 'Contact to Participate') }}</span>
              <ArrowUpRight :size="16" />
            </RouterLink>

            <RouterLink to="/calendar" class="btn btn--outline-light hero-cta">
              <CalendarDays :size="16" />
              <span>{{ t('ប្រតិទិន ២០២៧', '2027 Calendar') }}</span>
              <ArrowUpRight :size="16" />
            </RouterLink>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Festivals Catalog Section -->
    <section class="section section--crimson festivals-body">
      <div class="festivals-wide">
        <!-- Filter Bar -->
        <div class="catalog-top">
          <div class="filter-bar" role="group" aria-label="ច្រោះកម្មវិធីបុណ្យ">
            <button
              v-for="f in filters"
              :key="f.id"
              type="button"
              class="filter-pill"
              :class="{ 'filter-pill--active': activeFilter === f.id }"
              @click="activeFilter = f.id"
            >
              {{ t(f.label, f.labelEn) }}
            </button>
          </div>
          <span class="catalog-count">
            {{ t(`បង្ហាញ ${filteredFestivals.length} កម្មវិធីបុណ្យ`, `Showing ${filteredFestivals.length} festivals`) }}
          </span>
        </div>
      </div>

      <!-- Stacked Full-Bleed Edge-to-Edge Photos + Editorial 2-Column Descriptions -->
      <div class="festival-stories">
        <article
          v-for="(festival, idx) in filteredFestivals"
          :key="festival.id"
          class="festival-story"
          :class="{ 'festival-story--first': idx === 0 }"
        >
          <!-- 100% Edge-to-Edge Full-Width Image (Zero Side Margins, Zero Text Overlay) -->
          <div
            class="festival-story__banner"
            :style="festival.imageBg ? { backgroundColor: festival.imageBg } : undefined"
          >
            <img
              v-if="festival.imageFit === 'contain'"
              :src="festival.image"
              alt=""
              aria-hidden="true"
              class="festival-story__ambient"
            />
            <img
              :src="festival.image"
              :alt="festival.buddhaAlt"
              :class="[
                'festival-story__img',
                { 'festival-story__img--contain': festival.imageFit === 'contain' },
              ]"
              loading="lazy"
            />
          </div>

          <!-- Clean Researched 2-Column Editorial Text Below Image -->
          <div class="festivals-wide festival-story__body">
            <div class="festival-story__meta">
              <span class="festival-meta-pill">
                <CalendarDays :size="14" />
                <span>
                  {{ t(festival.monthBadge, festival.monthBadgeEn || festival.monthBadge) }} •
                  {{ t(festival.khmerDate, festival.khmerDateEn || festival.khmerDate) }}
                </span>
              </span>
              <span class="festival-meta-cat">
                {{ t(festival.categoryLabel, festival.categoryLabelEn || festival.categoryLabel) }}
              </span>
            </div>

            <EditorialArticle
              :title="festival.name"
              :title-en="festival.nameEn"
              :paragraphs="festival.editorialParagraphs"
            >
              <template #footer>
                <div class="festival-story__actions">
                  <button
                    type="button"
                    class="festival-detail-cta"
                    @click="openFestival(festival)"
                  >
                    <span>{{ t('មើលកម្មវិធីលម្អិត', 'View Schedule & Details') }}</span>
                  </button>

                  <RouterLink
                    v-if="festival.category === 'temple'"
                    to="/donate"
                    class="btn btn--outline-light festival-donate-cta"
                  >
                    <HeartHandshake :size="16" />
                    <span>{{ t('ចូលរួមឧបត្ថម្ភ ($50/m²)', 'Support Temple Fund ($50/m²)') }}</span>
                  </RouterLink>
                </div>
              </template>
            </EditorialArticle>
          </div>
        </article>
      </div>
    </section>

    <!-- Festival Detail Modal -->
    <Teleport to="body">
      <transition name="modal-fade">
        <div
          v-if="selectedFestival"
          class="modal-backdrop"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="`modal-${selectedFestival.id}`"
          @click.self="closeFestival"
        >
          <div
            class="modal-panel"
            :class="{ 'modal-panel--dragging': isDragging }"
            :style="modalDragStyle"
          >
            <div
              class="modal-header"
              title="ចុចអូសដើម្បីរំកិលផ្ទាំងនេះ"
              @pointerdown="startDrag"
            >
              <div>
                <span class="modal-drag-hint">
                  <GripHorizontal :size="14" />
                  <span>{{ selectedFestival.khmerDate }}</span>
                </span>
                <h3 :id="`modal-${selectedFestival.id}`" class="modal-title">
                  {{ selectedFestival.name }}
                </h3>
              </div>
              <button
                type="button"
                class="modal-close"
                aria-label="បិទផ្ទាំងព័ត៌មាន"
                @click="closeFestival"
              >
                <X :size="20" />
              </button>
            </div>

            <div class="modal-body">
              <div
                v-if="selectedFestival.image"
                class="modal-banner"
                :style="selectedFestival.imageBg ? { backgroundColor: selectedFestival.imageBg } : undefined"
              >
                <img
                  :src="selectedFestival.image"
                  :alt="selectedFestival.buddhaAlt"
                  :class="{ 'img--contain': selectedFestival.imageFit === 'contain' }"
                />
              </div>

              <p class="modal-desc">{{ selectedFestival.fullDescription }}</p>

              <div class="modal-section">
                <h4>
                  <Clock :size="17" />
                  <span>កម្មវិធីបុណ្យលម្អិត</span>
                </h4>
                <ul class="modal-schedule">
                  <li v-for="(step, idx) in selectedFestival.schedule" :key="idx">
                    {{ step }}
                  </li>
                </ul>
              </div>

              <div class="modal-note">
                <Info :size="18" class="modal-note__icon" />
                <p><strong>ចំណាំសម្រាប់ពុទ្ធបរិស័ទ៖</strong> {{ selectedFestival.etiquette }}</p>
              </div>
            </div>

            <div class="modal-footer">
              <RouterLink
                v-if="selectedFestival.category === 'temple'"
                to="/donate"
                class="btn btn--gold"
                @click="closeFestival"
              >
                <span>{{ t('ចូលរួមឧបត្ថម្ភ ($50/m²)', 'Support Temple Fund ($50/m²)') }}</span>
                <ArrowUpRight :size="16" />
              </RouterLink>
              <button type="button" class="btn btn--primary" @click="closeFestival">
                {{ t('បិទផ្ទាំងនេះ', 'Close') }}
              </button>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </div>
</template>

<style scoped>
.festivals-wrap {
  width: 100%;
}

.festivals-wide {
  width: 100%;
  max-width: 1340px;
  margin-inline: auto;
  padding-inline: clamp(20px, 4vw, 48px);
}

/* =========================================================
   FULL-BLEED BREADCRUMB HERO BANNER
   ========================================================= */
.festival-hero {
  position: relative;
  min-height: clamp(390px, 48vh, 500px);
  display: flex;
  align-items: flex-end;
  padding-top: calc(var(--nav-height) + 56px);
  padding-bottom: clamp(36px, 4.5vw, 56px);
  overflow: hidden;
  background-color: #2b0b03;
}

.festival-hero__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.festival-hero__bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 46%;
  transform: scale(1.02);
}

.festival-hero__scrim {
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

.festival-hero__inner {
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

.festival-hero__content {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
}

.festival-hero__text {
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

.festival-hero__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.6vw, 3.1rem);
  font-weight: 700;
  line-height: 1.28;
  color: #ffffff;
  text-shadow: 0 8px 26px rgba(15, 3, 1, 0.52);
  margin-bottom: 12px;
}

.festival-hero__subtitle {
  font-size: clamp(0.95rem, 1.15vw, 1.04rem);
  color: rgba(255, 245, 236, 0.9);
  line-height: 1.8;
}

.festival-hero__side {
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
  min-width: 124px;
}

.hero-stat strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.1rem;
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
   CATALOG SECTION & FILTER BAR
   ========================================================= */
.festivals-body {
  padding-top: clamp(48px, 5vw, 68px);
  padding-bottom: clamp(72px, 7vw, 104px);
}

.catalog-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 30px;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.catalog-count {
  font-size: 0.86rem;
  color: var(--text-muted);
}

.filter-pill {
  padding: 9px 20px;
  border-radius: var(--radius-pill);
  border: 1px solid rgba(255, 214, 153, 0.35);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.filter-pill:hover,
.filter-pill--active,
.filter-pill--active:hover {
  background: #ffffff;
  border-color: #ffffff;
  color: #140602;
  font-weight: 700;
}

.filter-pill:hover {
  transform: translateY(-1px);
}

.festival-stories {
  display: flex;
  flex-direction: column;
}

.festival-story {
  padding-bottom: clamp(56px, 6vw, 88px);
}

.festival-story + .festival-story {
  padding-top: clamp(20px, 2.5vw, 32px);
  border-top: 1px solid rgba(255, 214, 153, 0.16);
}

.festival-story__banner {
  position: relative;
  width: 100%;
  height: clamp(260px, 46vw, 600px);
  overflow: hidden;
  background: #1e0702;
  border-block: 1px solid rgba(255, 214, 153, 0.16);
}

.festival-story__ambient {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(30px) saturate(1.18);
  transform: scale(1.15);
  opacity: 0.56;
  pointer-events: none;
}

.festival-story__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  display: block;
}

.festival-story__img--contain {
  position: relative;
  z-index: 1;
  object-fit: contain;
  object-position: center center;
}

.festival-story__body {
  padding-top: clamp(28px, 3.5vw, 44px);
}

.festival-story__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 10px 14px;
  margin-bottom: 14px;
}

.festival-meta-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 14px;
  border-radius: 9999px;
  background: rgba(232, 99, 10, 0.16);
  border: 1px solid rgba(255, 208, 138, 0.3);
  color: var(--gold-300);
  font-size: 0.84rem;
  font-weight: 600;
}

.festival-meta-cat {
  font-size: 0.82rem;
  font-weight: 500;
  color: var(--text-muted);
}

.festival-story__actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid rgba(255, 214, 153, 0.14);
}

.festival-detail-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 11px 28px;
  border-radius: 9999px;
  background: linear-gradient(135deg, #9b2210, #bd3615);
  border: 1px solid rgba(255, 208, 138, 0.42);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.94rem;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(10, 2, 0, 0.34);
  transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
}

.festival-detail-cta:hover {
  transform: translateY(-2px);
  background: linear-gradient(135deg, #b32812, #d44419);
  border-color: var(--gold-300);
}

.festival-donate-cta {
  padding: 10px 22px;
  font-size: 0.92rem;
}

.modal-banner {
  border-radius: var(--radius-md);
  overflow: hidden;
  margin-bottom: 18px;
  max-height: 300px;
  background: #2b0c04;
  border: 1px solid var(--border-warm);
}

.modal-banner img {
  width: 100%;
  max-height: 300px;
  object-fit: cover;
  display: block;
}

.modal-banner img.img--contain {
  object-fit: contain;
}

/* Modal */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 300;
  background: rgba(24, 3, 5, 0.76);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-panel {
  width: 100%;
  max-width: 620px;
  max-height: 90vh;
  overflow-y: auto;
  background: #421004;
  color: var(--text-primary);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-warm);
  box-shadow: var(--shadow-lg);
  will-change: transform;
}

.modal-panel--dragging {
  user-select: none;
  box-shadow: 0 32px 72px rgba(10, 2, 0, 0.65);
  border-color: rgba(255, 214, 153, 0.5);
}

.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 22px 26px 18px;
  background: linear-gradient(135deg, #6b1d06, #3d0f03);
  color: #ffffff;
  cursor: default;
  touch-action: none;
  user-select: none;
}

.modal-drag-hint {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.84rem;
  color: var(--gold-300);
  margin-bottom: 4px;
}

.modal-title {
  font-family: var(--font-heading);
  font-size: 1.38rem;
  line-height: 1.45;
}

.modal-close {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    transform 0.3s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.25s ease;
}

.modal-close:hover {
  background: var(--robe-500);
  border-color: rgba(255, 224, 168, 0.8);
  transform: scale(1.12) rotate(90deg);
  box-shadow: 0 0 0 6px rgba(232, 99, 10, 0.28);
}

.modal-close:active {
  transform: scale(0.95) rotate(90deg);
}

.modal-body {
  padding: 24px 26px;
}

.modal-desc {
  color: var(--text-secondary);
  margin-bottom: 22px;
  line-height: 1.85;
}

.modal-section h4 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-heading);
  font-size: 1.05rem;
  color: var(--gold-300);
  margin-bottom: 12px;
}

.modal-schedule {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 22px;
}

.modal-schedule li {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-warm);
  border-left: 3px solid var(--robe-500);
  padding: 11px 14px;
  border-radius: var(--radius-sm);
  font-size: 0.93rem;
  color: var(--text-primary);
}

.modal-note {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 14px 16px;
  background: rgba(232, 99, 10, 0.14);
  border: 1px solid rgba(255, 208, 138, 0.28);
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
  color: #fff3e3;
}

.modal-note__icon {
  color: var(--gold-300);
  flex-shrink: 0;
  margin-top: 2px;
}

.modal-footer {
  padding: 16px 26px 22px;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 10px;
  border-top: 1px solid var(--border-warm);
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.26s ease;
}

.modal-fade-enter-active .modal-panel,
.modal-fade-leave-active .modal-panel {
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.26s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-from .modal-panel {
  transform: scale(0.93) translateY(16px);
  opacity: 0;
}

.modal-fade-leave-to .modal-panel {
  transform: scale(0.96) translateY(8px);
  opacity: 0;
}

@media (max-width: 980px) {
  .festival-hero__content {
    flex-direction: column;
    align-items: flex-start;
  }

  .festival-hero__side {
    align-items: flex-start;
  }
}

@media (max-width: 768px) {
  .festival-story__banner {
    height: clamp(230px, 60vw, 360px);
  }
}

@media (max-width: 640px) {
  .festival-hero {
    min-height: 310px;
    padding-top: calc(var(--nav-height) + 26px);
    padding-bottom: 28px;
  }

  .festival-hero__inner {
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

  .festival-hero__title {
    font-size: clamp(1.42rem, 5.8vw, 1.72rem);
    margin-bottom: 8px;
  }

  .festival-hero__subtitle {
    font-size: 0.85rem;
    line-height: 1.7;
  }

  .festival-hero__content {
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

  .filter-pill {
    padding: 8px 15px;
    font-size: 0.85rem;
  }

  .modal-backdrop {
    padding: 12px;
  }

  .modal-header {
    padding: 18px 18px 14px;
  }

  .modal-title {
    font-size: 1.18rem;
  }

  .modal-body {
    padding: 18px;
  }

  .modal-footer {
    padding: 14px 18px 18px;
  }
}
</style>
