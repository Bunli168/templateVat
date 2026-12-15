<script setup>
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n'

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  titleEn: {
    type: String,
    default: '',
  },
  paragraphs: {
    type: Array,
    required: true,
  },
})

const { t, isEn } = useI18n()

const midpoint = computed(() => Math.ceil(props.paragraphs.length / 2))
const leftColumn = computed(() => props.paragraphs.slice(0, midpoint.value))
const rightColumn = computed(() => props.paragraphs.slice(midpoint.value))
</script>

<template>
  <article class="editorial-article">
    <header class="editorial-article__head">
      <svg class="editorial-star" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 1.5L14.85 9.15L22.5 12L14.85 14.85L12 22.5L9.15 14.85L1.5 12L9.15 9.15Z"
          fill="currentColor"
        />
      </svg>

      <h2 class="editorial-article__title" :class="{ 'is-en': isEn }">
        {{ t(title, titleEn) }}
      </h2>

      <svg class="editorial-star" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 1.5L14.85 9.15L22.5 12L14.85 14.85L12 22.5L9.15 14.85L1.5 12L9.15 9.15Z"
          fill="currentColor"
        />
      </svg>
    </header>

    <div class="editorial-article__columns">
      <div class="editorial-article__col">
        <p v-for="(item, idx) in leftColumn" :key="`left-${idx}`">
          {{ t(item.kh, item.en) }}
        </p>
      </div>

      <div v-if="rightColumn.length" class="editorial-article__col">
        <p v-for="(item, idx) in rightColumn" :key="`right-${idx}`">
          {{ t(item.kh, item.en) }}
        </p>
      </div>
    </div>

    <div v-if="$slots.footer" class="editorial-article__footer">
      <slot name="footer" />
    </div>
  </article>
</template>

<style scoped>
.editorial-article {
  max-width: 1120px;
  margin-inline: auto;
}

.editorial-article__head {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(12px, 2vw, 22px);
  margin-bottom: clamp(28px, 4vw, 44px);
}

.editorial-star {
  width: 16px;
  height: 16px;
  color: #f7b955;
  flex-shrink: 0;
  filter: drop-shadow(0 0 8px rgba(247, 185, 85, 0.45));
}

.editorial-article__title {
  font-family: var(--font-moul);
  font-weight: 400;
  font-size: clamp(1.32rem, 2.55vw, 2rem);
  line-height: 1.65;
  color: #ffd08a;
  text-align: center;
  margin: 0;
}

.editorial-article__title.is-en {
  font-family: var(--font-heading);
  font-weight: 700;
  line-height: 1.35;
}

.editorial-article__columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: clamp(32px, 5vw, 68px);
  row-gap: 20px;
  align-items: start;
}

.editorial-article__col p {
  font-size: clamp(0.95rem, 1.04vw, 1.02rem);
  line-height: 2.02;
  color: var(--text-secondary);
  text-align: justify;
  margin-bottom: 22px;
}

.editorial-article__col p:last-child {
  margin-bottom: 0;
}

.editorial-article__footer {
  margin-top: clamp(28px, 4vw, 40px);
}

@media (max-width: 860px) {
  .editorial-article__head {
    gap: 10px;
    margin-bottom: 24px;
  }

  .editorial-star {
    width: 13px;
    height: 13px;
  }

  .editorial-article__columns {
    grid-template-columns: 1fr;
    row-gap: 18px;
  }

  .editorial-article__col p {
    line-height: 1.92;
    margin-bottom: 18px;
  }
}
</style>
