import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'ទំព័រដើម — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា' },
  },
  {
    path: '/history',
    name: 'history',
    component: () => import('../views/HistoryPage.vue'),
    meta: { title: 'ប្រវត្តិវត្ត និងព្រះចៅអធិការ — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា' },
  },
  {
    path: '/dhamma',
    name: 'dhamma',
    component: () => import('../views/DhammaPage.vue'),
    meta: { title: 'ការប្រតិបត្តិធម៌ — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា' },
  },
  {
    path: '/environment',
    name: 'environment',
    component: () => import('../views/EnvironmentPage.vue'),
    meta: { title: 'បរិស្ថាន និងប្លង់ 3D — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា' },
  },
  {
    path: '/festivals',
    name: 'festivals',
    component: () => import('../views/FestivalsPage.vue'),
    meta: { title: 'កម្មវិធីបុណ្យ — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា' },
  },
  {
    path: '/gallery',
    name: 'gallery',
    component: () => import('../views/GalleryPage.vue'),
    meta: { title: 'កម្រងរូបភាព — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា' },
  },
  {
    path: '/donate',
    name: 'donate',
    component: () => import('../views/DonatePage.vue'),
    meta: { title: 'ឧបត្ថម្ភកសាងវត្ត — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('../views/ContactPage.vue'),
    meta: { title: 'ទំនាក់ទំនង — វត្តមហាសង្ឃាធិបតី អាយអូវ៉ា' },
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

router.afterEach((to) => {
  if (to.meta?.title) {
    document.title = to.meta.title
  }
})

export default router
