import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const SITE_URL = 'https://template-vat.vercel.app'
const DEFAULT_DESCRIPTION =
  'វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា (Watt Mahasanghadhipati Iowa / Wat Mahasanghadhipati) — Khmer Theravada Buddhist monastery in Sioux City, IA (5900 Sioux River Rd, Sioux City, IA 51109).'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      title: 'វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា — Watt Mahasanghadhipati Iowa (Wat Mahasanghadhipati)',
      description:
        'វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា — Khmer Theravada Buddhist Monastery in Sioux City, Iowa (Watt Mahasanghadhipati / Wat Mahasanghadhipati Iowa). Dhamma practice, 3D grounds, annual Khmer Buddhist festivals & 10.71-acre new temple land appeal.',
    },
  },
  {
    path: '/history',
    name: 'history',
    component: () => import('../views/HistoryPage.vue'),
    meta: {
      title: 'ប្រវត្តិវត្ត & History — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា | Watt Mahasanghadhipati Iowa',
      description:
        'ប្រវត្តិវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា និងព្រះគ្រូចៅអធិការ ភិក្ខុ ភូរិវឌ្ឍោ ហូ ចន្ទារ៉ាវុធ — History, Founding Abbot Chandaravoth Hou, leadership & land appeal of Watt Mahasanghadhipati Iowa.',
    },
  },
  {
    path: '/dhamma',
    name: 'dhamma',
    component: () => import('../views/DhammaPage.vue'),
    meta: {
      title: 'ការប្រតិបត្តិធម៌ & Dhamma Practice — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា | Watt Mahasanghadhipati Iowa',
      description:
        'កម្មវិធីសមាធិវិបស្សនា សូត្រមន្តព្រឹក-ល្ងាច និងសិក្សាព្រះធម៌ — Daily Vipassana meditation, morning/evening chanting, precepts, and Dhamma study at Watt Mahasanghadhipati Iowa.',
    },
  },
  {
    path: '/environment',
    name: 'environment',
    component: () => import('../views/EnvironmentPage.vue'),
    meta: {
      title: 'បរិស្ថានវត្ត & 3D Grounds — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា | Watt Mahasanghadhipati Iowa',
      description:
        'ទស្សនាប្លង់មេ 3D 360° ព្រះវិហារ សាលាធម្មសភា និងស្រះឈូក — Interactive 3D masterplan tour of the 10.71-acre sanctuary at Watt Mahasanghadhipati Iowa.',
    },
  },
  {
    path: '/festivals',
    name: 'festivals',
    component: () => import('../views/FestivalsPage.vue'),
    meta: {
      title: 'កម្មវិធីបុណ្យ & Festivals — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា | Watt Mahasanghadhipati Iowa',
      description:
        'ប្រតិទិនពិធីបុណ្យព្រះពុទ្ធសាសនា៖ វិសាខបូជា មាឃបូជា កឋិនទាន ចូលឆ្នាំថ្មី ចូលព្រះវស្សា ភ្ជុំបិណ្ឌ — Annual Khmer Buddhist festivals & monthly Uposatha holy days at Watt Mahasanghadhipati Iowa.',
    },
  },
  {
    path: '/calendar',
    name: 'calendar',
    component: () => import('../views/CalendarPage.vue'),
    meta: {
      title: 'ប្រតិទិនខ្មែរ ២០២៧ & Calendar — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា | Watt Mahasanghadhipati Iowa',
      description:
        'ប្រតិទិន ចន្ទគតិ-សុរិយគតិ ឆ្នាំ ២០២៧ ព.ស. ២៥៧០–២៥៧១ — Official 2027 Khmer Buddhist Lunar-Solar Calendar, Uposatha holy days, Maha Sangkran Year of the Goat & annual festival dates at Watt Mahasanghadhipati Iowa.',
    },
  },
  {
    path: '/gallery',
    name: 'gallery',
    component: () => import('../views/GalleryPage.vue'),
    meta: {
      title: 'កម្រងរូបភាព & Gallery — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា | Watt Mahasanghadhipati Iowa',
      description:
        'កម្រងរូបភាពសកម្មភាពវត្ត និងសប្បុរសជនចូលរួមកសាងដីវត្តថ្មី — Community photo albums, ceremonies & new temple land contributors at Watt Mahasanghadhipati Iowa.',
    },
  },
  {
    path: '/donate',
    name: 'donate',
    component: () => import('../views/DonatePage.vue'),
    meta: {
      title: 'ឧបត្ថម្ភកសាងវត្ត & Donate — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា | Watt Mahasanghadhipati Iowa',
      description:
        'ចូលរួមឧបត្ថម្ភបង់ដីវត្តថ្មី 10.71 acres ($50/m²) — Sponsor new monastery land ($50 per sq. meter toward $360,000 goal) & view donor honor roll for Watt Mahasanghadhipati Iowa.',
    },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/ContactPage.vue'),
    meta: {
      title: 'ទំនាក់ទំនង & Contact — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា | Watt Mahasanghadhipati Iowa',
      description:
        'ទំនាក់ទំនង និងផែនទីវត្តមហាសង្ឃាធិបតី អាយអូវ៉ា — Directions, hours & contact for Watt Mahasanghadhipati Iowa: 5900 Sioux River Rd, Sioux City, IA 51109, Tel (507) 251-2360.',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  },
})

const setMetaTag = (selector, attr, value) => {
  const el = document.head.querySelector(selector)
  if (el && value) el.setAttribute(attr, value)
}

router.afterEach((to) => {
  const pageTitle = to.meta?.title || routes[0].meta.title
  const pageDesc = to.meta?.description || DEFAULT_DESCRIPTION
  const canonicalUrl = `${SITE_URL}${to.path === '/' ? '/' : to.path}`

  document.title = pageTitle
  setMetaTag('meta[name="description"]', 'content', pageDesc)
  setMetaTag('link[rel="canonical"]', 'href', canonicalUrl)
  setMetaTag('link[rel="alternate"][hreflang="km"]', 'href', canonicalUrl)
  setMetaTag('link[rel="alternate"][hreflang="en"]', 'href', canonicalUrl)
  setMetaTag('link[rel="alternate"][hreflang="x-default"]', 'href', canonicalUrl)
  setMetaTag('meta[property="og:title"]', 'content', pageTitle)
  setMetaTag('meta[property="og:description"]', 'content', pageDesc)
  setMetaTag('meta[property="og:url"]', 'content', canonicalUrl)
  setMetaTag('meta[name="twitter:title"]', 'content', pageTitle)
  setMetaTag('meta[name="twitter:description"]', 'content', pageDesc)
})

export default router
