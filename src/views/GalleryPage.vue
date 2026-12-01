<script setup>
import PageBreadcrumbBanner from '../components/PageBreadcrumbBanner.vue'
import GallerySection from '../components/GallerySection.vue'
import { galleryItems } from '../data/pagodaData'

const totalPhotos = galleryItems.reduce((sum, album) => sum + (album.photos?.length || 1), 0)

const stats = [
  { value: `${galleryItems.length} អាល់ប៊ុម`, label: 'បែងចែកតាមថ្ងៃ & Event', labelEn: 'Dated Event Albums' },
  { value: `${totalPhotos} រូបភាព`, label: 'រូបភាពក្នុងអាល់ប៊ុម', labelEn: 'Curated Photos' },
]
</script>

<template>
  <div class="gallery-page">
    <PageBreadcrumbBanner
      image="/images/buddha-6.jpg"
      image-alt="កម្រងរូបភាពវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា"
      image-position="center 35%"
      crumb="កម្រងរូបភាព"
      crumb-en="Gallery"
      eyebrow="ទិដ្ឋភាពទីអារាម និងសកម្មភាពពុទ្ធសាសនា"
      eyebrow-en="Monastery Photo Archive"
      title="កម្រងរូបភាពវត្តមហាសង្ឃាធិបតី"
      title-en="Wat Mahasanghadhipati Photo Gallery"
      subtitle="ទស្សនាទិដ្ឋភាពដ៏ស្ងប់ស្ងាត់នៃព្រះវិហារ សកម្មភាពប្រតិបត្តិធម៌ ព្រះសង្ឃ ដីវត្តថ្មី ១០.៧១ អេកឺ និងពិធីបុណ្យប្រពៃណី។"
      subtitle-en="Explore temple architecture, Dhamma practice, founding monks, the new 10.71-acre Iowa land, and traditional Buddhist festivals."
      :stats="stats"
      cta-to="/donate"
      cta-label="ឧបត្ថម្ភកសាងវត្តថ្មី"
      cta-label-en="Support New Temple"
    />
    <GallerySection />
  </div>
</template>

<style scoped>
.gallery-page {
  width: 100%;
}
</style>
