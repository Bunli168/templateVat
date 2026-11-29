<script setup>
import { ref } from 'vue'
import {
  ScrollText,
  Award,
  Calendar,
  GraduationCap,
  Quote,
  HeartHandshake,
  Sparkles,
  Phone,
  MapPin,
  FileText,
  Maximize2,
  X,
} from 'lucide-vue-next'
import { pagodaInfo, pagodaHistory, abbotData } from '../data/pagodaData'

const showLetterModal = ref(false)

const openLetter = () => {
  showLetterModal.value = true
  document.body.style.overflow = 'hidden'
}

const closeLetter = () => {
  showLetterModal.value = false
  document.body.style.overflow = ''
}
</script>

<template>
  <section id="history" class="section history-section">
    <div class="container">
      <!-- PART 1: New Pagoda Founding Overview + Development Roadmap -->
      <div class="history-grid">
        <article class="heritage-card">
          <div class="heritage-card__media">
            <img
              src="/images/hero-pagoda.jpg"
              alt="គម្រោងកសាងវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា"
              loading="lazy"
            />
            <div class="heritage-card__scrim" aria-hidden="true"></div>
            <span class="founded-badge">
              <Sparkles :size="13" />
              <span>កំពុងកសាងវត្តថ្មី • Sioux City, IA</span>
            </span>
          </div>

          <div class="heritage-card__body">
            <h3>ការផ្ដួចផ្ដើមកសាងវត្តថ្មីនៅរដ្ឋអាយអូវ៉ា</h3>
            <p>{{ pagodaHistory.summary }}</p>

            <div class="stats-row">
              <div v-for="stat in pagodaHistory.stats" :key="stat.label" class="stat-box">
                <strong>{{ stat.value }}</strong>
                <span>{{ stat.label }}</span>
              </div>
            </div>
          </div>
        </article>

        <!-- Right: Construction Phases Timeline -->
        <div class="era-card">
          <div class="era-card__head">
            <h3>ដំណាក់កាលនៃការកសាង និងអភិវឌ្ឍវត្ត</h3>
            <p>ផែនការបង់ដី និងកសាងសមិទ្ធផលជាជំហានៗ តាមកម្លាំងសទ្ធាពុទ្ធបរិស័ទ</p>
          </div>

          <ol class="era-timeline">
            <li
              v-for="(item, idx) in pagodaHistory.milestones"
              :key="item.era"
              class="era-item"
            >
              <div class="era-rail" aria-hidden="true">
                <span class="era-dot" :class="{ 'era-dot--latest': idx === 1 }"></span>
              </div>
              <div class="era-content">
                <div class="era-dates">
                  <span class="era-year">{{ item.era }}</span>
                  <span class="era-be" :class="{ 'era-be--active': idx === 1 }">{{ item.status }}</span>
                </div>
                <h4>{{ item.title }}</h4>
                <p>{{ item.desc }}</p>
              </div>
            </li>
          </ol>
        </div>
      </div>

      <!-- PART 2: Real Resident Abbot + Society President -->
      <div class="abbot-showcase">
        <div class="abbot-media">
          <img
            :src="abbotData.current.image"
            :alt="abbotData.current.title"
            loading="lazy"
          />
          <div class="abbot-media__scrim" aria-hidden="true"></div>
          <span class="abbot-role-badge">
            <Award :size="14" />
            <span>{{ abbotData.current.role }}</span>
          </span>
        </div>

        <div class="abbot-body">
          <span class="abbot-kicker">ព្រះគ្រូចៅអធិការវត្ត និងប្រធានហេរញ្ញិក</span>
          <h3 class="abbot-name">{{ abbotData.current.title }}</h3>

          <div class="abbot-meta-pills">
            <span class="meta-pill">
              <Calendar :size="14" />
              <span>{{ abbotData.current.tenure }}</span>
            </span>
            <span class="meta-pill">
              <GraduationCap :size="14" />
              <span>{{ abbotData.current.education }}</span>
            </span>
          </div>

          <p class="abbot-bio">{{ abbotData.current.bio }}</p>

          <blockquote class="abbot-quote">
            <Quote :size="20" class="abbot-quote__icon" />
            <p>« {{ abbotData.current.message }} »</p>
          </blockquote>

          <!-- Supreme President Honor Box -->
          <div class="president-box">
            <span class="president-box__label">ក្រោមការដឹកនាំ និងឧបត្ថម្ភគាំទ្រដោយ</span>
            <strong>{{ abbotData.president.title }}</strong>
            <p>{{ abbotData.president.role }} — {{ abbotData.president.note }}</p>
          </div>
        </div>
      </div>

      <!-- PART 3: Official Appeal Letter for New Pagoda Land ($360,000 / $50 per m²) -->
      <div class="appeal-card">
        <div class="appeal-card__left">
          <div class="appeal-head">
            <HeartHandshake :size="20" class="appeal-head__icon" />
            <span>{{ abbotData.appeal.date }}</span>
          </div>
          <h3 class="appeal-title">{{ abbotData.appeal.heading }}</h3>
          <p class="appeal-purpose">{{ abbotData.appeal.purpose }}</p>

          <div class="appeal-specs">
            <div v-for="spec in abbotData.appeal.details" :key="spec.label" class="spec-item">
              <span class="spec-label">{{ spec.label }}</span>
              <strong class="spec-val">{{ spec.value }}</strong>
            </div>
          </div>

          <div class="appeal-contact">
            <a href="tel:5072512360" class="btn btn--gold">
              <Phone :size="16" />
              <span>ទំនាក់ទំនងឧបត្ថម្ភ៖ {{ pagodaInfo.phone }}</span>
            </a>
            <span class="appeal-addr">
              <MapPin :size="15" />
              <span>{{ pagodaInfo.address }}</span>
            </span>
          </div>
        </div>

        <button
          type="button"
          class="appeal-letter-thumb"
          aria-label="បើកមើលលិខិតអំពាវនាវផ្លូវការពេញទំហំ"
          @click="openLetter"
        >
          <img
            :src="abbotData.appeal.letterImage"
            alt="លិខិតអំពាវនាវសុំបិណ្ឌបាត វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា"
            loading="lazy"
          />
          <span class="thumb-badge">
            <FileText :size="14" />
            <span>ចុចមើលលិខិតផ្លូវការ</span>
            <Maximize2 :size="13" />
          </span>
        </button>
      </div>
    </div>

    <!-- Official Letter Full-Size Lightbox Modal -->
    <Teleport to="body">
      <transition name="letter-fade">
        <div
          v-if="showLetterModal"
          class="letter-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="លិខិតអំពាវនាវសុំបិណ្ឌបាត វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា"
          @click.self="closeLetter"
        >
          <div class="letter-panel">
            <button
              type="button"
              class="letter-close"
              aria-label="បិទលិខិត"
              @click="closeLetter"
            >
              <X :size="20" />
            </button>
            <img
              :src="abbotData.appeal.letterImage"
              alt="លិខិតអំពាវនាវសុំបិណ្ឌបាត វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា"
              class="letter-full-img"
            />
          </div>
        </div>
      </transition>
    </Teleport>
  </section>
</template>

<style scoped>
.history-section {
  background:
    radial-gradient(circle at 88% 12%, rgba(247, 138, 30, 0.24) 0%, transparent 46%),
    linear-gradient(165deg, #4b1204 0%, #380d03 100%);
}

/* Part 1: History 2-Column Grid */
.history-grid {
  display: grid;
  grid-template-columns: 0.95fr 1.15fr;
  gap: 24px;
  margin-bottom: 28px;
  align-items: stretch;
}

.heritage-card {
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-radius: 26px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-md);
}

.heritage-card__media {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
}

.heritage-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.heritage-card__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 40%, rgba(40, 10, 3, 0.86) 100%);
}

.founded-badge {
  position: absolute;
  left: 16px;
  bottom: 16px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 14px;
  border-radius: 9999px;
  background: rgba(40, 10, 3, 0.82);
  border: 1px solid rgba(255, 214, 153, 0.42);
  color: var(--gold-300);
  font-size: 0.8rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.heritage-card__body {
  padding: 26px 28px 28px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.heritage-card__body h3 {
  font-family: var(--font-heading);
  font-size: 1.3rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 10px;
}

.heritage-card__body p {
  font-size: 0.94rem;
  color: var(--text-secondary);
  line-height: 1.85;
  margin-bottom: 22px;
  flex: 1;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.stat-box {
  padding: 12px 10px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 214, 153, 0.16);
  text-align: center;
}

.stat-box strong {
  display: block;
  font-size: 1rem;
  font-weight: 700;
  color: var(--gold-300);
  margin-bottom: 3px;
}

.stat-box span {
  display: block;
  font-size: 0.72rem;
  color: var(--text-secondary);
  line-height: 1.4;
}

/* Era Timeline Card */
.era-card {
  background: var(--surface);
  border: 1px solid var(--border-warm);
  border-radius: 26px;
  padding: 28px 30px;
  box-shadow: var(--shadow-sm);
}

.era-card__head {
  margin-bottom: 22px;
}

.era-card__head h3 {
  font-family: var(--font-heading);
  font-size: 1.24rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 4px;
}

.era-card__head p {
  font-size: 0.88rem;
  color: var(--text-muted);
}

.era-timeline {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.era-item {
  display: flex;
  gap: 16px;
}

.era-rail {
  position: relative;
  width: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 6px;
  flex-shrink: 0;
}

.era-rail::after {
  content: '';
  position: absolute;
  top: 20px;
  bottom: -24px;
  width: 1.5px;
  background: rgba(255, 214, 153, 0.22);
}

.era-item:last-child .era-rail::after {
  display: none;
}

.era-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--robe-400);
  box-shadow: 0 0 0 3px rgba(247, 138, 30, 0.28);
  z-index: 1;
}

.era-dot--latest {
  background: #ffd08a;
  box-shadow: 0 0 0 4px rgba(255, 208, 138, 0.34);
}

.era-content {
  flex: 1;
  padding-bottom: 4px;
}

.era-dates {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.era-year {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--gold-300);
}

.era-be {
  font-size: 0.76rem;
  color: var(--text-muted);
  padding: 2px 9px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.06);
}

.era-be--active {
  background: rgba(232, 99, 10, 0.28);
  color: #ffd08a;
  font-weight: 600;
}

.era-content h4 {
  font-size: 1rem;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 4px;
}

.era-content p {
  font-size: 0.89rem;
  color: var(--text-secondary);
  line-height: 1.72;
}

/* Part 2: Abbot Showcase */
.abbot-showcase {
  display: grid;
  grid-template-columns: 0.85fr 1.25fr;
  background:
    radial-gradient(circle at 90% 15%, rgba(247, 146, 38, 0.22) 0%, transparent 48%),
    var(--surface);
  border: 1px solid rgba(255, 214, 153, 0.26);
  border-radius: 28px;
  overflow: hidden;
  box-shadow: var(--shadow-md);
  margin-bottom: 28px;
}

.abbot-media {
  position: relative;
  min-height: 380px;
  overflow: hidden;
}

.abbot-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 45%;
}

.abbot-media__scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 48%, rgba(36, 9, 3, 0.88) 100%);
}

.abbot-role-badge {
  position: absolute;
  left: 18px;
  right: 18px;
  bottom: 18px;
  width: fit-content;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 14px;
  border-radius: 9999px;
  background: rgba(36, 9, 3, 0.86);
  border: 1px solid rgba(255, 214, 153, 0.42);
  color: var(--gold-300);
  font-size: 0.78rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.abbot-body {
  padding: 32px 36px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.abbot-kicker {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--gold-300);
  margin-bottom: 6px;
}

.abbot-name {
  font-family: var(--font-heading);
  font-size: clamp(1.38rem, 2.3vw, 1.82rem);
  font-weight: 700;
  color: #ffffff;
  line-height: 1.4;
  margin-bottom: 14px;
}

.abbot-meta-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.meta-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 13px;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 214, 153, 0.2);
  color: #fff3e3;
  font-size: 0.8rem;
  font-weight: 500;
}

.abbot-bio {
  font-size: 0.94rem;
  color: var(--text-secondary);
  line-height: 1.85;
  margin-bottom: 18px;
}

.abbot-quote {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 15px 18px;
  border-radius: 16px;
  background: rgba(232, 99, 10, 0.16);
  border: 1px solid rgba(255, 214, 153, 0.28);
  border-left: 4px solid var(--gold-400);
  margin-bottom: 18px;
}

.abbot-quote__icon {
  color: var(--gold-300);
  flex-shrink: 0;
  margin-top: 2px;
}

.abbot-quote p {
  font-size: 0.92rem;
  font-weight: 500;
  color: #ffffff;
  line-height: 1.78;
}

.president-box {
  padding: 14px 18px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.045);
  border: 1px solid rgba(255, 214, 153, 0.18);
}

.president-box__label {
  display: block;
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--gold-300);
  margin-bottom: 3px;
}

.president-box strong {
  display: block;
  font-size: 0.96rem;
  color: #ffffff;
  margin-bottom: 4px;
}

.president-box p {
  font-size: 0.83rem;
  color: var(--text-secondary);
  line-height: 1.65;
}

/* Part 3: Official Appeal Letter & Land Support Card */
.appeal-card {
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: 28px;
  align-items: center;
  background:
    radial-gradient(circle at 12% 18%, rgba(247, 138, 30, 0.22) 0%, transparent 50%),
    var(--surface);
  border: 1px solid rgba(255, 214, 153, 0.28);
  border-radius: 26px;
  padding: 28px 30px;
  box-shadow: var(--shadow-md);
}

.appeal-head {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--gold-300);
  margin-bottom: 8px;
}

.appeal-head__icon {
  color: var(--gold-300);
}

.appeal-title {
  font-family: var(--font-heading);
  font-size: clamp(1.22rem, 2vw, 1.52rem);
  font-weight: 700;
  color: #ffffff;
  line-height: 1.45;
  margin-bottom: 10px;
}

.appeal-purpose {
  font-size: 0.94rem;
  color: var(--text-secondary);
  line-height: 1.8;
  margin-bottom: 20px;
}

.appeal-specs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-bottom: 22px;
}

.spec-item {
  padding: 12px 15px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 214, 153, 0.16);
}

.spec-label {
  display: block;
  font-size: 0.76rem;
  color: var(--text-muted);
  margin-bottom: 3px;
}

.spec-val {
  display: block;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--gold-300);
}

.appeal-contact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.appeal-addr {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.86rem;
  color: var(--text-secondary);
}

/* Official Letter Clickable Thumbnail */
.appeal-letter-thumb {
  position: relative;
  border-radius: 18px;
  overflow: hidden;
  border: 2px solid rgba(255, 214, 153, 0.32);
  background: #ffffff;
  padding: 0;
  cursor: pointer;
  box-shadow: 0 14px 36px rgba(10, 2, 0, 0.42);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease;
}

.appeal-letter-thumb:hover {
  transform: translateY(-4px) scale(1.02);
  border-color: var(--gold-300);
}

.appeal-letter-thumb img {
  width: 100%;
  height: auto;
  max-height: 360px;
  object-fit: cover;
  object-position: top center;
  display: block;
}

.thumb-badge {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 8px 12px;
  border-radius: 9999px;
  background: rgba(45, 11, 3, 0.88);
  border: 1px solid rgba(255, 214, 153, 0.42);
  color: #ffffff;
  font-size: 0.78rem;
  font-weight: 600;
  backdrop-filter: blur(8px);
}

/* Letter Lightbox Modal */
.letter-backdrop {
  position: fixed;
  inset: 0;
  z-index: 330;
  background: rgba(18, 4, 2, 0.9);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.letter-panel {
  position: relative;
  max-width: 760px;
  width: 100%;
  max-height: 92svh;
  overflow-y: auto;
  border-radius: 20px;
  background: #ffffff;
  box-shadow: var(--shadow-lg);
}

.letter-close {
  position: sticky;
  top: 12px;
  float: right;
  margin: 12px 12px -44px 0;
  z-index: 4;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.4);
  background: rgba(66, 16, 4, 0.85);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.2s ease;
}

.letter-close:hover {
  background: var(--robe-500);
  transform: scale(1.1) rotate(90deg);
}

.letter-full-img {
  width: 100%;
  height: auto;
  display: block;
}

.letter-fade-enter-active,
.letter-fade-leave-active {
  transition: opacity 0.24s ease;
}

.letter-fade-enter-from,
.letter-fade-leave-to {
  opacity: 0;
}

@media (max-width: 960px) {
  .history-grid,
  .abbot-showcase,
  .appeal-card {
    grid-template-columns: 1fr;
  }

  .abbot-media {
    min-height: 280px;
  }
}

@media (max-width: 600px) {
  .heritage-card__body,
  .era-card,
  .abbot-body,
  .appeal-card {
    padding: 20px 18px;
  }

  .stats-row,
  .appeal-specs {
    grid-template-columns: 1fr;
  }

  .appeal-contact .btn {
    width: 100%;
  }
}
</style>
