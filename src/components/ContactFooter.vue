<script setup>
import { RouterLink } from 'vue-router'
import { MapPin, Phone, Mail, Clock } from 'lucide-vue-next'
import { pagodaInfo, navLinks } from '../data/pagodaData'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
</script>

<template>
  <footer id="contact" class="footer">
    <div class="container">
      <!-- Clean 3-Column Modern Footer Grid -->
      <div class="footer-grid">
        <!-- Col 1: Brand & Essence -->
        <div class="footer-col footer-col--brand">
          <div class="brand-lockup">
            <span class="brand-icon" aria-hidden="true">
              <img src="/images/wat-logo.png" alt="" class="brand-logo" width="56" height="56" />
            </span>
            <div>
              <strong class="brand-title">{{ pagodaInfo.name }}</strong>
              <span class="brand-en">{{ pagodaInfo.englishName }}</span>
            </div>
          </div>

          <p class="brand-about">
            {{ pagodaInfo.tagline }}
          </p>

          <div class="social-pills">
            <a href="#contact" class="social-pill">Facebook</a>
            <a href="#contact" class="social-pill">Telegram</a>
            <a href="#contact" class="social-pill">YouTube</a>
          </div>
        </div>

        <!-- Col 2: Location & Contact Details -->
        <div class="footer-col">
          <h3 class="col-heading">ទីតាំង និងទំនាក់ទំនង</h3>
          <ul class="info-list">
            <li>
              <MapPin :size="17" class="info-icon" />
              <span>{{ pagodaInfo.address }}</span>
            </li>
            <li>
              <Phone :size="17" class="info-icon" />
              <span>{{ pagodaInfo.phone }}</span>
            </li>
            <li>
              <Mail :size="17" class="info-icon" />
              <span>{{ pagodaInfo.email }}</span>
            </li>
            <li>
              <Clock :size="17" class="info-icon" />
              <span>{{ pagodaInfo.openHours }}</span>
            </li>
          </ul>
        </div>

        <!-- Col 3: Quick Navigation & Chanting Times -->
        <div class="footer-col">
          <h3 class="col-heading">{{ t('ម៉ឺនុយរហ័ស', 'Quick Links') }}</h3>
          <nav class="quick-links" aria-label="តំណភ្ជាប់ផ្នែកខាងក្រោម">
            <RouterLink v-for="link in navLinks" :key="link.id" :to="link.to">
              {{ t(link.label, link.labelEn) }}
            </RouterLink>
            <RouterLink to="/donate">
              {{ t('ឧបត្ថម្ភកសាងវត្ត', 'Donate') }}
            </RouterLink>
          </nav>

          <div class="chanting-mini">
            <span class="chanting-mini__label">ម៉ោងសូត្រមន្តប្រចាំថ្ងៃ</span>
            <p>ព្រឹក ០៥:០០ • ល្ងាច ០៦:៣០ • ថ្ងៃសីល ៤ ដង/ខែ</p>
          </div>
        </div>
      </div>

      <!-- Minimalist Bottom Bar -->
      <div class="footer-bottom">
        <p class="footer-copy">
          © {{ new Date().getFullYear() }} {{ pagodaInfo.name }} — រក្សាសិទ្ធិគ្រប់យ៉ាង។
        </p>
        <span class="footer-motto">សីល • សមាធិ • បញ្ញា</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  position: relative;
  background:
    radial-gradient(circle at 12% 10%, rgba(247, 138, 30, 0.24) 0%, transparent 46%),
    linear-gradient(165deg, #521404 0%, #3d0f03 100%);
  color: var(--text-on-dark);
  padding-top: 76px;
  padding-bottom: 34px;
}

.footer::before {
  content: '';
  position: absolute;
  top: 0;
  left: 6%;
  right: 6%;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 214, 153, 0.22) 18%,
    rgba(247, 146, 38, 0.72) 50%,
    rgba(255, 214, 153, 0.22) 82%,
    transparent 100%
  );
  pointer-events: none;
}

.footer::after {
  content: '';
  position: absolute;
  top: -5px;
  left: 50%;
  width: 10px;
  height: 10px;
  transform: translateX(-50%) rotate(45deg);
  background: #f79226;
  border: 2px solid #4b1204;
  box-shadow: 0 0 14px rgba(247, 146, 38, 0.8);
  pointer-events: none;
}

/* 3-Column Footer Grid */
.footer-grid {
  display: grid;
  grid-template-columns: 1.3fr 1.15fr 1fr;
  gap: 44px;
  padding-bottom: 48px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.brand-lockup {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.brand-icon {
  width: 56px;
  height: 56px;
  border-radius: 0;
  background: transparent;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.brand-logo {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
  filter: drop-shadow(0 3px 10px rgba(0, 0, 0, 0.45));
}

.brand-title {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.2rem;
  color: #ffffff;
  line-height: 1.25;
}

.brand-en {
  display: block;
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--gold-300);
}

.brand-about {
  font-size: 0.92rem;
  color: rgba(255, 240, 228, 0.76);
  line-height: 1.85;
  margin-bottom: 22px;
  max-width: 360px;
}

.social-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.social-pill {
  padding: 6px 14px;
  border-radius: 9999px;
  font-size: 0.82rem;
  font-weight: 500;
  color: rgba(255, 244, 235, 0.88);
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.social-pill:hover {
  background: rgba(232, 99, 10, 0.26);
  border-color: rgba(247, 138, 30, 0.5);
  color: #ffffff;
}

.col-heading {
  font-family: var(--font-heading);
  font-size: 1.02rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 18px;
}

.info-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.info-list li {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  font-size: 0.92rem;
  color: rgba(255, 240, 228, 0.82);
  line-height: 1.7;
}

.info-icon {
  color: var(--gold-400);
  flex-shrink: 0;
  margin-top: 4px;
}

.quick-links {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px 16px;
  margin-bottom: 22px;
}

.quick-links a {
  font-size: 0.92rem;
  color: rgba(255, 240, 228, 0.78);
  transition: color 0.2s ease, transform 0.2s ease;
}

.quick-links a:hover {
  color: var(--gold-300);
  transform: translateX(3px);
}

.chanting-mini {
  padding: 14px 16px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.09);
}

.chanting-mini__label {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--gold-300);
  margin-bottom: 4px;
}

.chanting-mini p {
  font-size: 0.86rem;
  color: rgba(255, 244, 235, 0.88);
}

/* Bottom Bar */
.footer-bottom {
  padding-top: 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.footer-copy {
  font-size: 0.84rem;
  color: rgba(255, 240, 228, 0.6);
}

.footer-motto {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--gold-300);
  letter-spacing: 0.04em;
}

@media (max-width: 920px) {
  .footer {
    padding-top: 56px;
    padding-bottom: 84px;
  }

  .footer-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
}
</style>
