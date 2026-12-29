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

// Default: clean single-page mode ('book' | 'all')
const viewMode = ref('book')
const activeIndex = ref(0)
const slideDir = ref('next') // 'next' | 'prev'
const lightboxIndex = ref(null)
const zoomLevel = ref(1)
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1280)
const lightboxViewportRef = ref(null)
const isLbDragging = ref(false)
const jumpStripRef = ref(null)
const pillRefs = ref([])
const bookOuterRef = ref(null)
const isBookDragging = ref(false)
const isStripDragging = ref(false)

let touchStartX = 0
let touchStartY = 0
let touchTracking = false

// Wheel / trackpad horizontal scroll inertia filter
let wheelLockedUntil = 0
let lastWheelAbs = 0

// Lightbox wheel / pan / touch swipe state
let lbWheelLockedUntil = 0
let lbLastWheelAbs = 0
let lbDragActive = false
let lbDidDrag = false
let lbDragStartX = 0
let lbDragStartY = 0
let lbDragStartScrollLeft = 0
let lbDragStartScrollTop = 0
let lbTouchStartX = 0
let lbTouchStartY = 0
let lbTouchTracking = false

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

const lightboxPage = computed(() =>
  lightboxIndex.value !== null ? calendarPages2027[lightboxIndex.value] : null
)

// Preload adjacent pages for instant switching with zero flash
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

const flipToPage = (targetIndex) => {
  const clamped = Math.max(0, Math.min(totalPages - 1, targetIndex))
  if (clamped === activeIndex.value) return
  slideDir.value = clamped >= activeIndex.value ? 'next' : 'prev'
  activeIndex.value = clamped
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
const zoomedImgStyle = computed(() => {
  if (zoomLevel.value <= 1) return undefined
  const baseWidth = Math.max(windowWidth.value * 0.88, 720)
  return {
    width: `${Math.round(baseWidth * zoomLevel.value)}px`,
  }
})

const centerLightboxScroll = async () => {
  await nextTick()
  const vp = lightboxViewportRef.value
  if (!vp) return
  vp.scrollLeft = Math.max(0, (vp.scrollWidth - vp.clientWidth) / 2)
  vp.scrollTop = Math.max(0, (vp.scrollHeight - vp.clientHeight) / 2)
}

const openLightbox = (pageId) => {
  const idx = calendarPages2027.findIndex((p) => p.id === pageId)
  if (idx === -1) return
  windowWidth.value = window.innerWidth
  lightboxIndex.value = idx
  zoomLevel.value = 1
  document.body.style.overflow = 'hidden'
  centerLightboxScroll()
}

const closeLightbox = () => {
  lightboxIndex.value = null
  zoomLevel.value = 1
  lbDragActive = false
  isLbDragging.value = false
  document.body.style.overflow = ''
}

const setZoomLevel = (next) => {
  const clamped = Math.max(1, Math.min(2.5, Math.round(next * 2) / 2))
  zoomLevel.value = clamped
  centerLightboxScroll()
}

const zoomIn = () => setZoomLevel(zoomLevel.value + 0.5)
const zoomOut = () => setZoomLevel(zoomLevel.value - 0.5)

const cycleZoom = () => {
  if (lbDidDrag) return
  if (zoomLevel.value >= 2) setZoomLevel(1)
  else setZoomLevel(zoomLevel.value + 0.5)
}

const lightboxPrev = () => {
  if (lightboxIndex.value === null) return
  const nextIdx = (lightboxIndex.value - 1 + totalPages) % totalPages
  lightboxIndex.value = nextIdx
  activeIndex.value = nextIdx
  zoomLevel.value = 1
  centerLightboxScroll()
}

const lightboxNext = () => {
  if (lightboxIndex.value === null) return
  const nextIdx = (lightboxIndex.value + 1) % totalPages
  lightboxIndex.value = nextIdx
  activeIndex.value = nextIdx
  zoomLevel.value = 1
  centerLightboxScroll()
}

// Lightbox wheel: pinch-zoom with ctrl/meta, native 2D scroll when zoomed, page-flip scroll at 100%
const onLightboxWheel = (e) => {
  if (lightboxIndex.value === null) return

  // Trackpad pinch-to-zoom
  if (e.ctrlKey || e.metaKey) {
    e.preventDefault()
    const step = e.deltaY < 0 ? 0.5 : -0.5
    setZoomLevel(zoomLevel.value + step)
    return
  }

  // When zoomed in (> 100%), allow native 2D scrolling freely
  if (zoomLevel.value > 1) {
    return
  }

  // At 100% fit-to-screen, scrolling left/right OR up/down flips pages cleanly
  const rawDelta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY
  const absDelta = Math.abs(rawDelta)
  if (absDelta < 4) return

  e.preventDefault()

  const now = Date.now()
  const isNewImpulse = absDelta > lbLastWheelAbs + 18 && now > lbWheelLockedUntil - 220
  if (now < lbWheelLockedUntil && !isNewImpulse) {
    if (absDelta > 6) lbWheelLockedUntil = Math.max(lbWheelLockedUntil, now + 140)
    lbLastWheelAbs = absDelta
    return
  }

  if (absDelta < 18) {
    lbLastWheelAbs = absDelta
    return
  }

  if (rawDelta > 0) lightboxNext()
  else lightboxPrev()

  lbWheelLockedUntil = now + 380
  lbLastWheelAbs = absDelta
}

// Lightbox mouse drag: 2D pan when zoomed, drag left/right to flip pages at 100%
const onLbPointerDown = (e) => {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  const vp = lightboxViewportRef.value
  if (!vp) return
  lbDragActive = true
  lbDidDrag = false
  lbDragStartX = e.clientX
  lbDragStartY = e.clientY
  lbDragStartScrollLeft = vp.scrollLeft
  lbDragStartScrollTop = vp.scrollTop
}

const onLbPointerMove = (e) => {
  if (!lbDragActive) return
  const vp = lightboxViewportRef.value
  if (!vp) return
  const dx = e.clientX - lbDragStartX
  const dy = e.clientY - lbDragStartY
  if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
    lbDidDrag = true
    isLbDragging.value = true
  }
  if (zoomLevel.value > 1 && lbDidDrag) {
    vp.scrollLeft = lbDragStartScrollLeft - dx
    vp.scrollTop = lbDragStartScrollTop - dy
  }
}

const onLbPointerUp = (e) => {
  if (!lbDragActive) return
  lbDragActive = false
  isLbDragging.value = false
  if (zoomLevel.value <= 1) {
    const dx = e.clientX - lbDragStartX
    const dy = e.clientY - lbDragStartY
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      lbDidDrag = true
      if (dx < 0) lightboxNext()
      else lightboxPrev()
    }
  }
  if (lbDidDrag) {
    setTimeout(() => {
      lbDidDrag = false
    }, 60)
  }
}

// Lightbox touch swipe at 100% zoom (at >100% allow native 2D touch scroll)
const onLbTouchStart = (e) => {
  if (zoomLevel.value > 1 || e.touches.length !== 1) return
  lbTouchStartX = e.touches[0].clientX
  lbTouchStartY = e.touches[0].clientY
  lbTouchTracking = true
}

const onLbTouchEnd = (e) => {
  if (!lbTouchTracking || zoomLevel.value > 1 || e.changedTouches.length !== 1) return
  lbTouchTracking = false
  const dx = e.changedTouches[0].clientX - lbTouchStartX
  const dy = e.changedTouches[0].clientY - lbTouchStartY
  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    if (dx < 0) lightboxNext()
    else lightboxPrev()
  }
}

const onWindowResize = () => {
  windowWidth.value = window.innerWidth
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
  window.addEventListener('pointerup', onLbPointerUp)
  window.addEventListener('resize', onWindowResize)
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

// Bind non-passive wheel listener to lightboxViewportRef whenever Lightbox is open
watch(
  lightboxViewportRef,
  (el, oldEl) => {
    if (oldEl) oldEl.removeEventListener('wheel', onLightboxWheel)
    if (el) el.addEventListener('wheel', onLightboxWheel, { passive: false })
  },
  { immediate: true }
)

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('pointerup', onBookPointerUp)
  window.removeEventListener('pointerup', onStripPointerUp)
  window.removeEventListener('pointerup', onLbPointerUp)
  window.removeEventListener('resize', onWindowResize)
  bookOuterRef.value?.removeEventListener('wheel', onBookWheel)
  lightboxViewportRef.value?.removeEventListener('wheel', onLightboxWheel)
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
                  'ទស្សនាប្រតិទិនវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា ម្ដងមួយទំព័រ (១៦ ទំព័រពេញលេញ)។ Scroll ឬអូសឆ្វេង-ស្ដាំដើម្បីប្ដូរទំព័រ។',
                  'Browse all 16 original pages of the 2027 Watt Mahasanghadhipati Iowa calendar one page at a time. Scroll, swipe, or press arrow keys to switch pages.'
                )
              }}
            </p>
          </div>

          <div class="orig-hero__actions">
            <a
              :href="calendarMeta.pdfUrl"
              download="khmer-calendar-2027.pdf"
              class="hero-mini-btn hero-mini-btn--gold"
            >
              <Download :size="14" />
              <span>{{ t('ទាញយក PDF', 'Download PDF') }}</span>
            </a>
            <button type="button" class="hero-mini-btn hero-mini-btn--ghost" @click="printCalendar">
              <Printer :size="14" />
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
                <span>{{ t('ម្ដង ១ ទំព័រ', 'Single Page') }}</span>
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

        <!-- MODE 1: Clean Single-Page Viewer (No 3D Book Frame) -->
        <div v-if="viewMode === 'book'" class="book-viewer no-print">
          <div class="book-title-bar">
            <span class="book-title-bar__hint">
              {{ t('Scroll ឬអូសឆ្វេង-ស្ដាំដើម្បីប្ដូរទំព័រ • ចុចកណ្ដាលដើម្បីពង្រីក', 'Scroll, drag, or swipe left/right to switch pages • Tap center to zoom') }}
            </span>
          </div>

          <div class="book-stage-row">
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
                <div class="book-viewport">
                  <Transition
                    :name="slideDir === 'next' ? 'page-slide-next' : 'page-slide-prev'"
                    mode="out-in"
                  >
                    <img
                      :key="activePage.id"
                      :src="activePage.image"
                      :alt="t(activePage.labelKh, activePage.labelEn)"
                      :width="activePage.width || 2640"
                      :height="activePage.height || 2040"
                      class="book-img"
                      decoding="async"
                    />
                  </Transition>

                  <!-- Interactive Click Zones (Edge Switch & Center Zoom) -->
                  <button
                    v-if="!isFirstPage"
                    type="button"
                    class="book-zone book-zone--left"
                    :aria-label="t('បើកទៅទំព័រមុន', 'Previous page')"
                    @click="onBookZoneClick('prev')"
                  ></button>

                  <button
                    type="button"
                    class="book-zone book-zone--center"
                    :aria-label="t(`ពង្រីកមើល ${activePage.labelKh}`, `Zoom ${activePage.labelEn}`)"
                    @click="onBookZoneClick('zoom')"
                  ></button>

                  <button
                    v-if="!isLastPage"
                    type="button"
                    class="book-zone book-zone--right"
                    :aria-label="t('បើកទៅទំព័របន្ទាប់', 'Next page')"
                    @click="onBookZoneClick('next')"
                  ></button>
                </div>
              </div>
            </div>
          </div>

          <!-- Sleek Unified Bottom Navigation & Scrubber Capsule -->
          <div class="book-bottom-nav">
            <button
              type="button"
              class="nav-step-btn"
              :disabled="isFirstPage"
              :aria-label="t('ទំព័រមុន', 'Previous page')"
              @click="prevPage"
            >
              <ChevronLeft :size="17" />
              <span class="nav-step-btn__label">{{ t('មុន', 'Prev') }}</span>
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
                {{ activeIndex + 1 }}<span class="book-progress-sep">/</span>{{ totalPages }}
              </span>
            </div>

            <button
              type="button"
              class="nav-step-btn nav-step-btn--next"
              :disabled="isLastPage"
              :aria-label="t('ទំព័របន្ទាប់', 'Next page')"
              @click="nextPage"
            >
              <span class="nav-step-btn__label">{{ t('បន្ទាប់', 'Next') }}</span>
              <ChevronRight :size="17" />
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
                  <span>{{ t('មើល ១ ទំព័រ', 'Single View') }}</span>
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
            <button
              type="button"
              class="lb-btn lb-btn--icon"
              :disabled="zoomLevel <= 1"
              :aria-label="t('បង្រួម', 'Zoom out')"
              @click="zoomOut"
            >
              <ZoomOut :size="17" />
            </button>
            <button type="button" class="lb-btn" @click="cycleZoom">
              <span>{{ Math.round(zoomLevel * 100) }}%</span>
            </button>
            <button
              type="button"
              class="lb-btn lb-btn--icon"
              :disabled="zoomLevel >= 2.5"
              :aria-label="t('ពង្រីក', 'Zoom in')"
              @click="zoomIn"
            >
              <ZoomIn :size="17" />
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

        <div
          ref="lightboxViewportRef"
          class="lightbox__viewport"
          :class="{ 'is-zoomed': zoomLevel > 1, 'is-dragging': isLbDragging }"
          @click.self="closeLightbox"
          @pointerdown="onLbPointerDown"
          @pointermove="onLbPointerMove"
          @touchstart.passive="onLbTouchStart"
          @touchend.passive="onLbTouchEnd"
        >
          <img
            :src="lightboxPage.image"
            :alt="t(lightboxPage.labelKh, lightboxPage.labelEn)"
            class="lightbox__img"
            :class="{ 'lightbox__img--zoomed': zoomLevel > 1 }"
            :style="zoomedImgStyle"
            draggable="false"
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
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.hero-mini-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.18s ease;
}

.hero-mini-btn--gold {
  background: #fff7eb;
  color: #3b0e03;
  border: 1px solid rgba(255, 214, 153, 0.6);
  box-shadow: 0 4px 12px rgba(10, 2, 0, 0.22);
}

.hero-mini-btn--gold:hover {
  background: #ffffff;
  transform: translateY(-1px);
}

.hero-mini-btn--ghost {
  background: rgba(255, 245, 235, 0.08);
  color: #fff3e3;
  border: 1px solid rgba(255, 214, 153, 0.3);
}

.hero-mini-btn--ghost:hover {
  background: rgba(247, 138, 30, 0.24);
  border-color: var(--gold-300);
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
  display: block;
}

.book-outer {
  width: 100%;
  max-width: none;
  margin-inline: auto;
  touch-action: pan-y;
  overscroll-behavior-x: contain;
}

.book-outer.is-dragging,
.book-outer.is-dragging .book-zone {
  cursor: grabbing !important;
}

/* Clean Flat Calendar Frame (Matching All 16 Pages View) */
.book-frame {
  position: relative;
  border: 1.5px solid rgba(255, 214, 153, 0.3);
  border-radius: 14px;
  overflow: hidden;
  background: #ffffff;
  box-shadow: 0 20px 48px rgba(10, 2, 0, 0.45);
}

.book-viewport {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: #ffffff;
}

.page-slide-next-enter-active,
.page-slide-next-leave-active,
.page-slide-prev-enter-active,
.page-slide-prev-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.page-slide-next-enter-from {
  opacity: 0;
  transform: translateX(18px);
}

.page-slide-next-leave-to {
  opacity: 0;
  transform: translateX(-18px);
}

.page-slide-prev-enter-from {
  opacity: 0;
  transform: translateX(-18px);
}

.page-slide-prev-leave-to {
  opacity: 0;
  transform: translateX(18px);
}

.book-img {
  display: block;
  width: 100%;
  height: auto;
  user-select: none;
  -webkit-user-drag: none;
}

/* Interactive Click Zones on the Page (Completely Transparent — Zero Blocking) */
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

/* Bottom Unified Single-Line Capsule Bar */
.book-bottom-nav {
  width: 100%;
  max-width: 640px;
  margin-inline: auto;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 8px;
  border-radius: 999px;
  background: rgba(255, 245, 235, 0.06);
  border: 1px solid rgba(255, 214, 153, 0.2);
}

.nav-step-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 36px;
  padding: 0 14px;
  border-radius: 999px;
  white-space: nowrap;
  flex-shrink: 0;
  font-size: 0.82rem;
  font-weight: 600;
  border: 1px solid rgba(255, 214, 153, 0.24);
  background: rgba(255, 245, 235, 0.08);
  color: #fff5e6;
  cursor: pointer;
  transition: all 0.18s ease;
}

.nav-step-btn:hover:not(:disabled) {
  background: rgba(247, 138, 30, 0.26);
  border-color: var(--gold-300);
}

.nav-step-btn--next {
  background: linear-gradient(135deg, var(--robe-700), var(--robe-500));
  border-color: rgba(255, 214, 153, 0.4);
  color: #ffffff;
}

.nav-step-btn--next:hover:not(:disabled) {
  filter: brightness(1.08);
}

.nav-step-btn:disabled {
  opacity: 0.34;
  cursor: not-allowed;
}

.book-progress-wrap {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
}

.book-scrubber {
  -webkit-appearance: none;
  appearance: none;
  flex: 1;
  min-width: 0;
  height: 5px;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    #f7a23b 0%,
    #e8630a var(--scrub-pct, 0%),
    rgba(255, 240, 224, 0.18) var(--scrub-pct, 0%),
    rgba(255, 240, 224, 0.18) 100%
  );
  outline: none;
  cursor: pointer;
}

.book-scrubber::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffd08a;
  border: 2px solid #471104;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
  cursor: grab;
  transition: transform 0.15s ease;
}

.book-scrubber::-webkit-slider-thumb:hover,
.book-scrubber::-webkit-slider-thumb:active {
  transform: scale(1.18);
  cursor: grabbing;
}

.book-scrubber::-moz-range-thumb {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #ffd08a;
  border: 2px solid #471104;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
  cursor: grab;
}

.book-progress-text {
  font-size: 0.8rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--gold-300);
  white-space: nowrap;
  flex-shrink: 0;
}

.book-progress-sep {
  opacity: 0.5;
  margin-inline: 2px;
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
  width: 100vw;
  height: 100dvh;
  overflow: hidden;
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

.lb-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.lb-btn--icon,
.lb-btn--close {
  padding: 7px;
}

.lightbox__viewport {
  flex: 1 1 0%;
  min-height: 0;
  min-width: 0;
  overflow: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  display: flex;
  padding: 20px 64px;
  scrollbar-width: thin;
  scrollbar-color: rgba(247, 162, 59, 0.6) rgba(255, 255, 255, 0.08);
  user-select: none;
}

.lightbox__viewport::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.lightbox__viewport::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.06);
}

.lightbox__viewport::-webkit-scrollbar-thumb {
  background: rgba(247, 162, 59, 0.58);
  border-radius: 999px;
}

.lightbox__viewport.is-zoomed {
  cursor: grab;
}

.lightbox__viewport.is-dragging,
.lightbox__viewport.is-dragging .lightbox__img {
  cursor: grabbing !important;
}

.lightbox__img {
  display: block;
  margin: auto;
  flex-shrink: 0;
  width: auto;
  height: auto;
  max-width: 100%;
  max-height: calc(100dvh - 116px);
  object-fit: contain;
  border-radius: 6px;
  background: #ffffff;
  cursor: zoom-in;
  box-shadow: 0 20px 56px rgba(0, 0, 0, 0.65);
  -webkit-user-drag: none;
}

.lightbox__img--zoomed {
  max-width: none;
  max-height: none;
  height: auto;
  cursor: grab;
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
    padding: 5px 6px;
  }

  .book-frame,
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
  .hero-mini-btn {
    padding: 6px 12px;
    font-size: 0.76rem;
  }
}

@media (max-width: 560px) {
  .nav-step-btn__label {
    display: none;
  }

  .nav-step-btn {
    width: 36px;
    padding: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .page-slide-next-enter-active,
  .page-slide-next-leave-active,
  .page-slide-prev-enter-active,
  .page-slide-prev-leave-active {
    transition-duration: 1ms !important;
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
