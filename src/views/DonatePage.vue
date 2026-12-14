<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  HeartHandshake,
  Copy,
  Check,
  QrCode,
  Landmark,
  Phone,
  Sparkles,
  Award,
  Calculator,
  Maximize2,
  X,
  ArrowDownRight,
  FileText,
  Minus,
  Plus,
  MapPin,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Images,
} from 'lucide-vue-next'
import { donationData, abbotData } from '../data/pagodaData'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const showcasePhotos = [
  {
    id: 'vision',
    src: '/images/hero-pagoda.jpg',
    label: 'គម្រោងព្រះវិហារវត្តថ្មី',
    labelEn: 'New Pagoda Vision',
    caption: 'ចក្ខុវិស័យកសាងវត្តមហាសង្ឃាធិបតីលើផ្ទៃដី ១០.៧១ អេកឺ នៅ Sioux City, IA',
    fit: 'cover',
  },
  {
    id: 'masterplan',
    src: '/images/pagoda-masterplan.jpg',
    label: 'ប្លង់មេទីអារាមថ្មី',
    labelEn: 'Monastery Masterplan',
    caption: 'ប្លង់រៀបចំទីធ្លា ព្រះវិហារ សាលាធម្មសភា និងសួនសមាធិលើផ្ទៃដី ១០.៧១ អេកឺ',
    fit: 'cover',
  },
  {
    id: 'land',
    src: '/images/appeal-letter.jpg',
    label: 'លិខិត និងដីវត្ត ១០.៧១ អេកឺ',
    labelEn: 'Official Land Appeal',
    caption: 'លិខិតអំពាវនាវផ្លូវការ និងរូបភាពទីតាំងដី-ផ្ទះបន្ទប់គេង ២ បន្ទប់ទឹក ២ ($360,000)',
    fit: 'contain',
  },
  {
    id: 'abbot',
    src: '/images/abbot.jpg',
    label: 'ព្រះគ្រូចៅអធិការដឹកនាំកសាង',
    labelEn: 'Venerable Abbot',
    caption: 'ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ទារ៉ាវុធ — ព្រះគ្រូចៅអធិការវត្ត និងប្រធានហេរញ្ញិក',
    fit: 'cover',
  },
]

const impactTiers = [
  {
    sqm: 2,
    amount: '$100',
    badgeKm: 'ឧបត្ថម្ភ ២ ម៉ែត្រការ៉េ',
    badgeEn: 'Sponsor 2 m²',
    title: 'ដីទីធ្លា និងសួនសមាធិ',
    titleEn: 'Courtyard & Meditation Garden',
    desc: 'ឧបត្ថម្ភដីវត្ត ២ ម៉ែត្រការ៉េ ជួយរៀបចំបរិស្ថានបៃតង និងផ្លូវដើរចង្ក្រមដ៏ស្ងប់ស្ងាត់។',
    image: '/images/hero-pagoda.jpg',
  },
  {
    sqm: 10,
    amount: '$500',
    badgeKm: 'ឧបត្ថម្ភ ១០ ម៉ែត្រការ៉េ',
    badgeEn: 'Sponsor 10 m²',
    title: 'សាលាធម្មសភា និងកុដិព្រះសង្ឃ',
    titleEn: 'Dhamma Hall & Monk Residence',
    desc: 'ឧបត្ថម្ភដីវត្ត ១០ ម៉ែត្រការ៉េ ជួយបង់ដី និងកសាងសាលាសូត្រមន្តព្រឹក-ល្ងាច។',
    image: '/images/dhamma-practice.jpg',
  },
  {
    sqm: 20,
    amount: '$1,000',
    badgeKm: 'ឧបត្ថម្ភ ២០ ម៉ែត្រការ៉េ',
    badgeEn: 'Sponsor 20 m²',
    title: 'មូលនិធិកសាងព្រះវិហារធំ',
    titleEn: 'Grand Preah Vihear Foundation',
    desc: 'ឧបត្ថម្ភដីវត្ត ២០ ម៉ែត្រការ៉េ ទុកជាកេរ្តិ៍មរតកព្រះពុទ្ធសាសនាដ៏គង់វង្សសម្រាប់កូនចៅ។',
    image: '/images/buddhist-festival.jpg',
  },
]

const activePhotoIdx = ref(0)
const zoomPhoto = ref(null)
const selectedSqm = ref(2)
const copiedKey = ref('')
const donorFilter = ref('all')
const donorPhotoIndex = ref({})

const KH_DIGITS = ['០', '១', '២', '៣', '៤', '៥', '៦', '៧', '៨', '៩']
const toKhDigits = (val) => String(val).replace(/[0-9]/g, (d) => KH_DIGITS[Number(d)])

const totalDonorCount = computed(() => donationData.honorRoll.length)
const photoDonorCount = computed(() => donationData.honorRoll.filter((d) => d.photos?.length).length)
const recordedTotalAmount = computed(() => {
  const sum = donationData.honorRoll.reduce((acc, d) => acc + (d.amountValue || 0), 0)
  return `$${sum.toLocaleString('en-US')}`
})

const filteredDonors = computed(() => {
  const list = donationData.honorRoll
  if (donorFilter.value === 'photos') {
    return list.filter((d) => d.photos?.length > 0)
  }
  if (donorFilter.value === 'top') {
    return [...list].sort((a, b) => (b.amountValue || 0) - (a.amountValue || 0))
  }
  return list
})

const getActiveDonorPhotoIdx = (donor) => {
  const idx = donorPhotoIndex.value[donor.id] || 0
  return donor.photos && idx < donor.photos.length ? idx : 0
}

const setDonorPhoto = (donorId, idx) => {
  donorPhotoIndex.value = { ...donorPhotoIndex.value, [donorId]: idx }
}

const activePhoto = computed(() => showcasePhotos[activePhotoIdx.value])
const safeSqm = computed(() => Math.max(1, Math.min(5000, Number(selectedSqm.value) || 1)))
const selectedAmount = computed(() => safeSqm.value * donationData.pricePerSqm)

const progressPercent = computed(() =>
  Math.min(100, Math.round((donationData.raisedAmount / donationData.goalAmount) * 100))
)

const formattedRaised = computed(() => `$${donationData.raisedAmount.toLocaleString('en-US')}`)
const formattedGoal = computed(() => `$${donationData.goalAmount.toLocaleString('en-US')}`)
const remainingAmount = computed(
  () => `$${Math.max(0, donationData.goalAmount - donationData.raisedAmount).toLocaleString('en-US')}`
)

const openZoom = (photo) => {
  zoomPhoto.value = photo
  document.body.style.overflow = 'hidden'
}

const openAppealLetter = () => {
  openZoom(showcasePhotos[2])
}

const openDonorPhoto = (donor, explicitIdx = null) => {
  const photos = donor.photos || []
  if (!photos.length) return
  const photoIdx = explicitIdx !== null ? explicitIdx : getActiveDonorPhotoIdx(donor)
  openZoom({
    src: photos[photoIdx],
    photos,
    photoIdx,
    label: donor.name,
    labelEn: donor.name,
    caption: `${donor.amount} • ${donor.note}${donor.dateLabel ? ` (${donor.dateLabel})` : ''}`,
  })
}

const stepZoomPhoto = (delta) => {
  if (!zoomPhoto.value?.photos?.length) return
  const total = zoomPhoto.value.photos.length
  const nextIdx = (zoomPhoto.value.photoIdx + delta + total) % total
  zoomPhoto.value = {
    ...zoomPhoto.value,
    photoIdx: nextIdx,
    src: zoomPhoto.value.photos[nextIdx],
  }
}

const closeZoom = () => {
  zoomPhoto.value = null
  document.body.style.overflow = ''
}

const scrollToStudio = () => {
  const el = document.getElementById('donate-studio')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const selectTier = (sqm) => {
  selectedSqm.value = sqm
  scrollToStudio()
}

const stepSqm = (delta) => {
  selectedSqm.value = Math.max(1, Math.min(5000, safeSqm.value + delta))
}

const copyText = async (key, text) => {
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    setTimeout(() => {
      if (copiedKey.value === key) copiedKey.value = ''
    }, 2000)
  } catch {
    copiedKey.value = ''
  }
}

const handleKeydown = (e) => {
  if (!zoomPhoto.value) return
  if (e.key === 'Escape') {
    closeZoom()
  } else if (zoomPhoto.value.photos?.length > 1 && e.key === 'ArrowLeft') {
    stepZoomPhoto(-1)
  } else if (zoomPhoto.value.photos?.length > 1 && e.key === 'ArrowRight') {
    stepZoomPhoto(1)
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <div class="donate-page">
    <!-- Full-Bleed Cinematic Donation Hero -->
    <header class="donate-banner">
      <!-- Edge-to-Edge Backdrop Photo -->
      <div class="banner-backdrop" aria-hidden="true">
        <transition name="photo-fade" mode="out-in">
          <img
            :key="activePhoto.id"
            :src="activePhoto.src"
            :alt="activePhoto.label"
            class="banner-backdrop__img"
            :class="{ 'banner-backdrop__img--soft': activePhoto.fit === 'contain' }"
            fetchpriority="high"
          />
        </transition>
        <div class="banner-backdrop__scrim"></div>
        <div class="banner-backdrop__glow"></div>
      </div>

      <div class="donate-wide banner-inner">
        <!-- Left: Editorial Appeal Headline + Scene Selector -->
        <div class="banner-left">
          <span class="banner-eyebrow">
            <HeartHandshake :size="15" />
            <span>{{ t('សុំបិណ្ឌបាតបង់ដីវត្តថ្មី • ១០.៧១ អេកឺ', 'New Pagoda Land Appeal • 10.71 Acres') }}</span>
          </span>

          <h1 class="banner-title">
            {{ t('រួមសទ្ធាឧបត្ថម្ភកសាង វត្តមហាសង្ឃាធិបតី', 'Support Building Wat Mahasanghadhipati') }}
          </h1>

          <p class="banner-lead">
            {{
              t(
                'រាល់បច្ច័យសទ្ធាជ្រះថ្លារបស់ពុទ្ធបរិស័ទ នឹងត្រូវប្រើប្រាស់ផ្ទាល់សម្រាប់បង់ដីវត្តថ្មីទំហំ ១០.៧១ អេកឺ និងបន្តកសាងទីអារាមដ៏គង់វង្សនៅទីក្រុង Sioux City រដ្ឋអាយអូវ៉ា។',
                'Every generous offering directly supports paying for the new 10.71-acre monastery land and constructing Wat Mahasanghadhipati in Sioux City, Iowa.'
              )
            }}
          </p>

          <div class="banner-actions">
            <button type="button" class="btn btn--gold" @click="scrollToStudio">
              <HeartHandshake :size="18" />
              <span>{{ t('ចូលរួមឧបត្ថម្ភ ($50 / m²)', 'Donate Now ($50 / m²)') }}</span>
              <ArrowDownRight :size="16" />
            </button>

            <button type="button" class="btn btn--outline-light" @click="openAppealLetter">
              <FileText :size="17" />
              <span>{{ t('អានលិខិតអំពាវនាវផ្លូវការ', 'Official Appeal Letter') }}</span>
            </button>
          </div>

          <!-- Interactive Full-Bleed Scene Switcher -->
          <div class="scene-strip">
            <div class="scene-strip__head">
              <div class="scene-strip__caption">
                <strong>{{ t(activePhoto.label, activePhoto.labelEn) }}</strong>
                <span>{{ activePhoto.caption }}</span>
              </div>
              <button
                type="button"
                class="scene-zoom-btn"
                :aria-label="`ពង្រីករូបភាព៖ ${activePhoto.label}`"
                @click="openZoom(activePhoto)"
              >
                <Maximize2 :size="15" />
                <span>{{ t('មើលរូបធំ', 'Zoom') }}</span>
              </button>
            </div>

            <div class="scene-thumbs" role="tablist" aria-label="ជ្រើសរើសរូបភាពគម្រោងវត្ត">
              <button
                v-for="(p, idx) in showcasePhotos"
                :key="p.id"
                type="button"
                role="tab"
                :aria-selected="activePhotoIdx === idx"
                class="scene-thumb"
                :class="{ 'scene-thumb--active': activePhotoIdx === idx }"
                @click="activePhotoIdx = idx"
              >
                <img :src="p.src" :alt="p.label" />
                <span>{{ t(p.label, p.labelEn) }}</span>
              </button>
            </div>
          </div>
        </div>

        <!-- Right: Compact Frosted Glass Fundraising + Quick-Donate Card -->
        <aside class="fund-card" aria-label="វឌ្ឍនភាពមូលនិធិបង់ដីវត្តថ្មី">
          <div class="fund-card__top">
            <span class="fund-live-pill">
              <span class="live-dot" aria-hidden="true"></span>
              <span>{{ t('មូលនិធិបង់ដីវត្តថ្មី (10.71 acres)', 'New Land Fund Campaign') }}</span>
            </span>
            <span class="fund-pct-badge">{{ progressPercent }}%</span>
          </div>

          <div class="fund-amounts">
            <strong class="fund-raised">{{ formattedRaised }}</strong>
            <span class="fund-goal">{{ t(`ក្នុងគោលដៅ ${formattedGoal}`, `of ${formattedGoal} goal`) }}</span>
          </div>

          <div class="fund-meter">
            <div
              class="progress-bar"
              role="progressbar"
              :aria-valuenow="progressPercent"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <span class="progress-bar__fill" :style="{ width: `${progressPercent}%` }"></span>
            </div>
            <div class="fund-meter__scale">
              <span>$0</span>
              <span>$180,000</span>
              <span>{{ formattedGoal }}</span>
            </div>
          </div>

          <div class="fund-metrics">
            <div class="f-metric">
              <span class="f-metric__label">{{ t('នៅខ្វះខាត', 'Remaining') }}</span>
              <strong>{{ remainingAmount }}</strong>
            </div>
            <div class="f-metric">
              <span class="f-metric__label">{{ t('តម្លៃដី ១ ម៉ែត្រការ៉េ', 'Per m²') }}</span>
              <strong>$50</strong>
            </div>
            <div class="f-metric">
              <span class="f-metric__label">{{ t('ផ្ទៃដីសរុប', 'Total Land') }}</span>
              <strong>10.71 ac</strong>
            </div>
          </div>

          <!-- Quick Merit Selector Inside Hero Card -->
          <div class="fund-quick">
            <span class="fund-quick__label">
              <Sparkles :size="13" />
              <span>{{ t('ជ្រើសរើសបច្ច័យរហ័ស៖', 'Quick offering select:') }}</span>
            </span>
            <div class="fund-quick__pills">
              <button
                v-for="p in donationData.presets"
                :key="p.sqm"
                type="button"
                class="quick-pill"
                :class="{ 'quick-pill--active': safeSqm === p.sqm }"
                @click="selectedSqm = p.sqm"
              >
                ${{ p.amount }}
              </button>
            </div>
            <button type="button" class="fund-quick__cta" @click="scrollToStudio">
              <span>
                {{
                  t(
                    `បន្តឧបត្ថម្ភ $${selectedAmount.toLocaleString('en-US')} (${safeSqm} m²)`,
                    `Continue with $${selectedAmount.toLocaleString('en-US')} (${safeSqm} m²)`
                  )
                }}
              </span>
              <ArrowDownRight :size="16" />
            </button>
          </div>

          <div class="fund-abbot">
            <img :src="abbotData.current.image" :alt="abbotData.current.title" />
            <div class="fund-abbot__info">
              <span>{{ t('ដឹកនាំកសាង និងប្រធានហេរញ្ញិក', 'Founding Abbot & Treasurer') }}</span>
              <strong>{{ abbotData.current.title }}</strong>
              <small>{{ donationData.zellePhone }} • Sioux City, IA</small>
            </div>
          </div>
        </aside>
      </div>
    </header>

    <!-- Visual Merit Impact Tiers -->
    <section class="section donate-section">
      <div class="donate-wide">
        <div class="editorial-head">
          <div>
            <span class="section-eyebrow">
              <Sparkles :size="14" />
              <span>{{ t('សមិទ្ធផលនៃបច្ច័យសទ្ធា', 'Merit Impact Tiers') }}</span>
            </span>
            <h2 class="editorial-title">
              {{ t('ជ្រើសរើសកញ្ចប់បច្ច័យសទ្ធាតាមសមិទ្ធផល', 'Choose a Merit Contribution Tier') }}
            </h2>
          </div>
          <p class="editorial-note">
            {{
              t(
                'ចុចលើកញ្ចប់ណាមួយដើម្បីជ្រើសរើសចំនួនម៉ែត្រការ៉េ និងមើលព័ត៌មានវេរបច្ច័យភ្លាមៗ។',
                'Select any tier below to prefill the land sponsorship calculator and view payment details.'
              )
            }}
          </p>
        </div>

        <div class="impact-grid">
          <article
            v-for="tier in impactTiers"
            :key="tier.sqm"
            class="impact-card"
            :class="{ 'impact-card--active': safeSqm === tier.sqm }"
            tabindex="0"
            role="button"
            @click="selectTier(tier.sqm)"
            @keydown.enter.prevent="selectTier(tier.sqm)"
          >
            <img :src="tier.image" :alt="tier.title" class="impact-card__bg" loading="lazy" />
            <div class="impact-card__scrim" aria-hidden="true"></div>

            <div class="impact-card__top">
              <span class="impact-sqm">{{ t(tier.badgeKm, tier.badgeEn) }}</span>
              <span class="impact-price">{{ tier.amount }}</span>
            </div>

            <div class="impact-card__content">
              <h3>{{ t(tier.title, tier.titleEn) }}</h3>
              <p>{{ tier.desc }}</p>
              <span class="impact-action">
                <span>{{ t('ជ្រើសរើសកញ្ចប់នេះ', 'Select this tier') }}</span>
                <ArrowDownRight :size="15" />
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Unified Donation Studio: Calculator + Payment Methods -->
    <section id="donate-studio" class="section section--alt donate-section">
      <div class="donate-wide">
        <div class="editorial-head">
          <div>
            <span class="section-eyebrow">
              <Landmark :size="14" />
              <span>{{ t('ចូលរួមបច្ច័យសទ្ធាផ្ទាល់', 'Direct Offering Studio') }}</span>
            </span>
            <h2 class="editorial-title">
              {{ t('គណនាសទ្ធាបង់ដី និងវិធីសាស្ត្រវេរបច្ច័យ', 'Calculate Land Offering & Ways to Donate') }}
            </h2>
          </div>
          <span class="nonprofit-pill">
            <ShieldCheck :size="16" />
            <span>{{ t('អង្គការសាសនាមិនស្វែងរកប្រាក់ចំណេញរដ្ឋអាយអូវ៉ា', 'Iowa Nonprofit Religious Corporation') }}</span>
          </span>
        </div>

        <div class="studio-grid">
          <!-- Left: Interactive Land Offering Calculator -->
          <div class="studio-card calc-card">
            <div class="card-head">
              <span class="card-icon"><Calculator :size="20" /></span>
              <div>
                <h3>{{ t('គណនាសទ្ធាបង់ដីវត្ត ($50 / ម៉ែត្រការ៉េ)', 'Land Offering Calculator ($50 / m²)') }}</h3>
                <p>{{ t('ជ្រើសរើសចំនួនម៉ែត្រការ៉េតាមកម្លាំងសទ្ធាជ្រះថ្លា', 'Choose your preferred land area to sponsor') }}</p>
              </div>
            </div>

            <div class="preset-grid">
              <button
                v-for="p in donationData.presets"
                :key="p.sqm"
                type="button"
                class="preset-btn"
                :class="{ 'preset-btn--active': safeSqm === p.sqm }"
                @click="selectedSqm = p.sqm"
              >
                <strong>${{ p.amount }}</strong>
                <span>{{ t(p.label, p.labelEn) }}</span>
              </button>
            </div>

            <div class="custom-sqm">
              <label for="sqm-input">{{ t('ឬកំណត់ចំនួនម៉ែត្រការ៉េផ្ទាល់ខ្លួន (m²)៖', 'Or set custom square meters (m²):') }}</label>
              <div class="stepper-row">
                <button
                  type="button"
                  class="stepper-btn"
                  aria-label="បន្ថយ ១ ម៉ែត្រការ៉េ"
                  @click="stepSqm(-1)"
                >
                  <Minus :size="16" />
                </button>
                <input
                  id="sqm-input"
                  v-model.number="selectedSqm"
                  type="number"
                  min="1"
                  max="5000"
                />
                <button
                  type="button"
                  class="stepper-btn"
                  aria-label="បន្ថែម ១ ម៉ែត្រការ៉េ"
                  @click="stepSqm(1)"
                >
                  <Plus :size="16" />
                </button>
              </div>
              <input
                v-model.number="selectedSqm"
                type="range"
                min="1"
                max="100"
                class="sqm-slider"
                aria-label="ជ្រើសរើសចំនួនម៉ែត្រការ៉េ"
              />
            </div>

            <div class="calc-summary">
              <div class="calc-summary__left">
                <span>{{ t('បច្ច័យសទ្ធាសរុប', 'Selected Merit Offering') }}</span>
                <strong>${{ selectedAmount.toLocaleString('en-US') }}</strong>
              </div>
              <div class="calc-summary__right">
                <span class="sqm-pill">{{ safeSqm }} m²</span>
                <small>
                  {{
                    t(
                      'សូមអនុមោទនាបុណ្យកុសល!',
                      'Sadhu! Sadhu! Sadhu!'
                    )
                  }}
                </small>
              </div>
            </div>
          </div>

          <!-- Right: Payment Methods & Direct Copy Details -->
          <div class="studio-card pay-card">
            <div class="card-head">
              <span class="card-icon"><Landmark :size="20" /></span>
              <div>
                <h3>{{ t('វិធីសាស្ត្រវេរ ឬផ្ញើបច្ច័យឧបត្ថម្ភ', 'Direct Payment Channels') }}</h3>
                <p>{{ t('ចម្លងព័ត៌មានខាងក្រោមដើម្បីវេរតាម Zelle ឬផ្ញើ Check', 'Copy the details below to donate via Zelle or Check') }}</p>
              </div>
            </div>

            <div class="pay-split">
              <!-- Stylized QR / Zelle Highlight Panel -->
              <div class="qr-panel">
                <div class="qr-frame">
                  <QrCode :size="64" class="qr-icon" />
                </div>
                <strong>Zelle / Bank QR</strong>
                <span>{{ t('ស្កេន ឬប្រើលេខទូរស័ព្ទ Zelle ខាងស្ដាំ', 'Scan or use the Zelle number on the right') }}</span>
              </div>

              <!-- Copyable Payment Rows -->
              <div class="pay-details">
                <div class="copy-item copy-item--highlight">
                  <div>
                    <span class="copy-label">{{ t('Zelle / ទូរស័ព្ទទាក់ទងផ្ទាល់', 'Zelle / Direct Phone') }}</span>
                    <strong>{{ donationData.zellePhone }}</strong>
                  </div>
                  <button
                    type="button"
                    class="copy-btn"
                    :class="{ 'copy-btn--copied': copiedKey === 'phone' }"
                    @click="copyText('phone', donationData.zellePhone)"
                  >
                    <Check v-if="copiedKey === 'phone'" :size="14" />
                    <Copy v-else :size="14" />
                    <span>{{ copiedKey === 'phone' ? t('បានចម្លង', 'Copied') : t('ចម្លង', 'Copy') }}</span>
                  </button>
                </div>

                <div class="copy-item">
                  <div>
                    <span class="copy-label">{{ t('ឈ្មោះសរសេរលើ Check (Payable To)', 'Check Payable To') }}</span>
                    <strong>{{ donationData.payableTo }}</strong>
                  </div>
                  <button
                    type="button"
                    class="copy-btn"
                    :class="{ 'copy-btn--copied': copiedKey === 'org' }"
                    @click="copyText('org', donationData.payableTo)"
                  >
                    <Check v-if="copiedKey === 'org'" :size="14" />
                    <Copy v-else :size="14" />
                    <span>{{ copiedKey === 'org' ? t('បានចម្លង', 'Copied') : t('ចម្លង', 'Copy') }}</span>
                  </button>
                </div>

                <div class="copy-item">
                  <div>
                    <span class="copy-label">{{ t('អាសយដ្ឋានផ្ញើ Check / ទីតាំងវត្ត', 'Mailing Address') }}</span>
                    <strong>{{ donationData.mailingAddress }}</strong>
                  </div>
                  <button
                    type="button"
                    class="copy-btn"
                    :class="{ 'copy-btn--copied': copiedKey === 'addr' }"
                    @click="copyText('addr', donationData.mailingAddress)"
                  >
                    <Check v-if="copiedKey === 'addr'" :size="14" />
                    <Copy v-else :size="14" />
                    <span>{{ copiedKey === 'addr' ? t('បានចម្លង', 'Copied') : t('ចម្លង', 'Copy') }}</span>
                  </button>
                </div>
              </div>
            </div>

            <div class="pay-footer">
              <div class="pay-treasurer">
                <Phone :size="16" class="pay-treasurer__icon" />
                <div>
                  <small>{{ t('ប្រធានហេរញ្ញិក និងទំនាក់ទំនងផ្ទាល់', 'Treasurer & Direct Contact') }}</small>
                  <strong>{{ donationData.treasurer }}</strong>
                </div>
              </div>

              <div class="pay-footer__links">
                <a href="tel:5072512360" class="mini-action">
                  <Phone :size="14" />
                  <span>{{ t('ហៅទូរស័ព្ទ', 'Call') }}</span>
                </a>
                <button type="button" class="mini-action" @click="openAppealLetter">
                  <FileText :size="14" />
                  <span>{{ t('លិខិតផ្លូវការ', 'Letter') }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Founding Donors Honor Roll -->
    <section class="section donate-section donate-section--last">
      <div class="donate-wide">
        <div class="editorial-head">
          <div>
            <span class="section-eyebrow">
              <Award :size="14" />
              <span>{{ t('សូមអនុមោទនាបុណ្យកុសល', 'With Deep Gratitude') }}</span>
            </span>
            <h2 class="editorial-title">
              {{ t('សប្បុរសជនអ្នកចូលរួមកសាង និងជាវដីវត្តថ្មី', 'Founding Donors & Contributors') }}
            </h2>
          </div>
          <p class="editorial-note">
            {{
              t(
                'សូមឧទ្ទិសបុណ្យកុសលជូនពុទ្ធបរិស័ទ និងសប្បុរសជនទាំងអស់ទទួលបានពុទ្ធពរទាំង ៤ ប្រការ គឺ អាយុ វណ្ណៈ សុខៈ ពលៈ។',
                'May all generous benefactors be blessed with longevity, beauty, happiness, and strength.'
              )
            }}
          </p>
        </div>

        <div class="honor-toolbar">
          <div class="honor-filters" role="group" aria-label="ច្រោះបញ្ជីសប្បុរសជន">
            <button
              type="button"
              class="honor-filter-pill"
              :class="{ 'honor-filter-pill--active': donorFilter === 'all' }"
              @click="donorFilter = 'all'"
            >
              <span>{{ t(`ទាំងអស់ (${toKhDigits(totalDonorCount)} គ្រួសារ)`, `All (${totalDonorCount} Families)`) }}</span>
            </button>
            <button
              type="button"
              class="honor-filter-pill"
              :class="{ 'honor-filter-pill--active': donorFilter === 'photos' }"
              @click="donorFilter = 'photos'"
            >
              <Images :size="14" />
              <span>{{ t(`មានរូបភាពគ្រួសារ (${toKhDigits(photoDonorCount)})`, `With Family Photos (${photoDonorCount})`) }}</span>
            </button>
            <button
              type="button"
              class="honor-filter-pill"
              :class="{ 'honor-filter-pill--active': donorFilter === 'top' }"
              @click="donorFilter = 'top'"
            >
              <Award :size="14" />
              <span>{{ t('ថវិកាខ្ពស់បំផុត', 'Top Contributors') }}</span>
            </button>
          </div>

          <div class="honor-tally">
            <span>{{ t('សរុបក្នុងបញ្ជីនេះ៖', 'Listed Total:') }}</span>
            <strong>{{ recordedTotalAmount }}</strong>
          </div>
        </div>

        <div class="honor-grid">
          <article
            v-for="(donor, index) in filteredDonors"
            :key="donor.id || donor.name"
            class="honor-item"
            :class="{ 'honor-item--no-photo': !donor.photos?.length }"
          >
            <!-- Real Family Photo Header (only when family photo exists) -->
            <template v-if="donor.photos?.length">
              <button
                type="button"
                class="honor-media"
                :aria-label="`ពង្រីករូបភាព៖ ${donor.name}`"
                @click="openDonorPhoto(donor)"
              >
                <img
                  :src="donor.photos[getActiveDonorPhotoIdx(donor)]"
                  :alt="donor.name"
                  loading="lazy"
                  decoding="async"
                />
                <span class="honor-rank">#{{ index + 1 }}</span>
                <span v-if="donor.photos.length > 1" class="honor-photo-count">
                  {{ toKhDigits(donor.photos.length) }} {{ t('រូប', 'photos') }}
                </span>
                <span class="honor-zoom-hint" aria-hidden="true">
                  <Maximize2 :size="14" />
                </span>
                <span class="honor-amount-badge">{{ donor.amount }}</span>
              </button>

              <div v-if="donor.photos.length > 1" class="honor-media-dots">
                <button
                  v-for="(_, pIdx) in donor.photos"
                  :key="pIdx"
                  type="button"
                  class="honor-dot-btn"
                  :class="{ 'honor-dot-btn--active': getActiveDonorPhotoIdx(donor) === pIdx }"
                  @click="setDonorPhoto(donor.id, pIdx)"
                >
                  {{ t(`រូប ${toKhDigits(pIdx + 1)}`, `Photo ${pIdx + 1}`) }}
                </button>
              </div>
            </template>

            <!-- Clean Merit Header (when no family photo exists — NO white paper card) -->
            <div v-else class="honor-crest-head">
              <div class="honor-crest-left">
                <img src="/images/wat-logo.png" alt="" class="honor-crest-logo" width="32" height="32" />
                <span class="honor-rank honor-rank--inline">#{{ index + 1 }}</span>
              </div>
              <span v-if="donor.dateLabel" class="honor-date">{{ donor.dateLabel }}</span>
            </div>

            <div class="honor-body">
              <div class="honor-item__top">
                <span class="honor-note">{{ donor.note }}</span>
                <span v-if="donor.photos?.length && donor.dateLabel" class="honor-date">{{ donor.dateLabel }}</span>
              </div>
              <strong class="honor-amount">{{ donor.amount }}</strong>
              <p class="honor-name">{{ donor.name }}</p>

              <div v-if="donor.photos?.length" class="honor-actions">
                <button type="button" class="honor-action-btn" @click="openDonorPhoto(donor)">
                  <Maximize2 :size="13" />
                  <span>
                    {{
                      donor.photos.length > 1
                        ? t(`មើលរូបភាព (${toKhDigits(donor.photos.length)})`, `View Photos (${donor.photos.length})`)
                        : t('មើលរូបភាព', 'View Photo')
                    }}
                  </span>
                </button>
              </div>
            </div>
          </article>
        </div>

        <div class="location-footnote">
          <MapPin :size="15" />
          <span>{{ donationData.payableTo }} • {{ donationData.mailingAddress }}</span>
        </div>
      </div>
    </section>

    <!-- Photo Zoom Modal -->
    <Teleport to="body">
      <div v-if="zoomPhoto" class="zoom-backdrop" role="dialog" aria-modal="true" @click.self="closeZoom">
        <div class="zoom-panel">
          <button type="button" class="zoom-close" aria-label="បិទរូបភាព" @click="closeZoom">
            <X :size="20" />
          </button>
          <img :src="zoomPhoto.src" :alt="zoomPhoto.label" class="zoom-img" />
          <div class="zoom-info">
            <div class="zoom-info__row">
              <div>
                <strong>{{ t(zoomPhoto.label, zoomPhoto.labelEn) }}</strong>
                <p>{{ zoomPhoto.caption }}</p>
              </div>
              <div v-if="zoomPhoto.photos?.length > 1" class="zoom-nav">
                <button type="button" class="zoom-nav-btn" aria-label="រូបមុន" @click="stepZoomPhoto(-1)">
                  <ChevronLeft :size="18" />
                </button>
                <span class="zoom-nav-count">
                  {{ zoomPhoto.photoIdx + 1 }} / {{ zoomPhoto.photos.length }}
                </span>
                <button type="button" class="zoom-nav-btn" aria-label="រូបបន្ទាប់" @click="stepZoomPhoto(1)">
                  <ChevronRight :size="18" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.donate-page {
  width: 100%;
}

/* Expansive Container — Fills Widescreen Displays Comfortably */
.donate-wide {
  width: 100%;
  max-width: 1380px;
  margin-inline: auto;
  padding-inline: clamp(20px, 4vw, 56px);
}

/* =========================================================
   1. FULL-BLEED CINEMATIC DONATION HERO
   ========================================================= */
.donate-banner {
  position: relative;
  min-height: min(94svh, 880px);
  display: flex;
  align-items: flex-end;
  padding-top: calc(var(--nav-height) + 74px);
  padding-bottom: clamp(44px, 5.5vw, 76px);
  overflow: hidden;
  background-color: #2b0b03;
}

.banner-backdrop {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
}

.banner-backdrop__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 38%;
  transform: scale(1.03);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}

.banner-backdrop__img--soft {
  filter: blur(2px) brightness(0.65);
  transform: scale(1.08);
}

.banner-backdrop__scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      95deg,
      rgba(34, 8, 2, 0.93) 0%,
      rgba(56, 14, 4, 0.72) 48%,
      rgba(34, 8, 2, 0.56) 100%
    ),
    linear-gradient(
      180deg,
      rgba(28, 6, 2, 0.72) 0%,
      rgba(28, 6, 2, 0.12) 34%,
      rgba(44, 11, 3, 0.96) 100%
    );
}

.banner-backdrop__glow {
  position: absolute;
  width: 620px;
  height: 620px;
  right: -120px;
  top: -120px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(247, 138, 30, 0.28) 0%, transparent 68%);
  filter: blur(70px);
  pointer-events: none;
}

.banner-inner {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(360px, 460px);
  align-items: end;
  gap: clamp(28px, 4vw, 56px);
}

/* Left Column */
.banner-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.banner-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.11);
  border: 1px solid rgba(255, 214, 153, 0.38);
  color: var(--gold-300);
  font-size: 0.84rem;
  font-weight: 600;
  backdrop-filter: blur(12px);
  margin-bottom: 18px;
}

.banner-title {
  font-family: var(--font-display);
  font-size: clamp(2.15rem, 3.8vw, 3.35rem);
  font-weight: 700;
  line-height: 1.28;
  color: #ffffff;
  text-shadow: 0 10px 30px rgba(15, 3, 1, 0.55);
  max-width: 720px;
  margin-bottom: 16px;
}

.banner-lead {
  font-size: clamp(0.98rem, 1.2vw, 1.08rem);
  color: rgba(255, 244, 234, 0.9);
  line-height: 1.85;
  max-width: 650px;
  margin-bottom: 26px;
}

.banner-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 34px;
}

/* Interactive Scene Switcher Bar */
.scene-strip {
  width: 100%;
  max-width: 680px;
  padding: 14px 16px;
  border-radius: 22px;
  background: rgba(34, 8, 2, 0.62);
  border: 1px solid rgba(255, 214, 153, 0.24);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow: 0 16px 40px rgba(10, 2, 0, 0.36);
}

.scene-strip__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 12px;
}

.scene-strip__caption strong {
  display: block;
  font-size: 0.92rem;
  color: var(--gold-300);
  line-height: 1.35;
}

.scene-strip__caption span {
  display: block;
  font-size: 0.78rem;
  color: rgba(255, 240, 224, 0.8);
  line-height: 1.45;
}

.scene-zoom-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 13px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 214, 153, 0.32);
  background: rgba(255, 255, 255, 0.09);
  color: #ffffff;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.scene-zoom-btn:hover {
  background: #ffffff;
  border-color: #ffffff;
  color: #170602;
}

.scene-thumbs {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.scene-thumb {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  border: 2px solid rgba(255, 214, 153, 0.16);
  background: #1d0702;
  padding: 0;
  cursor: pointer;
  aspect-ratio: 16 / 10;
  opacity: 0.68;
  transition: opacity 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.scene-thumb:hover,
.scene-thumb--active {
  opacity: 1;
  border-color: var(--gold-300);
  transform: translateY(-2px);
}

.scene-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.scene-thumb span {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  padding: 3px 6px;
  font-size: 0.66rem;
  font-weight: 600;
  color: #ffffff;
  background: linear-gradient(180deg, transparent, rgba(18, 4, 1, 0.88));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Right Column: Frosted-Glass Live Fundraising Card (Balanced, Zero Dead Space) */
.fund-card {
  border-radius: 28px;
  padding: 26px 26px 22px;
  background:
    radial-gradient(circle at 92% 6%, rgba(247, 138, 30, 0.22) 0%, transparent 52%),
    rgba(36, 9, 3, 0.78);
  border: 1px solid rgba(255, 214, 153, 0.3);
  backdrop-filter: blur(24px) saturate(140%);
  -webkit-backdrop-filter: blur(24px) saturate(140%);
  box-shadow:
    0 24px 56px rgba(10, 2, 0, 0.52),
    inset 0 1px 0 rgba(255, 232, 200, 0.16);
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.fund-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.fund-live-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  color: #ffe0a8;
}

.live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ffb74d;
  box-shadow: 0 0 0 4px rgba(255, 183, 77, 0.24);
}

.fund-pct-badge {
  padding: 4px 11px;
  border-radius: 9999px;
  background: rgba(247, 138, 30, 0.24);
  border: 1px solid rgba(255, 208, 138, 0.4);
  color: #ffd89a;
  font-size: 0.78rem;
  font-weight: 700;
}

.fund-amounts {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 10px;
}

.fund-raised {
  font-family: var(--font-heading);
  font-size: clamp(2.1rem, 3vw, 2.7rem);
  font-weight: 700;
  line-height: 1.05;
  color: #ffffff;
  letter-spacing: -0.02em;
}

.fund-goal {
  font-size: 0.94rem;
  color: rgba(255, 236, 218, 0.78);
}

.fund-meter {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.progress-bar {
  height: 12px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
  border: 1px solid rgba(255, 214, 153, 0.22);
}

.progress-bar__fill {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, #ffdf9e 0%, #f79226 60%, #e8630a 100%);
  box-shadow: 0 0 18px rgba(247, 146, 38, 0.65);
}

.fund-meter__scale {
  display: flex;
  justify-content: space-between;
  font-size: 0.72rem;
  color: rgba(255, 232, 208, 0.62);
}

.fund-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding-block: 14px;
  border-block: 1px solid rgba(255, 214, 153, 0.16);
}

.f-metric {
  text-align: center;
  padding-inline: 6px;
}

.f-metric + .f-metric {
  border-left: 1px solid rgba(255, 214, 153, 0.16);
}

.f-metric__label {
  display: block;
  font-size: 0.72rem;
  color: rgba(255, 224, 168, 0.85);
  margin-bottom: 2px;
}

.f-metric strong {
  display: block;
  font-size: 1.02rem;
  color: #ffffff;
}

/* Quick Select Inside Hero Card */
.fund-quick {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.fund-quick__label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--gold-300);
}

.fund-quick__pills {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
}

.quick-pill {
  padding: 8px 4px;
  border-radius: 11px;
  border: 1px solid rgba(255, 214, 153, 0.24);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.18s ease;
}

.quick-pill:hover,
.quick-pill--active {
  background: #ffffff;
  border-color: #ffffff;
  color: #170602;
  transform: translateY(-1px);
}

.fund-quick__cta {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 14px;
  border: none;
  background: linear-gradient(135deg, var(--robe-600) 0%, var(--robe-400) 100%);
  color: #ffffff;
  font-size: 0.92rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(232, 99, 10, 0.36);
  transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
}

.fund-quick__cta:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
  box-shadow: 0 14px 28px rgba(232, 99, 10, 0.48);
}

.fund-abbot {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.055);
  border: 1px solid rgba(255, 214, 153, 0.18);
}

.fund-abbot img {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center 32%;
  border: 2px solid var(--gold-300);
  flex-shrink: 0;
}

.fund-abbot__info span {
  display: block;
  font-size: 0.7rem;
  color: #ffe0a8;
}

.fund-abbot__info strong {
  display: block;
  font-size: 0.9rem;
  color: #ffffff;
}

.fund-abbot__info small {
  display: block;
  font-size: 0.76rem;
  color: rgba(255, 240, 224, 0.78);
}

/* =========================================================
   2. EDITORIAL SECTION HEADERS & IMPACT TIER CARDS
   ========================================================= */
.donate-section {
  padding-block: clamp(68px, 7vw, 96px);
}

.donate-section--last {
  padding-bottom: clamp(76px, 8vw, 112px);
}

.editorial-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 34px;
}

.editorial-title {
  font-family: var(--font-heading);
  font-size: clamp(1.6rem, 2.6vw, 2.25rem);
  font-weight: 700;
  color: #ffffff;
  line-height: 1.38;
}

.editorial-note {
  max-width: 460px;
  font-size: 0.93rem;
  color: var(--text-secondary);
  line-height: 1.75;
}

.nonprofit-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 16px;
  border-radius: 9999px;
  background: rgba(255, 245, 235, 0.06);
  border: 1px solid rgba(255, 214, 153, 0.25);
  color: var(--gold-300);
  font-size: 0.84rem;
  font-weight: 600;
}

.impact-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.impact-card {
  position: relative;
  border-radius: 26px;
  overflow: hidden;
  min-height: 320px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  border: 1.5px solid rgba(255, 214, 153, 0.22);
  box-shadow: var(--shadow-md);
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.24s ease, box-shadow 0.3s ease;
}

.impact-card:hover,
.impact-card--active {
  transform: translateY(-6px);
  border-color: var(--gold-300);
  box-shadow: 0 24px 52px rgba(12, 3, 1, 0.5);
}

.impact-card__bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 40%;
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.impact-card:hover .impact-card__bg {
  transform: scale(1.07);
}

.impact-card__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(24, 6, 2, 0.5) 0%,
    rgba(24, 6, 2, 0.18) 38%,
    rgba(24, 6, 2, 0.94) 100%
  );
}

.impact-card__top {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 20px 22px 0;
}

.impact-sqm {
  padding: 5px 13px;
  border-radius: 9999px;
  background: rgba(28, 7, 2, 0.72);
  border: 1px solid rgba(255, 214, 153, 0.36);
  color: var(--gold-300);
  font-size: 0.78rem;
  font-weight: 600;
  backdrop-filter: blur(8px);
}

.impact-price {
  padding: 6px 15px;
  border-radius: 9999px;
  background: #ffffff;
  color: #170602;
  font-size: 0.92rem;
  font-weight: 700;
  box-shadow: 0 6px 18px rgba(10, 2, 0, 0.3);
}

.impact-card__content {
  position: relative;
  z-index: 1;
  padding: 22px 24px 24px;
  color: #ffffff;
}

.impact-card__content h3 {
  font-family: var(--font-heading);
  font-size: 1.22rem;
  font-weight: 700;
  margin-bottom: 6px;
}

.impact-card__content p {
  font-size: 0.88rem;
  color: rgba(255, 244, 235, 0.88);
  line-height: 1.7;
  margin-bottom: 14px;
}

.impact-action {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--gold-300);
  transition: gap 0.2s ease;
}

.impact-card:hover .impact-action {
  gap: 10px;
}

/* =========================================================
   3. UNIFIED DONATION STUDIO (CALCULATOR + PAYMENT)
   ========================================================= */
.studio-grid {
  display: grid;
  grid-template-columns: 0.96fr 1.14fr;
  gap: 26px;
  align-items: stretch;
}

.studio-card {
  background:
    radial-gradient(circle at 95% 0%, rgba(247, 138, 30, 0.12) 0%, transparent 45%),
    rgba(255, 245, 235, 0.055);
  border: 1px solid rgba(255, 214, 153, 0.24);
  border-radius: 28px;
  padding: 30px;
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 22px;
}

.card-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.card-icon {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--robe-700), var(--robe-500));
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 8px 20px rgba(155, 43, 7, 0.38);
}

.card-head h3 {
  font-family: var(--font-heading);
  font-size: 1.2rem;
  color: #ffffff;
  line-height: 1.35;
}

.card-head p {
  font-size: 0.86rem;
  color: var(--text-muted);
}

.preset-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 10px;
}

.preset-btn {
  padding: 13px 8px;
  border-radius: 15px;
  border: 1px solid rgba(255, 214, 153, 0.22);
  background: rgba(255, 255, 255, 0.045);
  color: #ffffff;
  cursor: pointer;
  text-align: center;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
}

.preset-btn strong {
  display: block;
  font-size: 1.05rem;
}

.preset-btn span {
  display: block;
  font-size: 0.72rem;
  opacity: 0.82;
  margin-top: 2px;
}

.preset-btn:hover,
.preset-btn--active {
  background: #ffffff;
  border-color: #ffffff;
  color: #170602;
  transform: translateY(-2px);
}

.custom-sqm {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.custom-sqm label {
  font-size: 0.88rem;
  color: var(--text-secondary);
}

.stepper-row {
  display: grid;
  grid-template-columns: 46px 1fr 46px;
  gap: 10px;
  align-items: center;
}

.stepper-btn {
  height: 46px;
  border-radius: 13px;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.stepper-btn:hover {
  background: var(--robe-500);
  border-color: var(--robe-400);
}

.stepper-row input {
  height: 46px;
  padding-inline: 16px;
  border-radius: 13px;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: rgba(20, 5, 2, 0.56);
  color: #ffffff;
  font-size: 1.08rem;
  font-weight: 700;
  text-align: center;
}

.sqm-slider {
  width: 100%;
  accent-color: var(--robe-400);
  cursor: pointer;
}

.calc-summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px;
  border-radius: 20px;
  background: linear-gradient(135deg, rgba(155, 43, 7, 0.55) 0%, rgba(232, 99, 10, 0.34) 100%);
  border: 1px solid rgba(255, 214, 153, 0.38);
}

.calc-summary__left span {
  display: block;
  font-size: 0.8rem;
  color: var(--gold-300);
}

.calc-summary__left strong {
  display: block;
  font-size: clamp(1.85rem, 2.6vw, 2.35rem);
  color: #ffffff;
  line-height: 1.15;
}

.calc-summary__right {
  text-align: right;
}

.sqm-pill {
  display: inline-block;
  padding: 5px 13px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 214, 153, 0.34);
  color: #ffffff;
  font-size: 0.84rem;
  font-weight: 700;
  margin-bottom: 4px;
}

.calc-summary__right small {
  display: block;
  font-size: 0.8rem;
  color: #ffe0a8;
}

/* Payment Card */
.pay-split {
  display: grid;
  grid-template-columns: 185px 1fr;
  gap: 18px;
  align-items: stretch;
}

.qr-panel {
  border-radius: 20px;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: linear-gradient(160deg, rgba(255, 245, 235, 0.08), rgba(28, 7, 2, 0.45));
  padding: 20px 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 10px;
}

.qr-frame {
  width: 96px;
  height: 96px;
  border-radius: 18px;
  background: #ffffff;
  color: #2b0c04;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 24px rgba(10, 2, 0, 0.35);
}

.qr-panel strong {
  font-size: 0.88rem;
  color: var(--gold-300);
}

.qr-panel span {
  font-size: 0.74rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.pay-details {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.copy-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 13px 16px;
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 214, 153, 0.16);
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.copy-item--highlight {
  background: rgba(232, 99, 10, 0.14);
  border-color: rgba(255, 214, 153, 0.34);
}

.copy-label {
  display: block;
  font-size: 0.75rem;
  color: var(--text-muted);
  margin-bottom: 1px;
}

.copy-item strong {
  font-size: 0.94rem;
  color: #ffffff;
  word-break: break-word;
}

.copy-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 13px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 214, 153, 0.35);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.copy-btn:hover,
.copy-btn--copied {
  background: #ffffff;
  border-color: #ffffff;
  color: #170602;
}

.pay-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 18px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 214, 153, 0.16);
}

.pay-treasurer {
  display: flex;
  align-items: center;
  gap: 11px;
}

.pay-treasurer__icon {
  color: var(--gold-300);
  flex-shrink: 0;
}

.pay-treasurer small {
  display: block;
  font-size: 0.72rem;
  color: var(--text-muted);
}

.pay-treasurer strong {
  display: block;
  font-size: 0.88rem;
  color: #ffffff;
}

.pay-footer__links {
  display: flex;
  gap: 8px;
}

.mini-action {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 13px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 214, 153, 0.3);
  background: rgba(232, 99, 10, 0.18);
  color: #fff4e8;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.mini-action:hover {
  background: #ffffff;
  color: #170602;
}

/* =========================================================
   4. FOUNDING DONORS HONOR ROLL
   ========================================================= */
.honor-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 22px;
}

.honor-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.honor-filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 16px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: rgba(255, 245, 235, 0.05);
  color: #fff4e8;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.honor-filter-pill:hover {
  border-color: rgba(255, 214, 153, 0.55);
  background: rgba(255, 214, 153, 0.12);
}

.honor-filter-pill--active {
  background: linear-gradient(135deg, var(--gold-300) 0%, #e8a428 100%);
  border-color: var(--gold-300);
  color: #240802;
}

.honor-tally {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  border-radius: 9999px;
  background: rgba(232, 99, 10, 0.16);
  border: 1px solid rgba(255, 208, 138, 0.3);
  font-size: 0.82rem;
  color: #ffe7c2;
}

.honor-tally strong {
  color: var(--gold-300);
  font-size: 0.96rem;
}

.honor-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.honor-item {
  padding: 0;
  overflow: hidden;
  border-radius: 22px;
  background:
    radial-gradient(circle at 90% 10%, rgba(255, 208, 138, 0.1) 0%, transparent 55%),
    rgba(255, 245, 235, 0.05);
  border: 1px solid rgba(255, 214, 153, 0.2);
  display: flex;
  flex-direction: column;
  transition: transform 0.24s ease, border-color 0.24s ease;
}

.honor-item--no-photo {
  background:
    radial-gradient(circle at 90% 10%, rgba(255, 208, 138, 0.08) 0%, transparent 60%),
    rgba(255, 245, 235, 0.035);
}

.honor-item:hover {
  transform: translateY(-4px);
  border-color: rgba(255, 214, 153, 0.45);
}

.honor-media {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: 0;
  border: 0;
  background: #1c0702;
  overflow: hidden;
  cursor: pointer;
}

.honor-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  display: block;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.honor-item:hover .honor-media img {
  transform: scale(1.04);
}

.honor-rank {
  position: absolute;
  top: 12px;
  left: 12px;
  min-width: 30px;
  height: 30px;
  padding-inline: 8px;
  border-radius: 9999px;
  background: rgba(28, 7, 2, 0.82);
  border: 1px solid rgba(255, 208, 138, 0.55);
  color: var(--gold-300);
  font-size: 0.74rem;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(6px);
}

.honor-rank--inline {
  position: static;
}

.honor-photo-count {
  position: absolute;
  top: 12px;
  right: 48px;
  height: 30px;
  padding-inline: 10px;
  border-radius: 9999px;
  background: rgba(28, 7, 2, 0.78);
  border: 1px solid rgba(255, 208, 138, 0.38);
  color: #ffe7c2;
  font-size: 0.72rem;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  backdrop-filter: blur(6px);
}

.honor-amount-badge {
  position: absolute;
  right: 12px;
  bottom: 12px;
  padding: 5px 12px;
  border-radius: 9999px;
  background: rgba(28, 7, 2, 0.88);
  border: 1px solid rgba(255, 208, 138, 0.65);
  color: var(--gold-300);
  font-family: var(--font-heading);
  font-size: 0.98rem;
  font-weight: 700;
  backdrop-filter: blur(6px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.honor-zoom-hint {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(28, 7, 2, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.85;
  transition: background-color 0.2s ease, opacity 0.2s ease;
}

.honor-media:hover .honor-zoom-hint {
  background: var(--robe-500);
  opacity: 1;
}

.honor-media-dots {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 10px 18px 0;
}

.honor-dot-btn {
  padding: 4px 10px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 214, 153, 0.25);
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-muted);
  font-size: 0.72rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.honor-dot-btn--active,
.honor-dot-btn:hover {
  background: rgba(255, 208, 138, 0.18);
  border-color: rgba(255, 208, 138, 0.55);
  color: var(--gold-300);
}

.honor-crest-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 16px 18px 0;
}

.honor-crest-left {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.honor-crest-logo {
  width: 32px;
  height: 32px;
  object-fit: contain;
  display: block;
}

.honor-body {
  padding: 14px 18px 18px;
  display: flex;
  flex-direction: column;
  gap: 9px;
  flex: 1;
}

.honor-item__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.honor-note {
  font-size: 0.74rem;
  padding: 4px 10px;
  border-radius: 9999px;
  background: rgba(232, 99, 10, 0.22);
  color: #ffe0a8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.honor-date {
  font-size: 0.72rem;
  color: var(--text-muted);
  white-space: nowrap;
  flex-shrink: 0;
}

.honor-amount {
  font-family: var(--font-heading);
  font-size: 1.55rem;
  color: var(--gold-300);
  line-height: 1.15;
}

.honor-name {
  font-size: 0.92rem;
  color: #ffffff;
  line-height: 1.65;
  flex: 1;
}

.honor-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 4px;
}

.honor-action-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: rgba(255, 255, 255, 0.06);
  color: #fff4e8;
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.honor-action-btn:hover {
  background: #ffffff;
  border-color: #ffffff;
  color: #170602;
}

.honor-action-btn--gold {
  background: rgba(232, 99, 10, 0.2);
  border-color: rgba(255, 208, 138, 0.42);
  color: var(--gold-300);
}

.honor-action-btn--gold:hover {
  background: var(--gold-300);
  border-color: var(--gold-300);
  color: #170602;
}

.location-footnote {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.84rem;
  color: var(--text-muted);
}

/* =========================================================
   5. ZOOM LIGHTBOX MODAL
   ========================================================= */
.zoom-backdrop {
  position: fixed;
  inset: 0;
  z-index: 330;
  background: rgba(18, 4, 2, 0.92);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.zoom-panel {
  position: relative;
  max-width: 900px;
  width: 100%;
  max-height: 92svh;
  overflow-y: auto;
  border-radius: 24px;
  background: #2b0c04;
  border: 1px solid rgba(255, 214, 153, 0.32);
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.65);
}

.zoom-close {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 3;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(34, 9, 3, 0.85);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.28s ease, background-color 0.2s ease;
}

.zoom-close:hover {
  background: var(--robe-500);
  transform: scale(1.08) rotate(90deg);
}

.zoom-img {
  width: 100%;
  max-height: 76svh;
  object-fit: contain;
  background: #1c0702;
}

.zoom-info {
  padding: 18px 24px 22px;
}

.zoom-info__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.zoom-info strong {
  display: block;
  color: var(--gold-300);
  margin-bottom: 4px;
}

.zoom-info p {
  font-size: 0.92rem;
  color: var(--text-secondary);
}

.zoom-nav {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.zoom-nav-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255, 214, 153, 0.35);
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.zoom-nav-btn:hover {
  background: var(--gold-300);
  border-color: var(--gold-300);
  color: #170602;
}

.zoom-nav-count {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--gold-300);
  min-width: 42px;
  text-align: center;
}

.photo-fade-enter-active,
.photo-fade-leave-active {
  transition: opacity 0.35s ease;
}

.photo-fade-enter-from,
.photo-fade-leave-to {
  opacity: 0;
}

/* =========================================================
   RESPONSIVE BREAKPOINTS
   ========================================================= */
@media (max-width: 1120px) {
  .banner-inner {
    grid-template-columns: 1fr;
    align-items: start;
  }

  .fund-card {
    max-width: 680px;
  }

  .studio-grid {
    grid-template-columns: 1fr;
  }

  .honor-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 900px) {
  .impact-grid {
    grid-template-columns: 1fr;
  }

  .impact-card {
    min-height: 270px;
  }
}

@media (max-width: 680px) {
  .donate-banner {
    min-height: auto;
    padding-top: calc(var(--nav-height) + 28px);
    padding-bottom: 36px;
  }

  .banner-title {
    font-size: clamp(1.48rem, 6vw, 1.85rem);
    margin-bottom: 10px;
  }

  .banner-lead {
    font-size: 0.86rem;
    line-height: 1.7;
    margin-bottom: 18px;
  }

  .banner-actions {
    width: 100%;
    margin-bottom: 22px;
  }

  .banner-actions .btn {
    flex: 1 1 220px;
  }

  .scene-thumbs {
    grid-template-columns: repeat(2, 1fr);
  }

  .fund-card,
  .studio-card {
    padding: 22px 18px;
    border-radius: 22px;
  }

  .fund-quick__pills {
    grid-template-columns: repeat(3, 1fr);
  }

  .preset-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .pay-split {
    grid-template-columns: 1fr;
  }

  .honor-grid {
    grid-template-columns: 1fr;
  }

  .calc-summary {
    flex-direction: column;
    align-items: flex-start;
  }

  .calc-summary__right {
    text-align: left;
  }
}
</style>
