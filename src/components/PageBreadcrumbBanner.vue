<script setup>
import { RouterLink } from 'vue-router'
import { Home, ChevronRight, Sparkles, ArrowUpRight } from 'lucide-vue-next'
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
    <div class="page-hero__bg" aria-hidden="true">
      <img
        :src="image"
        :alt="imageAlt || title"
        :style="{ objectPosition: imagePosition }"
        fetchpriority="high"
      />
      <div class="page-hero__scrim"></div>
    </div>

    <div class="container page-hero__inner">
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
            {{ t(crumb, crumbEn) }}
          </li>
        </ol>
      </nav>

      <div class="page-hero__content">
        <div class="page-hero__text">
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
        </div>

        <div v-if="stats.length || ctaLabel" class="page-hero__side">
          <div v-if="stats.length" class="hero-highlights">
            <div v-for="stat in stats" :key="stat.value" class="hero-stat">
              <strong>{{ stat.value }}</strong>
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
    </div>
  </header>
</template>

<style scoped>
.page-hero {
  position: relative;
  min-height: clamp(390px, 48vh, 500px);
  display: flex;
  align-items: flex-end;
  padding-top: calc(var(--nav-height) + 56px);
  padding-bottom: clamp(36px, 4.5vw, 56px);
  overflow: hidden;
  background-color: #2b0b03;
}

.page-hero__bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.page-hero__bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.02);
}

.page-hero__scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      95deg,
      rgba(28, 6, 2, 0.92) 0%,
      rgba(52, 13, 4, 0.72) 52%,
      rgba(28, 6, 2, 0.44) 100%
    ),
    linear-gradient(
      180deg,
      rgba(24, 5, 2, 0.68) 0%,
      rgba(24, 5, 2, 0.14) 38%,
      rgba(61, 15, 3, 0.96) 100%
    );
}

.page-hero__inner {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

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

.page-hero__content {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
}

.page-hero__text {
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

.page-hero__title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.6vw, 3.1rem);
  font-weight: 700;
  line-height: 1.28;
  color: #ffffff;
  text-shadow: 0 8px 26px rgba(15, 3, 1, 0.52);
  margin-bottom: 12px;
}

.page-hero__subtitle {
  font-size: clamp(0.95rem, 1.15vw, 1.04rem);
  color: rgba(255, 245, 236, 0.9);
  line-height: 1.8;
}

.page-hero__side {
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
  min-width: 128px;
}

.hero-stat strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.06rem;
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

@media (max-width: 980px) {
  .page-hero__content {
    flex-direction: column;
    align-items: flex-start;
  }

  .page-hero__side {
    align-items: flex-start;
  }
}

@media (max-width: 640px) {
  .page-hero {
    min-height: 310px;
    padding-top: calc(var(--nav-height) + 26px);
    padding-bottom: 28px;
  }

  .page-hero__inner {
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

  .page-hero__title {
    font-size: clamp(1.42rem, 5.8vw, 1.72rem);
    margin-bottom: 8px;
  }

  .page-hero__subtitle {
    font-size: 0.85rem;
    line-height: 1.7;
  }

  .page-hero__content {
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
}
</style>
