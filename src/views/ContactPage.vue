<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Compass,
  ArrowUpRight,
  HeartHandshake,
  Copy,
  Check,
  FileText,
  Sun,
  Moon,
  X,
} from 'lucide-vue-next'
import PageBreadcrumbBanner from '../components/PageBreadcrumbBanner.vue'
import { pagodaInfo, abbotData } from '../data/pagodaData'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const mapQuery = encodeURIComponent(pagodaInfo.address)
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`
const mapEmbedUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`

const darkMap = ref(true)
const copiedKey = ref('')
const showLetter = ref(false)

const contactStats = [
  { value: '០៦:០០–២០:០០', label: 'ម៉ោងបើកទ្វាររាល់ថ្ងៃ', labelEn: 'Open Daily' },
  { value: '(507) 251-2360', label: 'ទូរស័ព្ទ & Zelle', labelEn: 'Phone & Zelle' },
]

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

const openLetter = () => {
  showLetter.value = true
  document.body.style.overflow = 'hidden'
}

const closeLetter = () => {
  showLetter.value = false
  document.body.style.overflow = ''
}
</script>

<template>
  <div class="contact-wrap">
    <PageBreadcrumbBanner
      image="/images/hero-pagoda.jpg"
      image-alt="ទីតាំងវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា"
      image-position="center 38%"
      crumb="ទំនាក់ទំនង"
      crumb-en="Contact"
      :eyebrow="pagodaInfo.societyKh"
      :eyebrow-en="pagodaInfo.englishName"
      title="ទំនាក់ទំនង និងទីតាំងវត្ត"
      title-en="Contact & Monastery Location"
      subtitle="ស្វាគមន៍ពុទ្ធបរិស័ទជិតឆ្ងាយមកកាន់ វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា នៅ 5900 Sioux River Rd, Sioux City, IA ឬទំនាក់ទំនងចូលរួមឧបត្ថម្ភកសាងវត្តថ្មី។"
      subtitle-en="Welcome to Wat Mahasanghadhipati Iowa at 5900 Sioux River Rd, Sioux City, IA. Find directions, contact the monastery, or support our new temple land fund."
      :stats="contactStats"
      :cta-href="mapUrl"
      cta-label="បើក GPS លើ Google Maps"
      cta-label-en="Open in Google Maps"
    />

    <section class="section contact-page">
      <div class="container">
        <!-- Main 2-Column Contact & Live Map Studio -->
        <div class="contact-studio">
          <!-- Left: Clean Hairline Contact Directory + Abbot Card -->
          <div class="contact-info">
            <div class="info-intro">
              <span class="info-kicker">{{ t('ព័ត៌មានទំនាក់ទំនងផ្ទាល់', 'Direct Monastery Info') }}</span>
              <h2>{{ t('អញ្ជើញមកកាន់ទីអារាម ឬទាក់ទងមកយើង', 'Visit or Reach Out Directly') }}</h2>
            </div>

            <div class="contact-list">
              <!-- Address -->
              <div class="contact-row">
                <span class="row-icon"><MapPin :size="18" /></span>
                <div class="row-body">
                  <span class="row-label">{{ t('អាសយដ្ឋានវត្ត', 'Monastery Address') }}</span>
                  <strong>{{ pagodaInfo.address }}</strong>
                </div>
                <button
                  type="button"
                  class="row-action"
                  :class="{ 'row-action--done': copiedKey === 'addr' }"
                  @click="copyText('addr', pagodaInfo.address)"
                >
                  <Check v-if="copiedKey === 'addr'" :size="14" />
                  <Copy v-else :size="14" />
                  <span>{{ copiedKey === 'addr' ? t('បានចម្លង', 'Copied') : t('ចម្លង', 'Copy') }}</span>
                </button>
              </div>

              <!-- Phone / Zelle -->
              <div class="contact-row">
                <span class="row-icon"><Phone :size="18" /></span>
                <div class="row-body">
                  <span class="row-label">{{ t('លេខទូរស័ព្ទ & Zelle', 'Phone & Zelle') }}</span>
                  <strong>{{ pagodaInfo.phone }}</strong>
                </div>
                <div class="row-actions-group">
                  <button
                    type="button"
                    class="row-action"
                    :class="{ 'row-action--done': copiedKey === 'phone' }"
                    @click="copyText('phone', pagodaInfo.phone)"
                  >
                    <Check v-if="copiedKey === 'phone'" :size="14" />
                    <Copy v-else :size="14" />
                    <span>{{ copiedKey === 'phone' ? t('បានចម្លង', 'Copied') : t('ចម្លង', 'Copy') }}</span>
                  </button>
                  <a href="tel:5072512360" class="row-action row-action--primary">
                    <span>{{ t('ហៅ', 'Call') }}</span>
                    <ArrowUpRight :size="14" />
                  </a>
                </div>
              </div>

              <!-- Email -->
              <div class="contact-row">
                <span class="row-icon"><Mail :size="18" /></span>
                <div class="row-body">
                  <span class="row-label">{{ t('អ៊ីមែលទំនាក់ទំនង', 'Email Address') }}</span>
                  <strong class="break-word">{{ pagodaInfo.email }}</strong>
                </div>
                <a :href="`mailto:${pagodaInfo.email}`" class="row-action">
                  <span>{{ t('ផ្ញើសារ', 'Email') }}</span>
                  <ArrowUpRight :size="14" />
                </a>
              </div>

              <!-- Hours -->
              <div class="contact-row">
                <span class="row-icon"><Clock :size="18" /></span>
                <div class="row-body">
                  <span class="row-label">{{ t('ម៉ោងបើកទ្វារវត្ត', 'Visiting Hours') }}</span>
                  <strong>{{ pagodaInfo.openHours }}</strong>
                </div>
              </div>
            </div>

            <!-- Abbot / Treasurer Card -->
            <div class="abbot-contact">
              <img :src="abbotData.current.image" :alt="abbotData.current.title" loading="lazy" />
              <div class="abbot-contact__meta">
                <span>{{ t('ព្រះគ្រូចៅអធិការ និងប្រធានហេរញ្ញិក', 'Founding Abbot & Treasurer') }}</span>
                <strong>{{ abbotData.current.title }}</strong>
                <small>{{ pagodaInfo.societyKh }}</small>
              </div>
            </div>
          </div>

          <!-- Right: Sleek Dark-Blended Interactive Google Map -->
          <div class="map-stage">
            <div class="map-stage__top">
              <span class="map-live-pill">
                <span class="map-dot" aria-hidden="true"></span>
                <span>Google Maps • Sioux City, IA</span>
              </span>
              <button
                type="button"
                class="map-mode-btn"
                @click="darkMap = !darkMap"
              >
                <Sun v-if="darkMap" :size="14" />
                <Moon v-else :size="14" />
                <span>{{ darkMap ? t('ផែនទីភ្លឺ', 'Light Map') : t('ផែនទីងងឹត', 'Dark Map') }}</span>
              </button>
            </div>

            <iframe
              :src="mapEmbedUrl"
              title="ផែនទីវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា"
              class="map-iframe"
              :class="{ 'map-iframe--dark': darkMap }"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            ></iframe>

            <div class="map-stage__bottom">
              <div>
                <span>{{ t('ទីតាំងវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា', 'Wat Mahasanghadhipati Iowa') }}</span>
                <strong>{{ pagodaInfo.address }}</strong>
              </div>
              <a :href="mapUrl" target="_blank" rel="noopener noreferrer" class="btn btn--gold map-gps-btn">
                <Compass :size="16" />
                <span>{{ t('បើក GPS', 'Directions') }}</span>
                <ArrowUpRight :size="15" />
              </a>
            </div>
          </div>
        </div>

        <!-- Clean Land Appeal Strip (No Stark White Paper Box) -->
        <div class="appeal-strip">
          <div class="appeal-strip__head">
            <div>
              <span class="appeal-kicker">
                <HeartHandshake :size="14" />
                <span>{{ t('លិខិតអំពាវនាវសុំបិណ្ឌបាតបង់ដីវត្តថ្មី', 'Official New Temple Land Appeal') }}</span>
              </span>
              <h3>{{ t('រួមសទ្ធាបង់ដីកសាងវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា', 'Support Building the New Temple in Iowa') }}</h3>
              <p>{{ abbotData.appeal.purpose }}</p>
            </div>

            <div class="appeal-strip__actions">
              <RouterLink to="/donate" class="btn btn--gold">
                <HeartHandshake :size="17" />
                <span>{{ t('ចូលទំព័រឧបត្ថម្ភ ($50/m²)', 'Go to Donate Page') }}</span>
                <ArrowUpRight :size="16" />
              </RouterLink>
              <button type="button" class="btn btn--outline-light" @click="openLetter">
                <FileText :size="16" />
                <span>{{ t('អានលិខិតផ្លូវការ', 'View Appeal Letter') }}</span>
              </button>
            </div>
          </div>

          <div class="appeal-facts">
            <div v-for="d in abbotData.appeal.details" :key="d.label" class="appeal-fact">
              <span>{{ d.label }}</span>
              <strong>{{ d.value }}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Official Appeal Letter Lightbox -->
    <Teleport to="body">
      <div v-if="showLetter" class="letter-backdrop" role="dialog" aria-modal="true" @click.self="closeLetter">
        <div class="letter-panel">
          <button type="button" class="letter-close" aria-label="បិទលិខិត" @click="closeLetter">
            <X :size="20" />
          </button>
          <img
            :src="abbotData.appeal.letterImage"
            alt="លិខិតអំពាវនាវផ្លូវការ វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា"
          />
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.contact-wrap {
  width: 100%;
}

.contact-page {
  padding-top: clamp(52px, 5vw, 76px);
  padding-bottom: clamp(72px, 7vw, 108px);
}

/* =========================================================
   2-COLUMN CONTACT & LIVE MAP STUDIO
   ========================================================= */
.contact-studio {
  display: grid;
  grid-template-columns: 0.94fr 1.16fr;
  gap: 28px;
  align-items: stretch;
  margin-bottom: 36px;
}

.contact-info {
  border-radius: 28px;
  padding: 32px;
  background: rgba(255, 245, 235, 0.045);
  border: 1px solid rgba(255, 214, 153, 0.22);
  box-shadow: var(--shadow-md);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
}

.info-kicker {
  display: inline-block;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--gold-300);
  margin-bottom: 6px;
}

.info-intro h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.35rem, 2.2vw, 1.75rem);
  color: #ffffff;
  line-height: 1.38;
}

/* Clean Hairline Contact Rows */
.contact-list {
  display: flex;
  flex-direction: column;
}

.contact-row {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-block: 16px;
  border-top: 1px solid rgba(255, 214, 153, 0.14);
}

.contact-row:last-child {
  border-bottom: 1px solid rgba(255, 214, 153, 0.14);
}

.row-icon {
  width: 42px;
  height: 42px;
  border-radius: 13px;
  background: rgba(232, 99, 10, 0.18);
  border: 1px solid rgba(255, 214, 153, 0.26);
  color: var(--gold-300);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.row-body {
  flex: 1;
  min-width: 0;
}

.row-label {
  display: block;
  font-size: 0.74rem;
  color: var(--text-muted);
  margin-bottom: 1px;
}

.row-body strong {
  display: block;
  font-size: 0.94rem;
  color: #ffffff;
  line-height: 1.5;
}

.break-word {
  word-break: break-word;
}

.row-actions-group {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.row-action {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 9999px;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.row-action:hover,
.row-action--done {
  background: #ffffff;
  border-color: #ffffff;
  color: #170602;
}

.row-action--primary {
  background: rgba(232, 99, 10, 0.26);
  border-color: rgba(255, 208, 138, 0.45);
  color: var(--gold-300);
}

/* Abbot Contact Mini Strip */
.abbot-contact {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 16px;
  border-radius: 18px;
  background: rgba(28, 7, 2, 0.46);
  border: 1px solid rgba(255, 214, 153, 0.22);
}

.abbot-contact img {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center 26%;
  border: 2px solid var(--gold-300);
  flex-shrink: 0;
}

.abbot-contact__meta span {
  display: block;
  font-size: 0.72rem;
  color: var(--gold-300);
}

.abbot-contact__meta strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 0.96rem;
  color: #ffffff;
}

.abbot-contact__meta small {
  display: block;
  font-size: 0.76rem;
  color: var(--text-muted);
}

/* Right: Dark-Blended Interactive Map Stage */
.map-stage {
  position: relative;
  min-height: 540px;
  border-radius: 28px;
  overflow: hidden;
  border: 1px solid rgba(255, 214, 153, 0.28);
  background: #1d0702;
  box-shadow: var(--shadow-lg);
}

.map-iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
  transition: filter 0.35s ease;
}

.map-iframe--dark {
  filter: invert(90%) hue-rotate(180deg) sepia(24%) saturate(95%) brightness(88%) contrast(92%);
}

.map-stage__top {
  position: absolute;
  top: 16px;
  left: 16px;
  right: 16px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  pointer-events: none;
}

.map-live-pill,
.map-mode-btn {
  pointer-events: auto;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 9999px;
  background: rgba(24, 6, 2, 0.8);
  border: 1px solid rgba(255, 214, 153, 0.32);
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 600;
  backdrop-filter: blur(12px);
}

.map-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #ffb74d;
  box-shadow: 0 0 0 3px rgba(255, 183, 77, 0.25);
}

.map-mode-btn {
  cursor: pointer;
  color: var(--gold-300);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.map-mode-btn:hover {
  background: #ffffff;
  color: #170602;
}

.map-stage__bottom {
  position: absolute;
  left: 16px;
  right: 16px;
  bottom: 16px;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 16px 20px;
  border-radius: 20px;
  background: rgba(24, 6, 2, 0.84);
  border: 1px solid rgba(255, 214, 153, 0.3);
  backdrop-filter: blur(16px);
}

.map-stage__bottom span {
  display: block;
  font-size: 0.74rem;
  color: var(--gold-300);
  font-weight: 600;
}

.map-stage__bottom strong {
  display: block;
  font-size: 0.94rem;
  color: #ffffff;
}

.map-gps-btn {
  padding: 9px 18px;
  font-size: 0.84rem;
}

/* =========================================================
   CLEAN APPEAL STRIP BELOW
   ========================================================= */
.appeal-strip {
  border-radius: 28px;
  padding: clamp(26px, 3.5vw, 38px);
  background:
    radial-gradient(circle at 92% 10%, rgba(247, 138, 30, 0.2) 0%, transparent 50%),
    rgba(255, 245, 235, 0.045);
  border: 1px solid rgba(255, 214, 153, 0.26);
  box-shadow: var(--shadow-md);
}

.appeal-strip__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 26px;
}

.appeal-strip__head > div:first-child {
  max-width: 680px;
}

.appeal-kicker {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--gold-300);
  margin-bottom: 8px;
}

.appeal-strip__head h3 {
  font-family: var(--font-heading);
  font-size: clamp(1.3rem, 2.2vw, 1.7rem);
  color: #ffffff;
  margin-bottom: 8px;
}

.appeal-strip__head p {
  font-size: 0.94rem;
  color: var(--text-secondary);
  line-height: 1.8;
}

.appeal-strip__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.appeal-facts {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 1px solid rgba(255, 214, 153, 0.18);
  padding-top: 20px;
  gap: 16px;
}

.appeal-fact + .appeal-fact {
  border-left: 1px solid rgba(255, 214, 153, 0.16);
  padding-left: 18px;
}

.appeal-fact span {
  display: block;
  font-size: 0.76rem;
  color: var(--text-muted);
  margin-bottom: 3px;
}

.appeal-fact strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.04rem;
  color: var(--gold-300);
}

/* Official Letter Lightbox */
.letter-backdrop {
  position: fixed;
  inset: 0;
  z-index: 330;
  background: rgba(16, 4, 2, 0.9);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.letter-panel {
  position: relative;
  max-width: 780px;
  width: 100%;
  max-height: 90svh;
  overflow-y: auto;
  border-radius: 22px;
  background: #2b0c04;
  border: 1px solid rgba(255, 214, 153, 0.34);
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.65);
}

.letter-panel img {
  width: 100%;
  height: auto;
  display: block;
}

.letter-close {
  position: sticky;
  top: 14px;
  float: right;
  margin: 14px 14px -52px 0;
  z-index: 3;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(28, 7, 2, 0.86);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.letter-close:hover {
  background: var(--robe-500);
}

/* =========================================================
   RESPONSIVE
   ========================================================= */
@media (max-width: 1024px) {
  .contact-studio {
    grid-template-columns: 1fr;
  }

  .map-stage {
    min-height: 420px;
  }

  .appeal-facts {
    grid-template-columns: repeat(2, 1fr);
  }

  .appeal-fact:nth-child(3) {
    border-left: none;
    padding-left: 0;
  }
}

@media (max-width: 640px) {
  .contact-info {
    padding: 22px 18px;
  }

  .contact-row {
    flex-wrap: wrap;
  }

  .map-stage {
    min-height: 380px;
  }

  .appeal-facts {
    grid-template-columns: 1fr;
  }

  .appeal-fact + .appeal-fact {
    border-left: none;
    padding-left: 0;
    border-top: 1px solid rgba(255, 214, 153, 0.14);
    padding-top: 12px;
  }

  .appeal-strip__actions {
    width: 100%;
  }

  .appeal-strip__actions .btn {
    flex: 1 1 200px;
  }
}
</style>
