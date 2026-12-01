<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import {
  ArrowUpRight,
  X,
  ChevronUp,
  ChevronDown,
  Calendar,
  Images,
  LayoutGrid,
  Maximize2,
  Sparkles,
} from 'lucide-vue-next'
import { galleryItems } from '../data/pagodaData'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const activeCategory = ref('all')
const activeMonth = ref('all')
const activeAlbum = ref(null)
const activePhotoIndex = ref(0)
const lightboxMode = ref('scroll') // 'scroll' | 'grid'
const scrollContainerRef = ref(null)
const slideRefs = ref([])
let observer = null

const getAlbumPhotos = (album) => {
  if (album?.photos?.length) return album.photos
  return [{ id: `${album.id}-cover`, src: album.src, caption: album.title, captionEn: album.titleEn }]
}

const categories = computed(() => {
  const unique = [...new Set(galleryItems.map((i) => i.category))]
  return [
    { id: 'all', label: t('គ្រប់កម្មវិធី', 'All Events'), count: galleryItems.length },
    ...unique.map((cat) => {
      const sample = galleryItems.find((i) => i.category === cat)
      return {
        id: cat,
        label: t(cat, sample?.categoryEn || cat),
        count: galleryItems.filter((i) => i.category === cat).length,
      }
    }),
  ]
})

const months = computed(() => {
  const map = new Map()
  const sorted = [...galleryItems].sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  for (const album of sorted) {
    const key = album.monthKey || 'other'
    if (!map.has(key)) {
      map.set(key, {
        id: key,
        label: t(album.monthLabel || key, album.monthLabelEn || key),
        count: 0,
      })
    }
    map.get(key).count += 1
  }
  return [
    { id: 'all', label: t('គ្រប់កាលបរិច្ឆេទ', 'All Dates'), count: galleryItems.length },
    ...map.values(),
  ]
})

const filteredAlbums = computed(() => {
  return [...galleryItems]
    .filter((album) => {
      const matchCat = activeCategory.value === 'all' || album.category === activeCategory.value
      const matchMonth = activeMonth.value === 'all' || album.monthKey === activeMonth.value
      return matchCat && matchMonth
    })
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
})

const totalVisiblePhotos = computed(() =>
  filteredAlbums.value.reduce((sum, album) => sum + getAlbumPhotos(album).length, 0)
)

const activePhotos = computed(() => (activeAlbum.value ? getAlbumPhotos(activeAlbum.value) : []))

const resetFilters = () => {
  activeCategory.value = 'all'
  activeMonth.value = 'all'
}

const cleanupObserver = () => {
  if (observer) {
    observer.disconnect()
    observer = null
  }
}

const setupObserver = () => {
  cleanupObserver()
  const root = scrollContainerRef.value
  if (!root) return
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const idx = Number(entry.target.dataset.idx)
          if (!Number.isNaN(idx)) activePhotoIndex.value = idx
        }
      }
    },
    { root, threshold: 0.55 }
  )
  slideRefs.value.forEach((el) => {
    if (el) observer.observe(el)
  })
}

const scrollToSlide = (idx, behavior = 'smooth') => {
  const el = slideRefs.value[idx]
  if (el) {
    el.scrollIntoView({ behavior, block: 'center' })
    activePhotoIndex.value = idx
  }
}

const openAlbum = async (album, startIdx = 0) => {
  activeAlbum.value = album
  activePhotoIndex.value = startIdx
  lightboxMode.value = 'scroll'
  slideRefs.value = []
  document.body.style.overflow = 'hidden'
  await nextTick()
  scrollToSlide(startIdx, 'instant')
  setupObserver()
}

const closeAlbum = () => {
  cleanupObserver()
  activeAlbum.value = null
  activePhotoIndex.value = 0
  document.body.style.overflow = ''
}

const switchToScrollAt = async (idx) => {
  lightboxMode.value = 'scroll'
  slideRefs.value = []
  await nextTick()
  scrollToSlide(idx, 'instant')
  setupObserver()
}

const toggleLightboxMode = async () => {
  if (lightboxMode.value === 'scroll') {
    cleanupObserver()
    lightboxMode.value = 'grid'
  } else {
    await switchToScrollAt(activePhotoIndex.value)
  }
}

const prevPhoto = () => {
  if (!activeAlbum.value || activePhotoIndex.value <= 0) return
  scrollToSlide(activePhotoIndex.value - 1, 'smooth')
}

const nextPhoto = () => {
  if (!activeAlbum.value || activePhotoIndex.value >= activePhotos.value.length - 1) return
  scrollToSlide(activePhotoIndex.value + 1, 'smooth')
}

const handleKeydown = (e) => {
  if (!activeAlbum.value) return
  if (e.key === 'Escape') closeAlbum()
  else if (lightboxMode.value === 'scroll' && (e.key === 'ArrowUp' || e.key === 'ArrowLeft')) {
    e.preventDefault()
    prevPhoto()
  } else if (lightboxMode.value === 'scroll' && (e.key === 'ArrowDown' || e.key === 'ArrowRight')) {
    e.preventDefault()
    nextPhoto()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  cleanupObserver()
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <section id="gallery" class="section gallery-section">
    <div class="container">
      <!-- Dual Filter Toolbar: Event Category + Date / Month -->
      <div class="gallery-toolbar">
        <div class="toolbar-row">
          <div class="gallery-filters" role="group" aria-label="ច្រោះតាមប្រភេទកម្មវិធី">
            <button
              v-for="cat in categories"
              :key="cat.id"
              type="button"
              class="g-filter-pill"
              :class="{ 'g-filter-pill--active': activeCategory === cat.id }"
              @click="activeCategory = cat.id"
            >
              <span>{{ cat.label }}</span>
              <span class="g-filter-count">{{ cat.count }}</span>
            </button>
          </div>

          <span class="gallery-hint">
            <Maximize2 :size="14" />
            <span>
              {{
                t(
                  `បង្ហាញ ${filteredAlbums.length} អាល់ប៊ុម (${totalVisiblePhotos} រូបភាព)`,
                  `Showing ${filteredAlbums.length} albums (${totalVisiblePhotos} photos)`
                )
              }}
            </span>
          </span>
        </div>

        <div class="date-filter-row" role="group" aria-label="ច្រោះតាមកាលបរិច្ឆេទ">
          <span class="date-filter-label">
            <Calendar :size="14" />
            <span>{{ t('តាមកាលបរិច្ឆេទ៖', 'By Date:') }}</span>
          </span>
          <div class="date-pills">
            <button
              v-for="m in months"
              :key="m.id"
              type="button"
              class="date-pill"
              :class="{ 'date-pill--active': activeMonth === m.id }"
              @click="activeMonth = m.id"
            >
              <span>{{ m.label }}</span>
              <span class="date-pill__count">{{ m.count }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Empty Filter State -->
      <div v-if="filteredAlbums.length === 0" class="gallery-empty">
        <Sparkles :size="24" />
        <p>{{ t('មិនមានអាល់ប៊ុមសម្រាប់តម្រងនេះទេ។', 'No albums match the selected filters.') }}</p>
        <button type="button" class="btn btn--gold" @click="resetFilters">
          {{ t('បង្ហាញអាល់ប៊ុមទាំងអស់', 'Show All Albums') }}
        </button>
      </div>

      <!-- Unified Continuous 3-Column Album Grid (Sorted by Date) -->
      <TransitionGroup v-else name="gallery-morph" tag="div" class="gallery-grid">
        <article
          v-for="(album, idx) in filteredAlbums"
          :key="album.id"
          class="g-card"
          :style="{ '--stagger': `${idx * 65}ms` }"
          tabindex="0"
          role="button"
          :aria-label="`បើកអាល់ប៊ុម៖ ${t(album.title, album.titleEn)}`"
          @click="openAlbum(album, 0)"
          @keydown.enter.prevent="openAlbum(album, 0)"
        >
          <!-- Cover Image Layer -->
          <div class="g-card__media">
            <img
              :src="album.src"
              :alt="t(album.title, album.titleEn)"
              class="g-card__img"
              loading="lazy"
            />
          </div>

          <div class="g-card__sheen" aria-hidden="true"></div>
          <div class="g-card__frame" aria-hidden="true"></div>
          <div class="g-card__scrim" aria-hidden="true"></div>

          <!-- Top Meta: Date + Event Category + Photo Count -->
          <div class="g-card__top">
            <span class="g-card__date">
              <Calendar :size="12" />
              <span>{{ t(album.dateLabel, album.dateLabelEn) }}</span>
            </span>
            <span class="g-card__cat">{{ t(album.category, album.categoryEn) }}</span>
            <span class="g-card__count">
              <Images :size="12" />
              <span>{{ getAlbumPhotos(album).length }}</span>
            </span>
          </div>

          <!-- Bottom Floating Glass Dock with Mini Album Preview Strip -->
          <div class="g-card__dock">
            <span class="g-card__event">{{ t(album.event, album.eventEn) }}</span>
            <h3 class="g-card__title">{{ t(album.title, album.titleEn) }}</h3>

            <!-- Mini Thumbnail Preview Row -->
            <div class="album-mini-row">
              <div class="album-thumbs">
                <button
                  v-for="(photo, pIdx) in getAlbumPhotos(album).slice(0, 4)"
                  :key="photo.id"
                  type="button"
                  class="album-thumb"
                  :aria-label="`មើលរូបទី ${pIdx + 1}`"
                  @click.stop="openAlbum(album, pIdx)"
                >
                  <img :src="photo.src" :alt="t(photo.caption, photo.captionEn)" loading="lazy" />
                </button>
                <span v-if="getAlbumPhotos(album).length > 4" class="album-thumb-more">
                  +{{ getAlbumPhotos(album).length - 4 }}
                </span>
              </div>

              <span class="g-card__cta">
                <span>{{ t('បើកអាល់ប៊ុម', 'Open Album') }}</span>
                <ArrowUpRight :size="13" />
              </span>
            </div>

            <div class="g-card__reveal">
              <p class="g-card__desc">{{ t(album.description, album.descriptionEn) }}</p>
            </div>
          </div>
        </article>
      </TransitionGroup>
    </div>

    <!-- Multi-Photo Album Lightbox Modal -->
    <Teleport to="body">
      <transition name="lb-fade">
        <div
          v-if="activeAlbum"
          class="lightbox"
          role="dialog"
          aria-modal="true"
          :aria-label="t(activeAlbum.title, activeAlbum.titleEn)"
          @click.self="closeAlbum"
        >
          <div class="lightbox__shell">
            <!-- Top Album Bar -->
            <div class="lightbox__topbar">
              <div class="lightbox__topbar-meta">
                <span class="lightbox__counter">
                  {{ String(activePhotoIndex + 1).padStart(2, '0') }} /
                  {{ String(activePhotos.length).padStart(2, '0') }}
                </span>
                <span class="lightbox__topbar-date">
                  <Calendar :size="13" />
                  <span>{{ t(activeAlbum.dateLabel, activeAlbum.dateLabelEn) }}</span>
                </span>
                <strong class="lightbox__topbar-title">
                  {{ t(activeAlbum.title, activeAlbum.titleEn) }}
                </strong>
              </div>

              <div class="lightbox__topbar-actions">
                <button
                  type="button"
                  class="lightbox__mode-btn"
                  :class="{ 'lightbox__mode-btn--active': lightboxMode === 'grid' }"
                  :aria-label="
                    lightboxMode === 'grid'
                      ? t('រំកិលមើលលើក្រោម', 'Vertical scroll view')
                      : t('មើលរូបទាំងអស់ក្នុងអាល់ប៊ុម', 'Grid view all photos')
                  "
                  @click="toggleLightboxMode"
                >
                  <LayoutGrid :size="16" />
                  <span>
                    {{
                      lightboxMode === 'grid'
                        ? t('រំកិលមើល', 'Scroll View')
                        : t(`រូបទាំង ${activePhotos.length}`, `All ${activePhotos.length}`)
                    }}
                  </span>
                </button>

                <button
                  v-if="lightboxMode === 'scroll'"
                  type="button"
                  class="lightbox__ctrl"
                  :disabled="activePhotoIndex <= 0"
                  aria-label="ឡើងលើរូបភាពមុន"
                  @click="prevPhoto"
                >
                  <ChevronUp :size="18" />
                </button>
                <button
                  v-if="lightboxMode === 'scroll'"
                  type="button"
                  class="lightbox__ctrl"
                  :disabled="activePhotoIndex >= activePhotos.length - 1"
                  aria-label="ចុះក្រោមរូបភាពបន្ទាប់"
                  @click="nextPhoto"
                >
                  <ChevronDown :size="18" />
                </button>
                <button
                  type="button"
                  class="lightbox__close"
                  aria-label="បិទអាល់ប៊ុម"
                  @click="closeAlbum"
                >
                  <X :size="18" />
                </button>
              </div>
            </div>

            <!-- Mode 1: Vertical Scrollable Photo Stream + Up/Down Rail -->
            <template v-if="lightboxMode === 'scroll'">
              <div ref="scrollContainerRef" class="lightbox__scroll">
                <article
                  v-for="(photo, idx) in activePhotos"
                  :key="photo.id"
                  :ref="(el) => { if (el) slideRefs[idx] = el }"
                  :data-idx="idx"
                  class="lb-slide"
                  :class="{ 'lb-slide--active': activePhotoIndex === idx }"
                >
                  <div class="lb-slide__media">
                    <img
                      :src="photo.src"
                      :alt="t(photo.caption, photo.captionEn)"
                      class="lb-slide__img"
                    />
                  </div>
                  <div class="lb-slide__info">
                    <div class="lb-slide__meta">
                      <span class="lb-slide__num">{{ String(idx + 1).padStart(2, '0') }}</span>
                      <span class="lb-slide__cat">{{ t(activeAlbum.event, activeAlbum.eventEn) }}</span>
                      <span class="lb-slide__date">{{ t(activeAlbum.dateLabel, activeAlbum.dateLabelEn) }}</span>
                    </div>
                    <h3>{{ t(photo.caption, photo.captionEn) }}</h3>
                  </div>
                </article>
              </div>

              <!-- Right Vertical Progress Dots -->
              <div class="lightbox__rail" aria-label="រំកិលទៅរូបភាព">
                <button
                  v-for="(photo, idx) in activePhotos"
                  :key="photo.id"
                  type="button"
                  class="lb-dot"
                  :class="{ 'lb-dot--active': activePhotoIndex === idx }"
                  :aria-label="t(photo.caption, photo.captionEn)"
                  @click="scrollToSlide(idx)"
                ></button>
              </div>
            </template>

            <!-- Mode 2: Full Album Grid View -->
            <div v-else class="lb-grid-scroll">
              <div class="lb-grid-head">
                <p>{{ t(activeAlbum.description, activeAlbum.descriptionEn) }}</p>
              </div>
              <div class="lb-grid">
                <button
                  v-for="(photo, idx) in activePhotos"
                  :key="photo.id"
                  type="button"
                  class="lb-grid__card"
                  :class="{ 'lb-grid__card--active': idx === activePhotoIndex }"
                  @click="switchToScrollAt(idx)"
                >
                  <img :src="photo.src" :alt="t(photo.caption, photo.captionEn)" loading="lazy" />
                  <span class="lb-grid__badge">{{ String(idx + 1).padStart(2, '0') }}</span>
                  <span class="lb-grid__cap">{{ t(photo.caption, photo.captionEn) }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </Teleport>
  </section>
</template>

<style scoped>
.gallery-section {
  padding-top: clamp(48px, 5vw, 68px);
  padding-bottom: clamp(76px, 7.5vw, 110px);
  background:
    radial-gradient(circle at 88% 12%, rgba(247, 138, 30, 0.22) 0%, transparent 46%),
    linear-gradient(165deg, #4b1204 0%, #380d03 100%);
}

/* Filter Toolbar */
.gallery-toolbar {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 34px;
  padding: 18px 20px;
  border-radius: 22px;
  background: rgba(255, 245, 235, 0.04);
  border: 1px solid rgba(255, 214, 153, 0.16);
}

.toolbar-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.gallery-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.g-filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 15px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: rgba(255, 255, 255, 0.055);
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.22s ease, background-color 0.22s ease, border-color 0.22s ease, color 0.22s ease;
}

.g-filter-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 21px;
  height: 21px;
  padding-inline: 6px;
  border-radius: 9999px;
  background: rgba(255, 214, 153, 0.16);
  color: var(--gold-300);
  font-size: 0.72rem;
  font-weight: 700;
  transition: background-color 0.22s ease, color 0.22s ease;
}

.g-filter-pill:hover {
  transform: translateY(-2px);
  border-color: rgba(255, 214, 153, 0.65);
}

.g-filter-pill--active,
.g-filter-pill--active:hover {
  background: #ffffff;
  border-color: #ffffff;
  color: #140602;
  font-weight: 700;
}

.g-filter-pill--active .g-filter-count {
  background: rgba(232, 99, 10, 0.16);
  color: var(--robe-700);
}

.gallery-hint {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.82rem;
  color: var(--text-muted);
}

/* Date Filter Row */
.date-filter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 214, 153, 0.12);
}

.date-filter-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--gold-300);
}

.date-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

.date-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 214, 153, 0.2);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 240, 224, 0.88);
  font-size: 0.78rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.date-pill__count {
  font-size: 0.7rem;
  color: var(--gold-300);
  opacity: 0.85;
}

.date-pill:hover {
  border-color: rgba(255, 214, 153, 0.55);
  color: #ffffff;
}

.date-pill--active,
.date-pill--active:hover {
  background: rgba(232, 99, 10, 0.32);
  border-color: var(--gold-300);
  color: #ffffff;
  font-weight: 700;
}

/* Empty Filter State */
.gallery-empty {
  text-align: center;
  padding: 60px 20px;
  border-radius: 24px;
  background: rgba(255, 245, 235, 0.04);
  border: 1px dashed rgba(255, 214, 153, 0.28);
  color: var(--gold-300);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
}

.gallery-empty p {
  color: var(--text-secondary);
}

/* Album Cards Grid */
.gallery-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
}

.gallery-morph-move {
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-morph-enter-active {
  transition: opacity 0.36s ease, transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-morph-leave-active {
  transition: opacity 0.22s ease, transform 0.26s ease;
  position: absolute;
}

.gallery-morph-enter-from {
  opacity: 0;
  transform: translateY(14px) scale(0.96);
}

.gallery-morph-leave-to {
  opacity: 0;
  transform: scale(0.94);
}

.g-card {
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  aspect-ratio: 4 / 3.5;
  cursor: pointer;
  background: #1d0702;
  border: 1px solid rgba(255, 214, 153, 0.22);
  box-shadow:
    0 14px 34px rgba(10, 2, 0, 0.34),
    0 4px 0 -2px rgba(255, 214, 153, 0.12);
  transition:
    transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.28s ease,
    box-shadow 0.34s ease;
  animation: cardReveal 0.54s cubic-bezier(0.22, 1, 0.36, 1) backwards;
  animation-delay: var(--stagger, 0ms);
}

@keyframes cardReveal {
  from {
    opacity: 0;
    transform: translateY(18px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.g-card:hover {
  transform: translateY(-6px);
  border-color: rgba(255, 214, 153, 0.62);
  box-shadow:
    0 24px 52px rgba(10, 2, 0, 0.52),
    0 0 28px rgba(247, 138, 30, 0.16);
}

.g-card__media {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.g-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 32%;
  transform: scale(1.01);
  transition: transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
}

.g-card:hover .g-card__img {
  transform: scale(1.08);
}

.g-card__sheen {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 26%,
    rgba(255, 232, 194, 0.24) 48%,
    rgba(255, 208, 138, 0.08) 56%,
    transparent 70%
  );
  transform: translateX(-130%);
  transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
}

.g-card:hover .g-card__sheen {
  transform: translateX(130%);
}

.g-card__frame {
  position: absolute;
  inset: 10px;
  z-index: 2;
  border-radius: 15px;
  border: 1px solid rgba(255, 214, 153, 0);
  pointer-events: none;
  transition: border-color 0.32s ease, inset 0.32s cubic-bezier(0.22, 1, 0.36, 1);
}

.g-card:hover .g-card__frame {
  inset: 8px;
  border-color: rgba(255, 214, 153, 0.36);
}

.g-card__scrim {
  position: absolute;
  inset: 0;
  z-index: 1;
  background: linear-gradient(
    180deg,
    rgba(22, 5, 2, 0.44) 0%,
    rgba(22, 5, 2, 0.06) 38%,
    rgba(22, 5, 2, 0.56) 66%,
    rgba(22, 5, 2, 0.94) 100%
  );
}

/* Top Bar */
.g-card__top {
  position: absolute;
  top: 13px;
  left: 13px;
  right: 13px;
  z-index: 3;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.g-card__date {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--gold-300);
  padding: 4px 10px;
  border-radius: 9999px;
  background: rgba(24, 6, 2, 0.72);
  border: 1px solid rgba(255, 214, 153, 0.36);
  backdrop-filter: blur(10px);
}

.g-card__cat {
  padding: 4px 10px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.24);
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.g-card__count {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 9999px;
  background: linear-gradient(135deg, rgba(199, 62, 8, 0.9), rgba(232, 99, 10, 0.9));
  border: 1px solid rgba(255, 214, 153, 0.45);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 700;
  backdrop-filter: blur(10px);
}

/* Bottom Floating Glass Dock */
.g-card__dock {
  position: absolute;
  left: 13px;
  right: 13px;
  bottom: 13px;
  z-index: 3;
  padding: 12px 14px;
  border-radius: 16px;
  background: rgba(24, 6, 2, 0.7);
  border: 1px solid rgba(255, 214, 153, 0.24);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transition:
    background-color 0.28s ease,
    border-color 0.28s ease,
    transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

.g-card:hover .g-card__dock {
  background: rgba(24, 6, 2, 0.88);
  border-color: rgba(255, 214, 153, 0.44);
  transform: translateY(-2px);
}

.g-card__event {
  display: block;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--gold-300);
  margin-bottom: 2px;
}

.g-card__title {
  font-family: var(--font-heading);
  font-size: 0.94rem;
  font-weight: 700;
  line-height: 1.4;
  color: #ffffff;
  margin-bottom: 10px;
}

.album-mini-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.album-thumbs {
  display: flex;
  align-items: center;
  gap: 5px;
}

.album-thumb {
  width: 34px;
  height: 26px;
  border-radius: 6px;
  overflow: hidden;
  border: 1px solid rgba(255, 214, 153, 0.38);
  padding: 0;
  background: #170602;
  cursor: pointer;
  transition: transform 0.2s ease, border-color 0.2s ease;
}

.album-thumb:hover {
  transform: scale(1.1);
  border-color: #ffffff;
}

.album-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.album-thumb-more {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 26px;
  padding-inline: 7px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.12);
  color: var(--gold-300);
  font-size: 0.68rem;
  font-weight: 700;
}

.g-card__cta {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--gold-300);
  white-space: nowrap;
}

.g-card__reveal {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.24s ease,
    margin-top 0.28s ease;
}

.g-card__reveal > * {
  overflow: hidden;
}

.g-card:hover .g-card__reveal,
.g-card:focus-visible .g-card__reveal {
  grid-template-rows: 1fr;
  opacity: 1;
  margin-top: 8px;
}

.g-card__desc {
  font-size: 0.78rem;
  line-height: 1.58;
  color: rgba(255, 240, 224, 0.88);
}

/* =========================================================
   MULTI-PHOTO ALBUM LIGHTBOX MODAL
   ========================================================= */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 320;
  background: rgba(16, 4, 2, 0.92);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.lightbox__shell {
  position: relative;
  width: 100%;
  max-width: 1040px;
  height: min(92svh, 880px);
  background: #1b0602;
  border: 1px solid rgba(255, 208, 138, 0.28);
  border-radius: 26px;
  overflow: hidden;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.65);
  display: flex;
  flex-direction: column;
}

.lightbox__topbar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 13px 18px;
  background: rgba(30, 8, 3, 0.94);
  border-bottom: 1px solid rgba(255, 214, 153, 0.16);
}

.lightbox__topbar-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.lightbox__counter {
  padding: 4px 10px;
  border-radius: 9999px;
  background: rgba(232, 99, 10, 0.24);
  border: 1px solid rgba(255, 208, 138, 0.34);
  color: var(--gold-300);
  font-size: 0.76rem;
  font-weight: 700;
  flex-shrink: 0;
}

.lightbox__topbar-date {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.78rem;
  color: var(--gold-300);
  font-weight: 600;
  flex-shrink: 0;
}

.lightbox__topbar-title {
  font-size: 0.9rem;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.lightbox__topbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.lightbox__mode-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 13px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 214, 153, 0.3);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.lightbox__mode-btn:hover,
.lightbox__mode-btn--active {
  background: #ffffff;
  border-color: #ffffff;
  color: #170602;
}

.lightbox__ctrl,
.lightbox__close {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.22s ease, border-color 0.22s ease, transform 0.24s ease;
}

.lightbox__ctrl:disabled {
  opacity: 0.32;
  cursor: not-allowed;
}

.lightbox__ctrl:not(:disabled):hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 214, 153, 0.65);
}

.lightbox__close:hover {
  background: linear-gradient(135deg, var(--robe-600), var(--robe-500));
  border-color: rgba(255, 224, 168, 0.75);
  transform: scale(1.06) rotate(90deg);
}

/* Vertical Scroll Feed */
.lightbox__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scroll-behavior: smooth;
  padding: 26px 52px 36px 28px;
  display: flex;
  flex-direction: column;
  gap: 26px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 208, 138, 0.35) transparent;
}

.lightbox__scroll::-webkit-scrollbar {
  width: 6px;
}

.lightbox__scroll::-webkit-scrollbar-thumb {
  background: rgba(255, 208, 138, 0.32);
  border-radius: 9999px;
}

.lb-slide {
  flex-shrink: 0;
  border-radius: 22px;
  overflow: hidden;
  background: rgba(255, 245, 235, 0.045);
  border: 1px solid rgba(255, 214, 153, 0.16);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.lb-slide--active {
  border-color: rgba(255, 214, 153, 0.48);
  box-shadow: 0 18px 44px rgba(0, 0, 0, 0.42);
}

.lb-slide__media {
  background: #120401;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lb-slide__img {
  width: 100%;
  max-height: 64svh;
  object-fit: contain;
  display: block;
}

.lb-slide__info {
  padding: 16px 22px 20px;
  color: #ffffff;
}

.lb-slide__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}

.lb-slide__num {
  font-family: var(--font-heading);
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--gold-300);
  padding: 3px 9px;
  border-radius: 9999px;
  background: rgba(232, 99, 10, 0.22);
  border: 1px solid rgba(255, 208, 138, 0.3);
}

.lb-slide__cat {
  font-size: 0.8rem;
  color: var(--gold-300);
  font-weight: 600;
}

.lb-slide__date {
  font-size: 0.76rem;
  color: var(--text-muted);
}

.lb-slide__info h3 {
  font-family: var(--font-heading);
  font-size: 1.08rem;
  line-height: 1.45;
  color: #ffffff;
}

/* Right Vertical Progress Rail */
.lightbox__rail {
  position: absolute;
  right: 16px;
  top: 54%;
  transform: translateY(-50%);
  z-index: 4;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.lb-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  border: none;
  padding: 0;
  background: rgba(255, 214, 153, 0.3);
  cursor: pointer;
  transition: height 0.25s ease, background-color 0.25s ease;
}

.lb-dot:hover {
  background: rgba(255, 214, 153, 0.7);
}

.lb-dot--active {
  height: 24px;
  background: var(--gold-300);
}

/* Album Grid View Mode */
.lb-grid-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 20px;
}

.lb-grid-head {
  margin-bottom: 16px;
  color: var(--text-secondary);
  font-size: 0.92rem;
}

.lb-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 14px;
}

.lb-grid__card {
  position: relative;
  display: flex;
  flex-direction: column;
  text-align: left;
  border-radius: 14px;
  overflow: hidden;
  background: rgba(255, 245, 235, 0.05);
  border: 1px solid rgba(255, 214, 153, 0.2);
  padding: 0;
  cursor: pointer;
  transition: transform 0.22s ease, border-color 0.22s ease;
}

.lb-grid__card:hover,
.lb-grid__card--active {
  transform: translateY(-3px);
  border-color: var(--gold-300);
}

.lb-grid__card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
}

.lb-grid__badge {
  position: absolute;
  top: 8px;
  left: 8px;
  padding: 2px 8px;
  border-radius: 9999px;
  background: rgba(20, 5, 2, 0.8);
  color: var(--gold-300);
  font-size: 0.7rem;
  font-weight: 700;
}

.lb-grid__cap {
  padding: 9px 11px;
  font-size: 0.8rem;
  color: #ffffff;
  line-height: 1.45;
}

.lb-fade-enter-active,
.lb-fade-leave-active {
  transition: opacity 0.26s ease;
}

.lb-fade-enter-from,
.lb-fade-leave-to {
  opacity: 0;
}

/* =========================================================
   RESPONSIVE & REDUCED MOTION
   ========================================================= */
@media (max-width: 960px) {
  .gallery-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .gallery-toolbar {
    padding: 14px;
  }

  .gallery-grid {
    grid-template-columns: 1fr;
  }

  .g-card__reveal {
    grid-template-rows: 1fr;
    opacity: 1;
    margin-top: 6px;
  }

  .lightbox {
    padding: 10px;
  }

  .lightbox__shell {
    height: 92svh;
    border-radius: 20px;
  }

  .lightbox__topbar-title {
    display: none;
  }

  .lightbox__scroll {
    padding: 16px 14px 24px;
    gap: 18px;
  }

  .lightbox__rail {
    display: none;
  }

  .lb-slide__info {
    padding: 14px 16px 18px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .g-card,
  .g-card__img,
  .g-card__sheen {
    animation: none !important;
    transition: none !important;
    transform: none !important;
  }
}
</style>
