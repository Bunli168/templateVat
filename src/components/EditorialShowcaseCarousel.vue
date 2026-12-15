<script setup>
import { ref, computed, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useI18n } from '../composables/useI18n'

const props = defineProps({
  slides: {
    type: Array,
    required: true,
  },
  ariaLabel: {
    type: String,
    default: 'Pagoda highlights',
  },
})

const emit = defineEmits(['cta-click'])

const { t, isEn } = useI18n()

const currentIndex = ref(0)
let touchStartX = 0
let touchStartY = 0

watch(
  () => props.slides,
  () => {
    currentIndex.value = 0
  }
)

const activeSlide = computed(
  () => props.slides[currentIndex.value] || props.slides[0] || {}
)

const prevSlide = () => {
  if (props.slides.length <= 1) return
  currentIndex.value = (currentIndex.value - 1 + props.slides.length) % props.slides.length
}

const nextSlide = () => {
  if (props.slides.length <= 1) return
  currentIndex.value = (currentIndex.value + 1) % props.slides.length
}

const goTo = (idx) => {
  if (idx >= 0 && idx < props.slides.length) {
    currentIndex.value = idx
  }
}

const onKeydown = (e) => {
  if (e.key === 'ArrowLeft') {
    e.preventDefault()
    prevSlide()
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    nextSlide()
  }
}

const onTouchStart = (e) => {
  if (!e.touches || !e.touches.length) return
  touchStartX = e.touches[0].clientX
  touchStartY = e.touches[0].clientY
}

const onTouchEnd = (e) => {
  if (!e.changedTouches || !e.changedTouches.length) return
  const dx = e.changedTouches[0].clientX - touchStartX
  const dy = e.changedTouches[0].clientY - touchStartY
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
    if (dx < 0) nextSlide()
    else prevSlide()
  }
}
</script>

<template>
  <div
    class="showcase"
    role="region"
    aria-roledescription="carousel"
    :aria-label="ariaLabel"
    tabindex="0"
    @keydown="onKeydown"
  >
    <div
      class="showcase-frame"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
    >
      <Transition name="showcase-fade" mode="out-in">
        <div
          :key="activeSlide.id || currentIndex"
          class="showcase-media"
          :style="activeSlide.imageBg ? { backgroundColor: activeSlide.imageBg } : undefined"
        >
          <img
            v-if="activeSlide.imageFit === 'contain'"
            :src="activeSlide.image"
            alt=""
            aria-hidden="true"
            class="showcase-img-ambient"
          />
          <img
            :src="activeSlide.image"
            :alt="t(activeSlide.title, activeSlide.titleEn)"
            :style="{ objectPosition: activeSlide.imagePosition || 'center center' }"
            :class="[
              'showcase-img',
              { 'showcase-img--contain': activeSlide.imageFit === 'contain' },
            ]"
          />
        </div>
      </Transition>

      <button
        v-if="slides.length > 1"
        type="button"
        class="showcase-arrow showcase-arrow--side showcase-arrow--prev"
        :aria-label="t('រូបភាពមុន', 'Previous slide')"
        @click="prevSlide"
      >
        <ChevronLeft :size="26" :stroke-width="1.75" />
      </button>

      <button
        v-if="slides.length > 1"
        type="button"
        class="showcase-arrow showcase-arrow--side showcase-arrow--next"
        :aria-label="t('រូបភាពបន្ទាប់', 'Next slide')"
        @click="nextSlide"
      >
        <ChevronRight :size="26" :stroke-width="1.75" />
      </button>
    </div>

    <div class="showcase-copy">
        <Transition name="showcase-fade" mode="out-in">
          <div :key="`copy-${activeSlide.id || currentIndex}`">
            <p v-if="activeSlide.meta" class="showcase-meta">
              {{ t(activeSlide.meta, activeSlide.metaEn || activeSlide.meta) }}
            </p>

            <h3 class="showcase-title" :class="{ 'is-en': isEn }">
              {{ t(activeSlide.title, activeSlide.titleEn) }}
            </h3>

            <p class="showcase-desc">
              {{ t(activeSlide.description, activeSlide.descriptionEn) }}
            </p>
          </div>
        </Transition>

        <div class="showcase-footer">
          <RouterLink
            v-if="activeSlide.ctaTo && activeSlide.ctaLabel"
            :to="activeSlide.ctaTo"
            class="showcase-cta"
          >
            {{ t(activeSlide.ctaLabel, activeSlide.ctaLabelEn) }}
          </RouterLink>
          <a
            v-else-if="activeSlide.ctaHref && activeSlide.ctaLabel"
            :href="activeSlide.ctaHref"
            target="_blank"
            rel="noopener noreferrer"
            class="showcase-cta"
          >
            {{ t(activeSlide.ctaLabel, activeSlide.ctaLabelEn) }}
          </a>
          <button
            v-else-if="activeSlide.ctaLabel"
            type="button"
            class="showcase-cta"
            @click="emit('cta-click', activeSlide)"
          >
            {{ t(activeSlide.ctaLabel, activeSlide.ctaLabelEn) }}
          </button>

          <div v-if="slides.length > 1" class="showcase-nav-meta">
            <span class="showcase-counter">{{ currentIndex + 1 }} / {{ slides.length }}</span>

            <div class="showcase-dots" role="tablist" :aria-label="t('ជ្រើសរើសទំព័រ', 'Choose slide')">
              <button
                v-for="(slide, idx) in slides"
                :key="slide.id || idx"
                type="button"
                role="tab"
                class="showcase-dot"
                :class="{ 'is-active': idx === currentIndex }"
                :aria-selected="idx === currentIndex"
                :aria-label="t(`ទិដ្ឋភាពទី ${idx + 1}`, `Slide ${idx + 1}`)"
                @click="goTo(idx)"
              ></button>
            </div>

            <div class="showcase-mobile-arrows">
              <button
                type="button"
                class="showcase-mobile-btn"
                :aria-label="t('រូបភាពមុន', 'Previous slide')"
                @click="prevSlide"
              >
                <ChevronLeft :size="18" :stroke-width="2" />
              </button>
              <button
                type="button"
                class="showcase-mobile-btn"
                :aria-label="t('រូបភាពបន្ទាប់', 'Next slide')"
                @click="nextSlide"
              >
                <ChevronRight :size="18" :stroke-width="2" />
              </button>
            </div>
          </div>
        </div>
      </div>
  </div>
</template>

<style scoped>
.showcase {
  width: 100%;
  max-width: none;
  outline: none;
}

.showcase-frame {
  position: relative;
  width: 100%;
  height: clamp(280px, 46vw, 620px);
  border-radius: 0;
  overflow: hidden;
  background: #1e0702;
  border-block: 1px solid rgba(255, 214, 153, 0.2);
  box-shadow: var(--shadow-md);
}

.showcase-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255, 214, 153, 0.36);
  background: rgba(24, 6, 2, 0.56);
  backdrop-filter: blur(8px);
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 232, 198, 0.94);
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
}

.showcase-arrow--prev {
  left: clamp(12px, 2vw, 24px);
}

.showcase-arrow--next {
  right: clamp(12px, 2vw, 24px);
}

.showcase-arrow:hover {
  background: rgba(66, 16, 4, 0.88);
  border-color: var(--gold-300);
  color: #ffffff;
  transform: translateY(-50%) scale(1.06);
}

.showcase-media {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.showcase-img-ambient {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(28px) saturate(1.15);
  transform: scale(1.14);
  opacity: 0.55;
  pointer-events: none;
}

.showcase-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.showcase-img--contain {
  position: relative;
  z-index: 1;
  object-fit: contain;
}

.showcase-copy {
  max-width: var(--container-max);
  width: 100%;
  margin-inline: auto;
  padding-inline: clamp(20px, 4vw, 48px);
  padding-top: 24px;
  min-width: 0;
}

.showcase-meta {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--gold-300);
  margin-bottom: 6px;
}

.showcase-title {
  font-family: var(--font-heading);
  font-size: clamp(1.08rem, 1.55vw, 1.32rem);
  font-weight: 700;
  color: #ffffff;
  line-height: 1.45;
  margin-bottom: 10px;
}

.showcase-title.is-en {
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.showcase-desc {
  font-size: clamp(0.95rem, 1.03vw, 1.01rem);
  line-height: 1.9;
  color: var(--text-secondary);
  text-align: justify;
  margin-bottom: 20px;
}

.showcase-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
}

.showcase-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 26px;
  border-radius: 9999px;
  background: linear-gradient(135deg, #9b2210, #bd3615);
  border: 1px solid rgba(255, 208, 138, 0.42);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.92rem;
  cursor: pointer;
  box-shadow: 0 8px 20px rgba(10, 2, 0, 0.34);
  transition: transform 0.2s ease, background 0.2s ease, border-color 0.2s ease;
}

.showcase-cta:hover {
  transform: translateY(-2px);
  background: linear-gradient(135deg, #b32812, #d44419);
  border-color: var(--gold-300);
}

.showcase-nav-meta {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.showcase-counter {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
}

.showcase-dots {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.showcase-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  border: none;
  padding: 0;
  background: rgba(255, 214, 153, 0.3);
  cursor: pointer;
  transition: width 0.24s ease, background-color 0.24s ease;
}

.showcase-dot.is-active {
  width: 24px;
  background: var(--gold-300);
}

.showcase-mobile-arrows {
  display: none;
}

.showcase-mobile-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255, 214, 153, 0.35);
  background: rgba(255, 245, 235, 0.08);
  color: var(--gold-300);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.showcase-mobile-btn:hover {
  background: rgba(255, 245, 235, 0.16);
  color: #ffffff;
}

.showcase-fade-enter-active,
.showcase-fade-leave-active {
  transition: opacity 0.22s ease;
}

.showcase-fade-enter-from,
.showcase-fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .showcase-arrow--side {
    display: none;
  }

  .showcase-frame {
    height: clamp(230px, 60vw, 360px);
    border-radius: 0;
  }

  .showcase-copy {
    padding-top: 18px;
  }

  .showcase-mobile-arrows {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
}
</style>
