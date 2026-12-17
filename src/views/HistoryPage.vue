<script setup>
import PageBreadcrumbBanner from '../components/PageBreadcrumbBanner.vue'
import HistoryAbbotSection from '../components/HistoryAbbotSection.vue'
import { pagodaInfo } from '../data/pagodaData'

const stats = [
  { value: '១០.៧១ អេកឺ', valueEn: '10.71 Acres', label: 'ផ្ទៃដីវត្តថ្មី', labelEn: 'New Temple Land' },
  { value: '$360,000', label: 'គោលដៅបង់ដីវត្ត', labelEn: 'Land Fund Goal' },
]
</script>

<template>
  <div class="history-page">
    <PageBreadcrumbBanner
      image="/images/abbot.jpg"
      image-alt="ព្រះគ្រូចៅអធិការ ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ដារ៉ាវុធ"
      image-position="center 26%"
      crumb="ប្រវត្តិវត្ត"
      crumb-en="History"
      :eyebrow="pagodaInfo.societyKh"
      :eyebrow-en="pagodaInfo.englishName"
      title="ប្រវត្តិកកើត និងព្រះគ្រូចៅអធិការ"
      title-en="Monastery History & Founding Abbot"
      subtitle="ស្វែងយល់ពីការផ្ដួចផ្ដើមទិញដីកសាងវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា ព្រះគ្រូចៅអធិការដឹកនាំកសាង និងលិខិតអំពាវនាវសុំបិណ្ឌបាតបង់ដីវត្តថ្មី។"
      subtitle-en="Discover the founding story of Wat Mahasanghadhipati Iowa, our founding abbot, development milestones, and official land appeal letter."
      :stats="stats"
      cta-to="/donate"
      cta-label="ចូលរួមឧបត្ថម្ភ ($50/m²)"
      cta-label-en="Support Land Fund ($50/m²)"
    />
    <HistoryAbbotSection />
  </div>
</template>

<style scoped>
.history-page {
  width: 100%;
}
</style>
