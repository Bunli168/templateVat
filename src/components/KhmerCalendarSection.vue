<script setup>
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Printer,
  LayoutGrid,
  BookOpen,
  ZoomIn,
  ZoomOut,
  X,
  Home,
  Sparkles,
} from 'lucide-vue-next'
import {
  calendarMeta,
  calendarPages2027,
} from '../data/calendar2027Data'
import { useI18n } from '../composables/useI18n'

const { t, isEn } = useI18n()

const totalPages = calendarPages2027.length
const FLIP_DURATION_MS = 620

// Default: 3D single-page book-flip mode ('book' | 'all')
const viewMode = ref('book')
const activeIndex = ref(0)
const flipState = ref(null) // { fromIndex, toIndex, direction: 'next' | 'prev', seq }
const lightboxIndex = ref(null)
const zoomLevel = ref(1)
const jumpStripRef = ref(null)
const pillRefs = ref([])
const bookOuterRef = ref(null)
const isBookDragging = ref(false)
const isStripDragging = ref(false)

let flipTimer = null
let flipSeq = 0
let touchStartX = 0
let touchStartY = 0
let touchTracking = false

// Wheel / trackpad horizontal scroll inertia filter
let wheelLockedUntil = 0
let lastWheelAbs = 0

// Mouse drag-to-flip state on book viewport
let bookDragStartX = 0
let bookDragStartY = 0
let bookDragActive = false
let bookDidDrag = false

// Mouse drag-to-scroll state on month pill rail
let stripDragStartX = 0
let stripDragStartScroll = 0
let stripDragActive = false
let stripDidDrag = false

const activePage = computed(() => calendarPages2027[activeIndex.value])
const isFirstPage = computed(() => activeIndex.value === 0)
const isLastPage = computed(() => activeIndex.value === totalPages - 1)

// Layers rendered inside the 3D book stage
const basePage = computed(() => {
  if (!flipState.value) return activePage.value
  return flipState.value.direction === 'next'
    ? calendarPages2027[flipState.value.toIndex]
    : calendarPages2027[flipState.value.fromIndex]
})

const turningPage = computed(() => {
  if (!flipState.value) return null
  return flipState.value.direction === 'next'
    ? calendarPages2027[flipState.value.fromIndex]
    : calendarPages2027[flipState.value.toIndex]
})

const lightboxPage = computed(() =>
  lightboxIndex.value !== null ? calendarPages2027[lightboxIndex.value] : null
)

// Preload adjacent pages so 3D page turns are instant with zero flash
const preloadPage = (idx) => {
  if (typeof window === 'undefined') return
  if (idx < 0 || idx >= totalPages) return
  const img = new Image()
  img.src = calendarPages2027[idx].image
}

watch(
  activeIndex,
  (idx) => {
    preloadPage(idx - 1)
    preloadPage(idx + 1)
    nextTick(() => {
      const strip = jumpStripRef.value
      const pill = pillRefs.value[idx]
      if (!strip || !pill) return
      const targetLeft = pill.offsetLeft - strip.clientWidth / 2 + pill.offsetWidth / 2
      strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' })
    })
  },
  { immediate: true }
)

const finishFlipNow = () => {
  if (flipTimer) {
    clearTimeout(flipTimer)
    flipTimer = null
  }
  flipState.value = null
}

const flipToPage = (targetIndex) => {
  const clamped = Math.max(0, Math.min(totalPages - 1, targetIndex))
  if (clamped === activeIndex.value && !flipState.value) return

  // If flipping mid-animation, commit immediately and start the next flip cleanly
  const fromIdx = activeIndex.value
  if (flipState.value) {
    finishFlipNow()
  }
  if (clamped === fromIdx) return

  const direction = clamped > fromIdx ? 'next' : 'prev'
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  activeIndex.value = clamped

  if (prefersReduced) {
    return
  }

  flipSeq += 1
  flipState.value = {
    fromIndex: fromIdx,
    toIndex: clamped,
    direction,
    seq: flipSeq,
  }

  flipTimer = setTimeout(() => {
    flipState.value = null
    flipTimer = null
  }, FLIP_DURATION_MS)
}

const selectPage = (index) => {
  const safeIndex = Math.max(0, Math.min(totalPages - 1, index))
  if (viewMode.value === 'book') {
    flipToPage(safeIndex)
  } else {
    activeIndex.value = safeIndex
    const id = `cal-page-${calendarPages2027[safeIndex].id}`
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const prevPage = () => {
  if (activeIndex.value > 0) flipToPage(activeIndex.value - 1)
}

const nextPage = () => {
  if (activeIndex.value < totalPages - 1) flipToPage(activeIndex.value + 1)
}

// Touch swipe support on mobile/tablet book stage
const onTouchStart = (e) => {
  if (e.touches.length !== 1) return
  touchStartX = e.touches[0].clientX
  touchStartY = e.touches[0].clientY
  touchTracking = true
}

const onTouchEnd = (e) => {
  if (!touchTracking || e.changedTouches.length !== 1) return
  touchTracking = false
  const dx = e.changedTouches[0].clientX - touchStartX
  const dy = e.changedTouches[0].clientY - touchStartY
  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    if (dx < 0) nextPage()
    else prevPage()
  }
}

// Trackpad 2-finger horizontal scroll & Shift+Wheel on the book stage
const onBookWheel = (e) => {
  if (viewMode.value !== 'book') return
  const rawDelta = e.shiftKey && Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX
  const absDelta = Math.abs(rawDelta)
  const isHorizontal = e.shiftKey || (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 4)
  if (!isHorizontal) return

  // Prevent browser back/forward history swipe when scrolling horizontally over the book
  e.preventDefault()

  const now = Date.now()
  // Allow flipping immediately on a clearly new rising-edge gesture after brief cooldown
  const isNewImpulse = absDelta > lastWheelAbs + 18 && now > wheelLockedUntil - 220
  if (now < wheelLockedUntil && !isNewImpulse) {
    if (absDelta > 6) {
      wheelLockedUntil = Math.max(wheelLockedUntil, now + 140)
    }
    lastWheelAbs = absDelta
    return
  }

  if (absDelta < 18) {
    lastWheelAbs = absDelta
    return
  }

  if (rawDelta > 0) nextPage()
  else prevPage()

  wheelLockedUntil = now + 380
  lastWheelAbs = absDelta
}

// Desktop mouse drag-to-flip on book stage
const onBookPointerDown = (e) => {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  bookDragActive = true
  bookDidDrag = false
  isBookDragging.value = false
  bookDragStartX = e.clientX
  bookDragStartY = e.clientY
}

const onBookPointerMove = (e) => {
  if (!bookDragActive) return
  const dx = e.clientX - bookDragStartX
  const dy = e.clientY - bookDragStartY
  if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
    bookDidDrag = true
    isBookDragging.value = true
  }
}

const onBookPointerUp = (e) => {
  if (!bookDragActive) return
  bookDragActive = false
  isBookDragging.value = false
  const dx = e.clientX - bookDragStartX
  const dy = e.clientY - bookDragStartY
  if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.25) {
    bookDidDrag = true
    if (dx < 0) nextPage()
    else prevPage()
  }
  if (bookDidDrag) {
    setTimeout(() => {
      bookDidDrag = false
    }, 60)
  }
}

const onBookZoneClick = (action) => {
  if (bookDidDrag) return
  if (action === 'prev') prevPage()
  else if (action === 'next') nextPage()
  else if (action === 'zoom') openLightbox(activePage.value.id)
}

// Scrub horizontal range slider left-right across all 16 pages
const onScrubPage = (e) => {
  const nextIdx = Number(e.target.value)
  if (!Number.isNaN(nextIdx)) {
    flipToPage(nextIdx)
  }
}

// Horizontal scroll helpers on the month pill rail
const scrollStripBy = (delta) => {
  const strip = jumpStripRef.value
  if (!strip) return
  strip.scrollBy({ left: delta, behavior: 'smooth' })
}

const onStripWheel = (e) => {
  const strip = jumpStripRef.value
  if (!strip || strip.scrollWidth <= strip.clientWidth) return
  if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
    e.preventDefault()
    strip.scrollLeft += e.deltaY
  }
}

const onStripPointerDown = (e) => {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  const strip = jumpStripRef.value
  if (!strip) return
  stripDragActive = true
  stripDidDrag = false
  stripDragStartX = e.clientX
  stripDragStartScroll = strip.scrollLeft
}

const onStripPointerMove = (e) => {
  if (!stripDragActive) return
  const strip = jumpStripRef.value
  if (!strip) return
  const dx = e.clientX - stripDragStartX
  if (Math.abs(dx) > 6) {
    stripDidDrag = true
    isStripDragging.value = true
    strip.scrollLeft = stripDragStartScroll - dx
  }
}

const onStripPointerUp = () => {
  if (!stripDragActive) return
  stripDragActive = false
  isStripDragging.value = false
  if (stripDidDrag) {
    setTimeout(() => {
      stripDidDrag = false
    }, 60)
  }
}

const onPillClick = (idx) => {
  if (stripDidDrag) return
  selectPage(idx)
}

// Lightbox
const openLightbox = (pageId) => {
  const idx = calendarPages2027.findIndex((p) => p.id === pageId)
  if (idx === -1) return
  lightboxIndex.value = idx
  zoomLevel.value = 1
  document.body.style.overflow = 'hidden'
}

const closeLightbox = () => {
  lightboxIndex.value = null
  zoomLevel.value = 1
  document.body.style.overflow = ''
}

const cycleZoom = () => {
  zoomLevel.value = zoomLevel.value >= 2 ? 1 : zoomLevel.value === 1 ? 1.5 : 2
}

const lightboxPrev = () => {
  if (lightboxIndex.value === null) return
  lightboxIndex.value = (lightboxIndex.value - 1 + totalPages) % totalPages
  zoomLevel.value = 1
}

const lightboxNext = () => {
  if (lightboxIndex.value === null) return
  lightboxIndex.value = (lightboxIndex.value + 1) % totalPages
  zoomLevel.value = 1
}

const handleKeydown = (e) => {
  const tag = e.target?.tagName?.toLowerCase()
  if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target?.isContentEditable) {
    return
  }

  if (lightboxIndex.value !== null) {
    if (e.key === 'Escape') closeLightbox()
    else if (e.key === 'ArrowLeft') lightboxPrev()
    else if (e.key === 'ArrowRight') lightboxNext()
    return
  }

  if (viewMode.value === 'book') {
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault()
      nextPage()
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault()
      prevPage()
    }
  }
}

// Ensure printing always prints all 16 pages cleanly
const printCalendar = async () => {
  const prevMode = viewMode.value
  if (prevMode !== 'all') {
    finishFlipNow()
    viewMode.value = 'all'
    await nextTick()
  }
  window.print()
  if (prevMode !== 'all') {
    setTimeout(() => {
      viewMode.value = prevMode
    }, 300)
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('pointerup', onBookPointerUp)
  window.addEventListener('pointerup', onStripPointerUp)
})

// Bind non-passive wheel listener to bookOuterRef whenever Book View is mounted
watch(
  bookOuterRef,
  (el, oldEl) => {
    if (oldEl) oldEl.removeEventListener('wheel', onBookWheel)
    if (el) el.addEventListener('wheel', onBookWheel, { passive: false })
  },
  { immediate: true }
)

onUnmounted(() => {
  finishFlipNow()
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('pointerup', onBookPointerUp)
  window.removeEventListener('pointerup', onStripPointerUp)
  bookOuterRef.value?.removeEventListener('wheel', onBookWheel)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="orig-cal-wrap">
    <!-- Minimal Header Banner -->
    <header class="orig-hero no-print">
      <div class="orig-container">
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
              {{ t('ប្រតិទិន ២០២៧', 'Calendar 2027') }}
            </li>
          </ol>
        </nav>

        <div class="orig-hero__row">
          <div class="orig-hero__copy">
            <span class="orig-eyebrow">
              <Sparkles :size="14" />
              <span>{{ t(calendarMeta.eraSummaryKh, calendarMeta.eraSummaryEn) }}</span>
            </span>
            <h1 class="orig-hero__title" :class="{ 'is-en': isEn }">
              {{ t(calendarMeta.titleKh, calendarMeta.titleEn) }}
            </h1>
            <p class="orig-hero__subtitle">
              {{
                t(
                  'បើកមើលប្រតិទិនវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា របៀបបើកសៀវភៅម្ដងមួយទំព័រ (១៦ ទំព័រពេញលេញ)។ អូសឆ្វេង-ស្ដាំ ឬចុចប៊ូតុងគែមទំព័រដើម្បីបើកទំព័រ។',
                  'Flip through all 16 original pages of the 2027 Watt Mahasanghadhipati Iowa calendar like a book. Swipe, press arrow keys, or tap the page edges to turn pages.'
                )
              }}
            </p>
          </div>

          <div class="orig-hero__actions">
            <a
              :href="calendarMeta.pdfUrl"
              download="khmer-calendar-2027.pdf"
              class="btn btn--gold"
            >
              <Download :size="16" />
              <span>{{ t('ទាញយក PDF (១៦ ទំព័រ)', 'Download PDF (16 Pages)') }}</span>
            </a>
            <button type="button" class="btn btn--outline-light" @click="printCalendar">
              <Printer :size="16" />
              <span>{{ t('បោះពុម្ព', 'Print') }}</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Viewer Section -->
    <section class="section orig-body">
      <div class="orig-container">
        <!-- Toolbar: Mode Switch + Quick Jump Pills -->
        <div class="orig-toolbar no-print">
          <div class="orig-toolbar__top">
            <div class="mode-switch" role="group" :aria-label="t('របៀបបង្ហាញ', 'View mode')">
              <button
                type="button"
                class="mode-btn"
                :class="{ 'mode-btn--active': viewMode === 'book' }"
                @click="viewMode = 'book'"
              >
                <BookOpen :size="15" />
                <span>{{ t('របៀបបើកសៀវភៅ', 'Book Flip View') }}</span>
              </button>
              <button
                type="button"
                class="mode-btn"
                :class="{ 'mode-btn--active': viewMode === 'all' }"
                @click="viewMode = 'all'"
              >
                <LayoutGrid :size="15" />
                <span>{{ t('មើលទាំង ១៦ ទំព័រ', 'All 16 Pages') }}</span>
              </button>
            </div>

            <div v-if="viewMode === 'book'" class="book-top-status">
              <div class="book-status-copy">
                <strong class="book-status-name">{{ t(activePage.labelKh, activePage.labelEn) }}</strong>
                <span class="book-page-counter">
                  {{ t(`ទំព័រទី ${activeIndex + 1} នៃ ${totalPages}`, `Page ${activeIndex + 1} / ${totalPages}`) }}
                </span>
              </div>
              <button
                type="button"
                class="zoom-trigger"
                @click="openLightbox(activePage.id)"
              >
                <ZoomIn :size="15" />
                <span>{{ t('ពង្រីកមើល', 'Zoom') }}</span>
              </button>
            </div>
          </div>

          <div class="jump-pills-wrap">
            <button
              type="button"
              class="strip-nudge strip-nudge--left"
              :aria-label="t('រំកិលទៅឆ្វេង', 'Scroll left')"
              @click="scrollStripBy(-220)"
            >
              <ChevronLeft :size="16" />
            </button>

            <div
              ref="jumpStripRef"
              class="jump-pills"
              :class="{ 'is-dragging': isStripDragging }"
              role="navigation"
              :aria-label="t('រំលងទៅទំព័រ', 'Jump to page')"
              @wheel="onStripWheel"
              @pointerdown="onStripPointerDown"
              @pointermove="onStripPointerMove"
            >
              <button
                v-for="(page, idx) in calendarPages2027"
                :key="page.id"
                :ref="(el) => { if (el) pillRefs[idx] = el }"
                type="button"
                class="jump-pill"
                :class="{ 'jump-pill--active': activeIndex === idx }"
                @click="onPillClick(idx)"
              >
                {{ t(page.shortKh, page.shortEn) }}
              </button>
            </div>

            <button
              type="button"
              class="strip-nudge strip-nudge--right"
              :aria-label="t('រំកិលទៅស្ដាំ', 'Scroll right')"
              @click="scrollStripBy(220)"
            >
              <ChevronRight :size="16" />
            </button>
          </div>
        </div>

        <!-- MODE 1: Interactive 3D Single-Page Book-Flip Viewer -->
        <div v-if="viewMode === 'book'" class="book-viewer no-print">
          <div class="book-title-bar">
            <span class="book-title-bar__hint">
              {{ t('Scroll ឬអូសឆ្វេង-ស្ដាំដើម្បីបើកទំព័រ • ចុចកណ្ដាលដើម្បីពង្រីក', 'Scroll, drag, or swipe left/right to turn pages • Tap center to zoom') }}
            </span>
          </div>

          <div class="book-stage-row">
            <!-- Flanking Prev Button (Desktop) -->
            <button
              type="button"
              class="book-side-btn book-side-btn--prev"
              :disabled="isFirstPage"
              :aria-label="t('ទំព័រមុន', 'Previous page')"
              @click="prevPage"
            >
              <ChevronLeft :size="26" />
              <span>{{ t('មុន', 'Prev') }}</span>
            </button>

            <!-- 3D Bound Book Container -->
            <div
              ref="bookOuterRef"
              class="book-outer"
              :class="{ 'is-dragging': isBookDragging }"
              @touchstart.passive="onTouchStart"
              @touchend.passive="onTouchEnd"
              @pointerdown="onBookPointerDown"
              @pointermove="onBookPointerMove"
            >
              <div class="book-frame">
                <!-- Decorative Bound Spine on Left Edge -->
                <div class="book-spine" aria-hidden="true"></div>

                <!-- 3D Perspective Page Stack (Single-Cell Grid Overlay) -->
                <div class="book-viewport">
                  <!-- Base Layer (Revealed Page / Underneath) -->
                  <div
                    class="book-leaf book-leaf--base"
                    :class="{
                      'has-turn-shadow-in': flipState?.direction === 'next',
                      'has-turn-shadow-out': flipState?.direction === 'prev',
                    }"
                  >
                    <img
                      :src="basePage.image"
                      :alt="t(basePage.labelKh, basePage.labelEn)"
                      :width="basePage.width || 2640"
                      :height="basePage.height || 2040"
                      class="book-img"
                      decoding="async"
                    />
                  </div>

                  <!-- Turning 3D Leaf Overlay (Active During Flip Animation) -->
                  <div
                    v-if="flipState && turningPage"
                    :key="`turn-${flipState.seq}`"
                    class="book-leaf book-leaf--turning"
                    :class="flipState.direction === 'next' ? 'is-flipping-next' : 'is-flipping-prev'"
                    aria-hidden="true"
                  >
                    <img
                      :src="turningPage.image"
                      alt=""
                      :width="turningPage.width || 2640"
                      :height="turningPage.height || 2040"
                      class="book-img"
                    />
                    <span class="book-leaf__sheen"></span>
                  </div>

                  <!-- Interactive Click Zones (Zero Text Blocking When Idle) -->
                  <button
                    v-if="!isFirstPage"
                    type="button"
                    class="book-zone book-zone--left"
                    :aria-label="t('បើកទៅទំព័រមុន', 'Turn to previous page')"
                    @click="onBookZoneClick('prev')"
                  >
                    <span class="book-zone__pill"><ChevronLeft :size="20" /></span>
                  </button>

                  <button
                    type="button"
                    class="book-zone book-zone--center"
                    :aria-label="t(`ពង្រីកមើល ${activePage.labelKh}`, `Zoom ${activePage.labelEn}`)"
                    @click="onBookZoneClick('zoom')"
                  >
                    <span class="book-zone__pill book-zone__pill--zoom"><ZoomIn :size="18" /></span>
                  </button>

                  <button
                    v-if="!isLastPage"
                    type="button"
                    class="book-zone book-zone--right"
                    :aria-label="t('បើកទៅទំព័របន្ទាប់', 'Turn to next page')"
                    @click="onBookZoneClick('next')"
                  >
                    <span class="book-zone__pill"><ChevronRight :size="20" /></span>
                    <span class="book-corner-curl" aria-hidden="true"></span>
                  </button>
                </div>
              </div>
            </div>

            <!-- Flanking Next Button (Desktop) -->
            <button
              type="button"
              class="book-side-btn book-side-btn--next"
              :disabled="isLastPage"
              :aria-label="t('ទំព័របន្ទាប់', 'Next page')"
              @click="nextPage"
            >
              <span>{{ t('បន្ទាប់', 'Next') }}</span>
              <ChevronRight :size="26" />
            </button>
          </div>

          <!-- Bottom Navigation & Progress Bar (Great on Mobile & Desktop) -->
          <div class="book-bottom-nav">
            <button
              type="button"
              class="pill-btn"
              :disabled="isFirstPage"
              @click="prevPage"
            >
              <ChevronLeft :size="18" />
              <span>{{ t('ទំព័រមុន', 'Previous') }}</span>
            </button>

            <div class="book-progress-wrap">
              <input
                type="range"
                class="book-scrubber"
                min="0"
                :max="totalPages - 1"
                step="1"
                :value="activeIndex"
                :style="{ '--scrub-pct': `${(activeIndex / (totalPages - 1)) * 100}%` }"
                :aria-label="t('រំកិលទំព័រប្រតិទិន', 'Scroll calendar pages')"
                @input="onScrubPage"
              />
              <span class="book-progress-text">
                {{ activeIndex + 1 }} / {{ totalPages }}
              </span>
            </div>

            <button
              type="button"
              class="pill-btn pill-btn--primary"
              :disabled="isLastPage"
              @click="nextPage"
            >
              <span>{{ t('ទំព័របន្ទាប់', 'Next') }}</span>
              <ChevronRight :size="18" />
            </button>
          </div>
        </div>

        <!-- MODE 2: All 16 Original Pages Stacked (Also Used for Printing) -->
        <div v-else class="pages-stack">
          <figure
            v-for="page in calendarPages2027"
            :key="page.id"
            :id="`cal-page-${page.id}`"
            class="page-card"
          >
            <figcaption class="page-card__bar no-print">
              <span class="page-card__label">
                {{ t(page.labelKh, page.labelEn) }}
              </span>
              <div class="page-card__actions">
                <button
                  type="button"
                  class="zoom-trigger"
                  @click="activeIndex = page.pageNumber - 1; viewMode = 'book'"
                >
                  <BookOpen :size="14" />
                  <span>{{ t('បើកជាសៀវភៅ', 'Book View') }}</span>
                </button>
                <button
                  type="button"
                  class="zoom-trigger"
                  @click="openLightbox(page.id)"
                >
                  <ZoomIn :size="15" />
                  <span>{{ t('ពង្រីកមើល', 'Zoom') }}</span>
                </button>
              </div>
            </figcaption>

            <button
              type="button"
              class="page-card__frame"
              :aria-label="t(`ពង្រីកមើល ${page.labelKh}`, `Zoom ${page.labelEn}`)"
              @click="openLightbox(page.id)"
            >
              <img
                :src="page.image"
                :alt="t(page.labelKh, page.labelEn)"
                :width="page.width || 2640"
                :height="page.height || 2040"
                class="page-card__img"
                :loading="page.pageNumber <= 3 ? 'eager' : 'lazy'"
                decoding="async"
              />
            </button>
          </figure>
        </div>
      </div>
    </section>

    <!-- Full-Screen Zoom Lightbox -->
    <Teleport to="body">
      <div
        v-if="lightboxPage"
        class="lightbox no-print"
        role="dialog"
        aria-modal="true"
        :aria-label="t(lightboxPage.labelKh, lightboxPage.labelEn)"
        @click.self="closeLightbox"
      >
        <div class="lightbox__top">
          <div class="lightbox__title">
            <strong>{{ t(lightboxPage.labelKh, lightboxPage.labelEn) }}</strong>
            <span>{{ lightboxIndex + 1 }} / {{ totalPages }}</span>
          </div>
          <div class="lightbox__controls">
            <button type="button" class="lb-btn" @click="cycleZoom">
              <ZoomOut v-if="zoomLevel >= 2" :size="17" />
              <ZoomIn v-else :size="17" />
              <span>{{ Math.round(zoomLevel * 100) }}%</span>
            </button>
            <button type="button" class="lb-btn lb-btn--close" aria-label="Close" @click="closeLightbox">
              <X :size="20" />
            </button>
          </div>
        </div>

        <button
          type="button"
          class="lb-arrow lb-arrow--prev"
          :aria-label="t('ទំព័រមុន', 'Previous page')"
          @click="lightboxPrev"
        >
          <ChevronLeft :size="26" />
        </button>

        <div class="lightbox__viewport" @click.self="closeLightbox">
          <img
            :src="lightboxPage.image"
            :alt="t(lightboxPage.labelKh, lightboxPage.labelEn)"
            class="lightbox__img"
            :style="{ width: `${zoomLevel * 100}%`, maxWidth: zoomLevel === 1 ? '100%' : 'none' }"
            @click="cycleZoom"
          />
        </div>

        <button
          type="button"
          class="lb-arrow lb-arrow--next"
          :aria-label="t('ទំព័របន្ទាប់', 'Next page')"
          @click="lightboxNext"
        >
          <ChevronRight :size="26" />
        </button>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.orig-cal-wrap {
  width: 100%;
}

.orig-container {
  width: 100%;
  max-width: 1260px;
  margin-inline: auto;
  padding-inline: clamp(14px, 3vw, 32px);
}

/* Header */
.orig-hero {
  padding-top: calc(var(--nav-height) + 40px);
  padding-bottom: 30px;
  background:
    radial-gradient(circle at 82% 20%, rgba(247, 138, 30, 0.2) 0%, transparent 50%),
    linear-gradient(165deg, #3f0e03 0%, #240702 100%);
}

.breadcrumb {
  margin-bottom: 16px;
}

.breadcrumb__list {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  color: rgba(255, 240, 224, 0.78);
}

.breadcrumb__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.breadcrumb__link:hover {
  color: var(--gold-300);
}

.breadcrumb__current {
  color: var(--gold-300);
  font-weight: 600;
}

.orig-hero__row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
}

.orig-hero__copy {
  max-width: 720px;
}

.orig-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--gold-300);
  margin-bottom: 8px;
}

.orig-hero__title {
  font-family: var(--font-moul);
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  font-weight: 400;
  line-height: 1.5;
  color: #fff6e6;
  margin-bottom: 8px;
}

.orig-hero__title.is-en {
  font-family: var(--font-display);
  font-weight: 700;
  line-height: 1.25;
}

.orig-hero__subtitle {
  font-size: 0.95rem;
  color: rgba(255, 240, 224, 0.86);
  line-height: 1.75;
}

.orig-hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

/* Body */
.orig-body {
  padding-top: 34px;
  padding-bottom: 84px;
}

/* Toolbar */
.orig-toolbar {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.orig-toolbar__top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.mode-switch {
  display: inline-flex;
  padding: 4px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 214, 153, 0.22);
}

.mode-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 999px;
  border: none;
  background: transparent;
  color: rgba(255, 240, 224, 0.82);
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mode-btn--active {
  background: linear-gradient(135deg, var(--robe-700), var(--robe-500));
  color: #ffffff;
  box-shadow: 0 4px 12px rgba(232, 99, 10, 0.35);
}

.book-top-status {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px 6px 14px;
  border-radius: 999px;
  background: rgba(255, 245, 235, 0.06);
  border: 1px solid rgba(255, 214, 153, 0.18);
  min-width: 0;
}

.book-status-copy {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.book-status-name {
  font-size: 0.88rem;
  font-weight: 700;
  color: #fff6e6;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.book-page-counter {
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--gold-300);
  white-space: nowrap;
  padding: 2px 9px;
  border-radius: 999px;
  background: rgba(247, 138, 30, 0.16);
}

.pill-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 9px 16px;
  border-radius: 999px;
  border: 1px solid rgba(255, 214, 153, 0.3);
  background: rgba(255, 245, 235, 0.08);
  color: #fff5e6;
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pill-btn:hover:not(:disabled) {
  background: rgba(247, 138, 30, 0.26);
  border-color: var(--gold-300);
}

.pill-btn--primary {
  background: linear-gradient(135deg, var(--robe-700), var(--robe-500));
  border-color: rgba(255, 214, 153, 0.42);
  color: #ffffff;
}

.pill-btn--primary:hover:not(:disabled) {
  filter: brightness(1.08);
}

.pill-btn:disabled {
  opacity: 0.38;
  cursor: not-allowed;
}

.jump-pills-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px;
  border-radius: 999px;
  background: rgba(255, 245, 235, 0.05);
  border: 1px solid rgba(255, 214, 153, 0.16);
}

.strip-nudge {
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid rgba(255, 214, 153, 0.24);
  background: rgba(255, 245, 235, 0.08);
  color: #fff3e3;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.18s ease, border-color 0.18s ease;
}

.strip-nudge:hover {
  background: rgba(247, 138, 30, 0.28);
  border-color: var(--gold-300);
}

.jump-pills {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 7px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: thin;
  scrollbar-color: rgba(247, 162, 59, 0.45) transparent;
  padding: 2px 2px 5px;
  cursor: grab;
  user-select: none;
}

.jump-pills.is-dragging {
  cursor: grabbing;
}

.jump-pills::-webkit-scrollbar {
  height: 4px;
}

.jump-pills::-webkit-scrollbar-track {
  background: transparent;
}

.jump-pills::-webkit-scrollbar-thumb {
  background: rgba(247, 162, 59, 0.45);
  border-radius: 999px;
}

.jump-pills::-webkit-scrollbar-thumb:hover {
  background: rgba(247, 162, 59, 0.78);
}

.jump-pill {
  flex-shrink: 0;
  white-space: nowrap;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: rgba(255, 245, 235, 0.04);
  color: rgba(255, 240, 224, 0.88);
  font-size: 0.82rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.18s ease;
}

.jump-pill:hover {
  background: rgba(247, 138, 30, 0.18);
  border-color: rgba(255, 214, 153, 0.42);
}

.jump-pill--active {
  background: linear-gradient(135deg, #f7a23b, #d96412);
  border-color: #ffe2b3;
  color: #240702;
  font-weight: 700;
  box-shadow: 0 3px 12px rgba(232, 99, 10, 0.35);
}

/* ---------- 3D Single-Page Book-Flip Viewer ---------- */
.book-viewer {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
}

.book-title-bar {
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.book-title-bar__name {
  font-size: clamp(1rem, 1.8vw, 1.2rem);
  color: var(--gold-300);
}

.book-title-bar__hint {
  font-size: 0.8rem;
  color: rgba(255, 240, 224, 0.72);
}

.book-stage-row {
  width: 100%;
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 16px;
}

.book-side-btn {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 68px;
  height: 112px;
  border-radius: 18px;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: rgba(255, 245, 235, 0.08);
  color: #fff6e6;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.book-side-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, rgba(155, 43, 7, 0.9), rgba(232, 99, 10, 0.85));
  border-color: var(--gold-300);
  transform: translateY(-2px);
}

.book-side-btn:disabled {
  opacity: 0.28;
  cursor: not-allowed;
}

.book-outer {
  width: 100%;
  max-width: 980px;
  margin-inline: auto;
  perspective: 2200px;
  touch-action: pan-y;
  overscroll-behavior-x: contain;
}

.book-outer.is-dragging,
.book-outer.is-dragging .book-zone {
  cursor: grabbing !important;
}

/* Bound-Book Outer Thickness & Stacked Paper Edges */
.book-frame {
  position: relative;
  display: flex;
  border-radius: 6px 14px 14px 6px;
  background: #5b2209;
  padding: 5px 7px 7px 0;
  box-shadow:
    /* Stacked right/bottom paper edge illusion */
    4px 4px 0 0 #efe4cf,
    5px 5px 0 0 #d5c1a0,
    9px 8px 0 0 #f6eee0,
    10px 9px 0 0 #c9b28d,
    14px 12px 0 0 #ede1ca,
    /* Ambient table shadow */
    0 28px 60px rgba(10, 2, 0, 0.62);
}

/* Left Bound Spine with Gold Foil Groove */
.book-spine {
  width: 18px;
  flex-shrink: 0;
  border-radius: 6px 0 0 6px;
  background:
    linear-gradient(
      90deg,
      #2d0b02 0%,
      #6b2508 26%,
      #d49b42 46%,
      #7c2c0a 62%,
      #2a0902 100%
    );
  box-shadow: inset -2px 0 6px rgba(0, 0, 0, 0.45);
}

.book-viewport {
  position: relative;
  flex: 1;
  min-width: 0;
  display: grid;
  transform-style: preserve-3d;
  border-radius: 0 9px 9px 0;
  overflow: hidden;
  background: #fffdf8;
}

.book-leaf {
  grid-area: 1 / 1;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fffdf8;
  transform-origin: left center;
  backface-visibility: hidden;
  position: relative;
}

.book-leaf--base {
  z-index: 1;
}

/* Inner spine gutter shadow on every book page */
.book-leaf--base::before {
  content: '';
  position: absolute;
  inset-block: 0;
  left: 0;
  width: 34px;
  background: linear-gradient(90deg, rgba(28, 10, 3, 0.22) 0%, rgba(28, 10, 3, 0.06) 45%, transparent 100%);
  pointer-events: none;
  z-index: 2;
}

.book-leaf--base.has-turn-shadow-in::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(20, 6, 2, 0.42) 0%, rgba(20, 6, 2, 0.14) 38%, transparent 72%);
  animation: shadowRevealIn 620ms ease-out forwards;
  pointer-events: none;
  z-index: 3;
}

.book-leaf--base.has-turn-shadow-out::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(20, 6, 2, 0.42) 0%, rgba(20, 6, 2, 0.14) 38%, transparent 72%);
  animation: shadowRevealOut 620ms ease-in forwards;
  pointer-events: none;
  z-index: 3;
}

.book-leaf--turning {
  z-index: 4;
  pointer-events: none;
  box-shadow: 0 18px 46px rgba(10, 2, 0, 0.45);
  will-change: transform, opacity;
}

.book-leaf--turning.is-flipping-next {
  animation: flipNextPage 620ms cubic-bezier(0.32, 0.04, 0.22, 1) forwards;
}

.book-leaf--turning.is-flipping-prev {
  animation: flipPrevPage 620ms cubic-bezier(0.22, 0.65, 0.24, 1) forwards;
}

.book-leaf__sheen {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0) 0%,
    rgba(255, 250, 238, 0.34) 55%,
    rgba(30, 10, 3, 0.24) 100%
  );
  pointer-events: none;
}

.book-img {
  display: block;
  width: 100%;
  height: auto;
  max-height: 74vh;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
}

/* Interactive Click Zones on the Page */
.book-zone {
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 6;
  background: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 12px;
}

.book-zone--left {
  left: 0;
  width: 22%;
  justify-content: flex-start;
  cursor: w-resize;
}

.book-zone--center {
  left: 22%;
  width: 56%;
  justify-content: center;
  cursor: zoom-in;
}

.book-zone--right {
  right: 0;
  width: 22%;
  justify-content: flex-end;
  cursor: e-resize;
}

.book-zone__pill {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(43, 12, 4, 0.72);
  border: 1px solid rgba(255, 214, 153, 0.45);
  color: #fff6e6;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: scale(0.92);
  transition: opacity 0.2s ease, transform 0.2s ease;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
}

.book-zone:hover .book-zone__pill,
.book-zone:focus-visible .book-zone__pill {
  opacity: 1;
  transform: scale(1);
}

/* Subtle Bottom-Right Paper Corner Curl Cue on Hover */
.book-corner-curl {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 0 26px 26px;
  border-color: transparent transparent rgba(212, 165, 92, 0.55) transparent;
  box-shadow: -3px -3px 8px rgba(20, 6, 2, 0.22);
  transition: border-width 0.22s ease, border-color 0.22s ease;
  pointer-events: none;
}

.book-zone--right:hover .book-corner-curl {
  border-width: 0 0 42px 42px;
  border-color: transparent transparent rgba(235, 198, 126, 0.85) transparent;
}

/* Bottom Progress & Nav Bar */
.book-bottom-nav {
  width: 100%;
  max-width: 980px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-top: 6px;
}

.book-progress-wrap {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
  max-width: 380px;
}

.book-scrubber {
  -webkit-appearance: none;
  appearance: none;
  flex: 1;
  height: 8px;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    #f7a23b 0%,
    #e8630a var(--scrub-pct, 0%),
    rgba(255, 240, 224, 0.16) var(--scrub-pct, 0%),
    rgba(255, 240, 224, 0.16) 100%
  );
  outline: none;
  cursor: pointer;
}

.book-scrubber::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 22px;
  height: 16px;
  border-radius: 999px;
  background: linear-gradient(135deg, #ffe2b3, #f7a23b);
  border: 2px solid #5b2209;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  cursor: grab;
  transition: transform 0.15s ease;
}

.book-scrubber::-webkit-slider-thumb:hover,
.book-scrubber::-webkit-slider-thumb:active {
  transform: scale(1.12);
  cursor: grabbing;
}

.book-scrubber::-moz-range-thumb {
  width: 22px;
  height: 16px;
  border-radius: 999px;
  background: linear-gradient(135deg, #ffe2b3, #f7a23b);
  border: 2px solid #5b2209;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  cursor: grab;
}

.book-progress-text {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--gold-300);
  white-space: nowrap;
}

@keyframes flipNextPage {
  0% {
    transform: rotateY(0deg);
    opacity: 1;
  }
  72% {
    opacity: 1;
  }
  100% {
    transform: rotateY(-112deg);
    opacity: 0;
  }
}

@keyframes flipPrevPage {
  0% {
    transform: rotateY(-112deg);
    opacity: 0.25;
  }
  35% {
    opacity: 1;
  }
  100% {
    transform: rotateY(0deg);
    opacity: 1;
  }
}

@keyframes shadowRevealIn {
  0% { opacity: 1; }
  100% { opacity: 0; }
}

@keyframes shadowRevealOut {
  0% { opacity: 0; }
  100% { opacity: 0.85; }
}

/* ---------- Mode 2: Stacked 16 Pages ---------- */
.pages-stack {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.page-card {
  scroll-margin-top: calc(var(--nav-height) + 18px);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.page-card__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-inline: 4px;
}

.page-card__actions {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.page-card__label {
  font-size: 0.94rem;
  font-weight: 700;
  color: var(--gold-300);
}

.zoom-trigger {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: 999px;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: rgba(255, 245, 235, 0.07);
  color: rgba(255, 240, 224, 0.92);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}

.zoom-trigger:hover {
  background: rgba(247, 138, 30, 0.24);
  border-color: var(--gold-300);
}

.page-card__frame {
  display: block;
  width: 100%;
  padding: 0;
  border: 1.5px solid rgba(255, 214, 153, 0.3);
  border-radius: 14px;
  overflow: hidden;
  background: #ffffff;
  box-shadow: 0 20px 48px rgba(10, 2, 0, 0.45);
  cursor: zoom-in;
}

.page-card__img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  background: #ffffff;
}

/* ---------- Lightbox ---------- */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 1200;
  background: rgba(16, 4, 1, 0.95);
  backdrop-filter: blur(8px);
  display: flex;
  flex-direction: column;
}

.lightbox__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 20px;
  border-bottom: 1px solid rgba(255, 214, 153, 0.2);
}

.lightbox__title {
  display: flex;
  flex-direction: column;
  color: #fff6e6;
}

.lightbox__title strong {
  font-size: 0.96rem;
}

.lightbox__title span {
  font-size: 0.78rem;
  color: var(--gold-300);
}

.lightbox__controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.lb-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 999px;
  border: 1px solid rgba(255, 214, 153, 0.3);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
}

.lb-btn:hover {
  background: rgba(247, 138, 30, 0.3);
}

.lb-btn--close {
  padding: 7px;
}

.lightbox__viewport {
  flex: 1;
  overflow: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 64px;
}

.lightbox__img {
  display: block;
  height: auto;
  max-height: calc(100vh - 108px);
  object-fit: contain;
  border-radius: 6px;
  background: #ffffff;
  cursor: zoom-in;
  box-shadow: 0 20px 56px rgba(0, 0, 0, 0.65);
}

.lb-arrow {
  position: fixed;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 214, 153, 0.35);
  background: rgba(43, 12, 4, 0.82);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 5;
}

.lb-arrow:hover {
  background: rgba(232, 99, 10, 0.7);
}

.lb-arrow--prev { left: 14px; }
.lb-arrow--next { right: 14px; }

/* ---------- Responsive ---------- */
@media (max-width: 900px) {
  .book-stage-row {
    grid-template-columns: 1fr;
  }

  .book-side-btn {
    display: none;
  }

  .book-frame {
    padding: 3px 4px 5px 0;
    box-shadow:
      3px 3px 0 0 #efe4cf,
      6px 6px 0 0 #d5c1a0,
      0 18px 36px rgba(10, 2, 0, 0.52);
  }

  .book-spine {
    width: 11px;
  }
}

@media (max-width: 768px) {
  .orig-hero {
    padding-top: calc(var(--nav-height) + 28px);
    padding-bottom: 22px;
  }

  .orig-body {
    padding-top: 18px;
    padding-bottom: 56px;
  }

  .orig-toolbar {
    gap: 10px;
    margin-bottom: 16px;
  }

  .orig-toolbar__top {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }

  .mode-switch {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4px;
  }

  .mode-btn {
    justify-content: center;
    padding: 9px 10px;
    font-size: 0.82rem;
    white-space: nowrap;
  }

  .book-top-status {
    width: 100%;
    justify-content: space-between;
    padding: 8px 10px 8px 14px;
    border-radius: 14px;
  }

  .book-status-copy {
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }

  .book-status-name {
    font-size: 0.86rem;
    max-width: 58vw;
  }

  .book-page-counter {
    font-size: 0.72rem;
    padding: 1px 8px;
  }

  .jump-pills-wrap {
    padding: 4px;
    border-radius: 14px;
  }

  .strip-nudge {
    display: none;
  }

  .jump-pills {
    padding: 2px 2px 4px;
    gap: 6px;
  }

  .jump-pill {
    padding: 6px 12px;
    font-size: 0.8rem;
  }

  .book-viewer {
    gap: 12px;
  }

  .book-title-bar {
    display: none;
  }

  .book-bottom-nav {
    gap: 10px;
  }

  .pill-btn {
    padding: 8px 12px;
    font-size: 0.8rem;
  }

  .page-card__frame {
    border-radius: 10px;
  }

  .lightbox__viewport {
    padding: 12px 10px;
  }

  .lb-arrow {
    width: 36px;
    height: 36px;
    top: auto;
    bottom: 16px;
    transform: none;
  }

  .lb-arrow--prev { left: 16px; }
  .lb-arrow--next { right: 16px; }
}

@media (max-width: 640px) {
  .orig-hero__actions {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 8px;
  }

  .orig-hero__actions .btn {
    width: 100%;
    justify-content: center;
    padding: 10px 12px;
    font-size: 0.82rem;
    white-space: nowrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  .book-leaf--turning.is-flipping-next,
  .book-leaf--turning.is-flipping-prev,
  .book-leaf--base::after {
    animation-duration: 1ms !important;
  }
}

@media print {
  @page {
    size: letter landscape;
    margin: 0.2in;
  }

  .no-print {
    display: none !important;
  }

  .orig-body {
    padding: 0 !important;
    background: #ffffff !important;
  }

  .orig-body::before,
  .orig-body::after {
    display: none !important;
  }

  .orig-container {
    max-width: none !important;
    padding: 0 !important;
  }

  .pages-stack {
    gap: 0 !important;
  }

  .page-card {
    break-after: page;
    page-break-after: always;
    margin: 0 !important;
  }

  .page-card__frame {
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
  }
}
</style>
