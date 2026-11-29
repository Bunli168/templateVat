<script setup>
import PageBreadcrumbBanner from '../components/PageBreadcrumbBanner.vue'
import EnvironmentSection from '../components/EnvironmentSection.vue'

const stats = [
  { value: '360° 3D', label: 'ប្លង់វត្តអន្តរកម្ម', labelEn: 'Interactive 3D Tour' },
  { value: '១០.៧១ អេកឺ', label: 'ផ្ទៃដីបរិស្ថានបៃតង', labelEn: 'Sanctuary Grounds' },
]
</script>

<template>
  <div class="env-page">
    <PageBreadcrumbBanner
      image="/images/pagoda-masterplan.jpg"
      image-alt="ប្លង់មេបរិស្ថាន និងទីធ្លាវត្តមហាសង្ឃាធិបតី"
      image-position="center 46%"
      crumb="បរិស្ថានវត្ត"
      crumb-en="3D Grounds"
      eyebrow="ប្លង់វត្ត 3D អន្តរកម្មពេញលេញ"
      eyebrow-en="Interactive 3D Monastery Masterplan"
      title="បរិស្ថាន និងទីធ្លាវត្តអារាម"
      title-en="Monastery Grounds & 3D Masterplan"
      subtitle="អូស Mouse ដើម្បីបង្វិលមើលប្លង់គម្រោងវត្តមហាសង្ឃាធិបតីជុំវិញ 360° ឬចុចជ្រើសរើសអគារនីមួយៗ ដើម្បីទស្សនាគ្រប់ផ្នែកនៃទីអារាមយ៉ាងច្បាស់ និងពេញលេញ។"
      subtitle-en="Rotate and explore the 360° 3D masterplan of Wat Mahasanghadhipati Iowa, including the Preah Vihear, Dhamma Hall, lotus pond, and meditation gardens."
      :stats="stats"
      cta-to="/donate"
      cta-label="ឧបត្ថម្ភកសាងទីអារាម"
      cta-label-en="Support Building Temple"
    />
    <EnvironmentSection />
  </div>
</template>

<style scoped>
.env-page {
  width: 100%;
}
</style>
