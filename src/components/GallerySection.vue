<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import { ArrowUpRight, X, ChevronUp, ChevronDown, Maximize2 } from 'lucide-vue-next'
import { galleryItems } from '../data/pagodaData'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const activeCategory = ref('all')
const activeIndex = ref(null)
const scrollContainerRef = ref(null)
const slideRefs = ref([])

let observer = null

const categories = computed(() => {
  const unique = [...new Set(galleryItems.map((i) => i.category))]
  return [
    { id: 'all', label: t('រូបភាពទាំងអស់', 'All Photos'), count: galleryItems.length },
    ...unique.map((c) => ({
      id: c,
      label: c,
      count: galleryItems.filter((i) => i.category === c).length,
    })),
  ]
})

const filteredItems = computed(() => {
  if (activeCategory.value === 'all') return galleryItems
  return galleryItems.filter((item) => item.category === activeCategory.value)
})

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
          if (!Number.isNaN(idx)) activeIndex.value = idx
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
    activeIndex.value = idx
  }
}

const openPhoto = async (idx) => {
  activeIndex.value = idx
  document.body.style.overflow = 'hidden'
  await nextTick()
  scrollToSlide(idx, 'instant')
  setupObserver()
}

const closePhoto = () => {
  cleanupObserver()
  activeIndex.value = null
  document.body.style.overflow = ''
}

const prevPhoto = () => {
  if (activeIndex.value === null) return
  const next = Math.max(0, activeIndex.value - 1)
  scrollToSlide(next, 'smooth')
}

const nextPhoto = () => {
  if (activeIndex.value === null) return
  const next = Math.min(filteredItems.value.length - 1, activeIndex.value + 1)
  scrollToSlide(next, 'smooth')
}

const handleKeydown = (e) => {
  if (activeIndex.value === null) return
  if (e.key === 'Escape') closePhoto()
  else if (e.key === 'ArrowUp') {
    e.preventDefault()
    prevPhoto()
  } else if (e.key === 'ArrowDown') {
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
      <!-- Category Filter Bar -->
      <div class="gallery-toolbar">
        <div class="gallery-filters" role="group" aria-label="ច្រោះប្រភេទរូបភាព">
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
          <span>{{ t('ចុចលើរូបភាពដើម្បីពង្រីកមើលពេញអេក្រង់', 'Click any frame to view full size') }}</span>
        </span>
      </div>

      <!-- Compact 3-Column Gallery Grid with Golden Light Sweep & FLIP Motion -->
      <TransitionGroup name="gallery-morph" tag="div" class="gallery-grid">
        <figure
          v-for="(item, idx) in filteredItems"
          :key="item.id"
          class="g-card"
          :style="{ '--stagger': `${idx * 65}ms` }"
          tabindex="0"
          role="button"
          :aria-label="`ពង្រីករូបភាព៖ ${item.title}`"
          @click="openPhoto(idx)"
          @keydown.enter.prevent="openPhoto(idx)"
        >
          <!-- Image Layer -->
          <div class="g-card__media">
            <img :src="item.src" :alt="item.title" class="g-card__img" loading="lazy" />
          </div>

          <!-- Golden Light Sweep + Subtle Inner Frame -->
          <div class="g-card__sheen" aria-hidden="true"></div>
          <div class="g-card__frame" aria-hidden="true"></div>
          <div class="g-card__scrim" aria-hidden="true"></div>

          <!-- Top Meta -->
          <div class="g-card__top">
            <span class="g-card__index">0{{ idx + 1 }}</span>
            <span class="g-card__cat">{{ item.category }}</span>
            <span class="g-card__orb" aria-hidden="true">
              <ArrowUpRight :size="15" />
            </span>
          </div>

          <!-- Bottom Floating Glass Dock (Expands Smoothly on Hover) -->
          <figcaption class="g-card__dock">
            <h3 class="g-card__title">{{ item.title }}</h3>
            <div class="g-card__reveal">
              <p class="g-card__desc">{{ item.description }}</p>
              <span class="g-card__cta">
                <span>{{ t('មើលរូបភាពធំ', 'View Full Photo') }}</span>
                <ArrowUpRight :size="13" />
              </span>
            </div>
          </figcaption>
        </figure>
      </TransitionGroup>
    </div>

    <!-- Vertical-Scroll Editorial Lightbox Modal -->
    <Teleport to="body">
      <transition name="lb-fade">
        <div
          v-if="activeIndex !== null && filteredItems[activeIndex]"
          class="lightbox"
          role="dialog"
          aria-modal="true"
          :aria-label="filteredItems[activeIndex].title"
          @click.self="closePhoto"
        >
          <div class="lightbox__shell">
            <!-- Sticky Top Bar -->
            <div class="lightbox__topbar">
              <div class="lightbox__topbar-meta">
                <span class="lightbox__counter">0{{ activeIndex + 1 }} / 0{{ filteredItems.length }}</span>
                <span class="lightbox__topbar-cat">{{ filteredItems[activeIndex].category }}</span>
                <strong class="lightbox__topbar-title">{{ filteredItems[activeIndex].title }}</strong>
              </div>

              <div class="lightbox__topbar-actions">
                <button
                  type="button"
                  class="lightbox__ctrl"
                  :disabled="activeIndex <= 0"
                  aria-label="ឡើងលើរូបភាពមុន"
                  @click="prevPhoto"
                >
                  <ChevronUp :size="18" />
                </button>
                <button
                  type="button"
                  class="lightbox__ctrl"
                  :disabled="activeIndex >= filteredItems.length - 1"
                  aria-label="ចុះក្រោមរូបភាពបន្ទាប់"
                  @click="nextPhoto"
                >
                  <ChevronDown :size="18" />
                </button>
                <button
                  type="button"
                  class="lightbox__close"
                  aria-label="បិទរូបភាព"
                  @click="closePhoto"
                >
                  <X :size="18" />
                </button>
              </div>
            </div>

            <!-- Vertical Scrollable Photo Stream -->
            <div ref="scrollContainerRef" class="lightbox__scroll">
              <article
                v-for="(photo, idx) in filteredItems"
                :key="photo.id"
                :ref="(el) => { slideRefs[idx] = el }"
                :data-idx="idx"
                class="lb-slide"
                :class="{ 'lb-slide--active': activeIndex === idx }"
              >
                <div class="lb-slide__media">
                  <img :src="photo.src" :alt="photo.title" class="lb-slide__img" />
                </div>
                <div class="lb-slide__info">
                  <div class="lb-slide__meta">
                    <span class="lb-slide__num">0{{ idx + 1 }}</span>
                    <span class="lb-slide__cat">{{ photo.category }}</span>
                  </div>
                  <h3>{{ photo.title }}</h3>
                  <p>{{ photo.description }}</p>
                </div>
              </article>
            </div>

            <!-- Right Vertical Progress Dots -->
            <div class="lightbox__rail" aria-label="រំកិលទៅរូបភាព">
              <button
                v-for="(photo, idx) in filteredItems"
                :key="photo.id"
                type="button"
                class="lb-dot"
                :class="{ 'lb-dot--active': activeIndex === idx }"
                :aria-label="photo.title"
                @click="scrollToSlide(idx)"
              ></button>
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
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 30px;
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

/* =========================================================
   COMPACT 3-COL GALLERY CARDS WITH GOLDEN LIGHT SWEEP (NO 3D)
   ========================================================= */
.gallery-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.g-card {
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  aspect-ratio: 4 / 3.25;
  cursor: pointer;
  background: #1d0702;
  border: 1px solid rgba(255, 214, 153, 0.2);
  box-shadow: 0 14px 34px rgba(10, 2, 0, 0.34);
  transition:
    transform 0.34s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.28s ease,
    box-shadow 0.34s ease;
  animation: cardReveal 0.58s cubic-bezier(0.22, 1, 0.36, 1) backwards;
  animation-delay: var(--stagger, 0ms);
}

@keyframes cardReveal {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.97);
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
  object-position: center 35%;
  transform: scale(1.01);
  transition: transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
}

.g-card:hover .g-card__img {
  transform: scale(1.08);
}

/* Signature Diagonal Golden Light Sweep */
.g-card__sheen {
  position: absolute;
  inset: 0;
  z-index: 2;
  pointer-events: none;
  background: linear-gradient(
    115deg,
    transparent 26%,
    rgba(255, 232, 194, 0.26) 48%,
    rgba(255, 208, 138, 0.1) 56%,
    transparent 70%
  );
  transform: translateX(-130%);
  transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
}

.g-card:hover .g-card__sheen {
  transform: translateX(130%);
}

/* Subtle Inner Golden Hairline Frame */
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
    rgba(22, 5, 2, 0.32) 0%,
    rgba(22, 5, 2, 0.02) 40%,
    rgba(22, 5, 2, 0.5) 72%,
    rgba(22, 5, 2, 0.9) 100%
  );
}

/* Top Bar */
.g-card__top {
  position: absolute;
  top: 14px;
  left: 14px;
  right: 14px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 8px;
}

.g-card__index {
  font-family: var(--font-heading);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--gold-300);
  padding: 4px 9px;
  border-radius: 9999px;
  background: rgba(24, 6, 2, 0.66);
  border: 1px solid rgba(255, 214, 153, 0.34);
  backdrop-filter: blur(10px);
}

.g-card__cat {
  padding: 4px 10px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.24);
  color: #ffffff;
  font-size: 0.72rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.g-card__orb {
  margin-left: auto;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: rgba(24, 6, 2, 0.58);
  border: 1px solid rgba(255, 214, 153, 0.36);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(12px);
  transition:
    background-color 0.26s ease,
    color 0.26s ease,
    border-color 0.26s ease,
    transform 0.32s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.g-card:hover .g-card__orb {
  background: #ffffff;
  border-color: #ffffff;
  color: #170602;
  transform: scale(1.08) rotate(12deg);
}

/* Bottom Floating Glass Dock */
.g-card__dock {
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: 14px;
  z-index: 3;
  padding: 12px 15px;
  border-radius: 15px;
  background: rgba(24, 6, 2, 0.6);
  border: 1px solid rgba(255, 214, 153, 0.22);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  transition:
    background-color 0.28s ease,
    border-color 0.28s ease,
    transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
}

.g-card:hover .g-card__dock {
  background: rgba(24, 6, 2, 0.82);
  border-color: rgba(255, 214, 153, 0.44);
  transform: translateY(-3px);
}

.g-card__title {
  font-family: var(--font-heading);
  font-size: 0.98rem;
  font-weight: 700;
  line-height: 1.4;
  color: #ffffff;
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
  margin-top: 6px;
}

.g-card__desc {
  font-size: 0.8rem;
  line-height: 1.6;
  color: rgba(255, 240, 224, 0.88);
  margin-bottom: 8px;
}

.g-card__cta {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--gold-300);
}

/* Vue TransitionGroup FLIP Morph Motion */
.gallery-morph-move {
  transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-morph-enter-active {
  transition: opacity 0.38s ease, transform 0.44s cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-morph-leave-active {
  transition: opacity 0.24s ease, transform 0.28s ease;
  position: absolute;
}

.gallery-morph-enter-from {
  opacity: 0;
  transform: translateY(16px) scale(0.95);
}

.gallery-morph-leave-to {
  opacity: 0;
  transform: scale(0.94);
}

/* =========================================================
   VERTICAL-SCROLL EDITORIAL LIGHTBOX MODAL
   ========================================================= */
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 320;
  background: rgba(16, 4, 2, 0.9);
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
  max-width: 960px;
  height: min(90svh, 860px);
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
  gap: 16px;
  padding: 14px 20px;
  background: rgba(30, 8, 3, 0.92);
  border-bottom: 1px solid rgba(255, 214, 153, 0.16);
  backdrop-filter: blur(14px);
  z-index: 3;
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

.lightbox__topbar-cat {
  font-size: 0.78rem;
  color: var(--gold-300);
  font-weight: 600;
  flex-shrink: 0;
}

.lightbox__topbar-title {
  font-size: 0.92rem;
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

.lightbox__ctrl,
.lightbox__close {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color 0.22s ease,
    border-color 0.22s ease,
    transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.2s ease;
}

.lightbox__ctrl:disabled {
  opacity: 0.32;
  cursor: not-allowed;
}

.lightbox__ctrl:not(:disabled):hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 214, 153, 0.65);
  transform: scale(1.06);
}

.lightbox__close:hover {
  background: linear-gradient(135deg, var(--robe-600), var(--robe-500));
  border-color: rgba(255, 224, 168, 0.75);
  transform: scale(1.08) rotate(90deg);
}

/* Smooth Vertical Scroll Feed */
.lightbox__scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scroll-behavior: smooth;
  padding: 26px 52px 36px 28px;
  display: flex;
  flex-direction: column;
  gap: 28px;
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
  border-color: rgba(255, 214, 153, 0.45);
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
  max-height: 66svh;
  object-fit: contain;
  display: block;
}

.lb-slide__info {
  padding: 18px 24px 22px;
  color: #ffffff;
}

.lb-slide__meta {
  display: flex;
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

.lb-slide__info h3 {
  font-family: var(--font-heading);
  font-size: 1.2rem;
  margin-bottom: 6px;
  line-height: 1.4;
}

.lb-slide__info p {
  font-size: 0.92rem;
  color: var(--text-on-dark-muted);
  line-height: 1.7;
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

.lb-fade-enter-active,
.lb-fade-leave-active {
  transition: opacity 0.28s ease;
}

.lb-fade-enter-active .lightbox__shell,
.lb-fade-leave-active .lightbox__shell {
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
}

.lb-fade-enter-from,
.lb-fade-leave-to {
  opacity: 0;
}

.lb-fade-enter-from .lightbox__shell {
  transform: scale(0.94) translateY(20px);
  opacity: 0;
}

.lb-fade-leave-to .lightbox__shell {
  transform: scale(0.96) translateY(10px);
  opacity: 0;
}

/* =========================================================
   RESPONSIVE & REDUCED MOTION
   ========================================================= */
@media (max-width: 960px) {
  .gallery-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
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
  .g-card__sheen,
  .gallery-morph-move {
    animation: none !important;
    transition: none !important;
    transform: none !important;
  }
}
</style>
