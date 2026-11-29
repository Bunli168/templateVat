import { ref, computed } from 'vue'

const stored = typeof window !== 'undefined' ? window.localStorage.getItem('vat-locale') : null
const locale = ref(stored === 'en' ? 'en' : 'km')

if (typeof document !== 'undefined') {
  document.documentElement.lang = locale.value
}

export function useI18n() {
  const isEn = computed(() => locale.value === 'en')

  const setLocale = (next) => {
    locale.value = next === 'en' ? 'en' : 'km'
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('vat-locale', locale.value)
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale.value
    }
  }

  const toggleLocale = () => {
    setLocale(locale.value === 'km' ? 'en' : 'km')
  }

  const t = (kmText, enText) => (locale.value === 'en' && enText ? enText : kmText)

  return {
    locale,
    isEn,
    setLocale,
    toggleLocale,
    t,
  }
}
