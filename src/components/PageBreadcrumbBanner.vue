<script setup>
import { RouterLink } from 'vue-router'
import { Sparkles, ArrowUpRight } from 'lucide-vue-next'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

defineProps({
  image: { type: String, required: true },
  imageAlt: { type: String, default: '' },
  imagePosition: { type: String, default: 'center 42%' },
  crumb: { type: String, required: true },
  crumbEn: { type: String, default: '' },
  eyebrow: { type: String, default: '' },
  eyebrowEn: { type: String, default: '' },
  title: { type: String, required: true },
  titleEn: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  subtitleEn: { type: String, default: '' },
  stats: { type: Array, default: () => [] },
  ctaTo: { type: String, default: '' },
  ctaHref: { type: String, default: '' },
  ctaLabel: { type: String, default: '' },
  ctaLabelEn: { type: String, default: '' },
})
</script>

<template>
  <header class="page-hero">
    <div class="page-hero__ambient" aria-hidden="true">
      <img :src="image" alt="" :style="{ objectPosition: imagePosition }" />
    </div>

    <div class="container page-hero__inner">
      <div class="page-hero__grid">
        <!-- Text Column (Left on Desktop, Below Image on Mobile) -->
        <div class="page-hero__main">
          <span v-if="eyebrow" class="hero-eyebrow">
            <Sparkles :size="14" />
            <span>{{ t(eyebrow, eyebrowEn) }}</span>
          </span>

          <h1 class="page-hero__title">
            {{ t(title, titleEn) }}
          </h1>

          <p v-if="subtitle" class="page-hero__subtitle">
            {{ t(subtitle, subtitleEn) }}
          </p>

          <div v-if="stats.length || ctaLabel" class="page-hero__footer">
            <div v-if="stats.length" class="hero-highlights">
              <div v-for="stat in stats" :key="stat.value" class="hero-stat">
                <strong>{{ t(stat.value, stat.valueEn || stat.value) }}</strong>
                <span>{{ t(stat.label, stat.labelEn) }}</span>
              </div>
            </div>

            <RouterLink v-if="ctaTo && ctaLabel" :to="ctaTo" class="btn btn--gold hero-cta">
              <span>{{ t(ctaLabel, ctaLabelEn) }}</span>
              <ArrowUpRight :size="16" />
            </RouterLink>

            <a
              v-else-if="ctaHref && ctaLabel"
              :href="ctaHref"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--gold hero-cta"
            >
              <span>{{ t(ctaLabel, ctaLabelEn) }}</span>
              <ArrowUpRight :size="16" />
            </a>
          </div>
        </div>

        <!-- Dedicated Unobstructed Photo Frame (Right on Desktop, Full-Bleed Top on Mobile) -->
        <div class="page-hero__media">
          <img
            :src="image"
            :alt="imageAlt || title"
            :style="{ objectPosition: imagePosition }"
            fetchpriority="high"
          />
          <div class="page-hero__media-fade" aria-hidden="true"></div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
.page-hero {
  position: relative;
  padding-top: calc(var(--nav-height) + 38px);
  padding-bottom: clamp(32px, 4.5vw, 52px);
  overflow: hidden;
  background:
    radial-gradient(circle at 82% 20%, rgba(247, 138, 30, 0.2) 0%, transparent 50%),
    linear-gradient(165deg, #3b0e03 0%, #240702 100%);
}

.page-hero__ambient {
  position: absolute;
  inset: -40px;
  z-index: 0;
  pointer-events: none;
  opacity: 0.14;
  filter: blur(42px);
}

.page-hero__ambient img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.page-hero__inner {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.page-hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: clamp(24px, 4vw, 48px);
}

.page-hero__main {
  min-width: 0;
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

.page-hero__title {
  font-family: var(--font-display);
  font-size: clamp(1.9rem, 3.4vw, 2.95rem);
  font-weight: 700;
  line-height: 1.28;
  color: #ffffff;
  text-shadow: 0 8px 26px rgba(15, 3, 1, 0.42);
  margin-bottom: 12px;
}

.page-hero__subtitle {
  font-size: clamp(0.95rem, 1.15vw, 1.04rem);
  color: rgba(255, 245, 236, 0.9);
  line-height: 1.8;
  max-width: 660px;
}

.page-hero__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: 22px;
}

.hero-highlights {
  display: flex;
  gap: 10px;
}

.hero-stat {
  padding: 10px 16px;
  border-radius: 16px;
  background: rgba(28, 7, 2, 0.58);
  border: 1px solid rgba(255, 214, 153, 0.28);
  backdrop-filter: blur(12px);
  text-align: center;
  min-width: 124px;
}

.hero-stat strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.02rem;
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
  white-space: nowrap;
}

.page-hero__media {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid rgba(255, 214, 153, 0.28);
  box-shadow: 0 22px 52px rgba(10, 2, 0, 0.5);
  background: #1a0602;
}

.page-hero__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.page-hero__media-fade {
  display: none;
}

@media (max-width: 980px) {
  .page-hero {
    padding-top: 0;
  }

  .page-hero__grid {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .page-hero__media {
    order: -1;
    width: 100vw;
    margin-left: calc(50% - 50vw);
    margin-right: calc(50% - 50vw);
    aspect-ratio: auto;
    height: clamp(320px, 52svh, 440px);
    border-radius: 0;
    border: none;
    box-shadow: none;
  }

  .page-hero__media-fade {
    display: block;
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(
      180deg,
      rgba(24, 6, 2, 0.45) 0%,
      transparent 24%,
      transparent 78%,
      #240702 100%
    );
  }
}

@media (max-width: 640px) {
  .page-hero {
    padding-top: 0;
    padding-bottom: 26px;
  }

  .page-hero__media {
    height: clamp(300px, 48svh, 390px);
  }

  .page-hero__inner {
    gap: 14px;
  }

  .hero-eyebrow {
    font-size: 0.76rem;
    margin-bottom: 6px;
  }

  .page-hero__title {
    font-size: clamp(1.42rem, 5.8vw, 1.72rem);
    margin-bottom: 8px;
  }

  .page-hero__subtitle {
    font-size: 0.85rem;
    line-height: 1.7;
  }

  .page-hero__footer {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    margin-top: 16px;
  }

  .hero-highlights {
    width: 100%;
    gap: 8px;
  }

  .hero-stat {
    flex: 1;
    min-width: 0;
    padding: 10px 12px;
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
    justify-content: center;
    white-space: nowrap;
    min-height: 46px;
    padding: 10px 16px;
    font-size: 0.85rem;
  }
}
</style>
