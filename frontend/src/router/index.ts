import { createRouter, createWebHashHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import KukaConstructionPage from '@/pages/KukaConstructionPage.vue'
import SemanticNavigationProjectPage from '@/pages/SemanticNavigationProjectPage.vue'

if ('scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual'
}

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
    },
    {
      path: '/research/kuka-construction',
      name: 'kuka-construction',
      component: KukaConstructionPage,
    },
    {
      path: '/research/semantic-navigation',
      name: 'semantic-navigation-project',
      component: SemanticNavigationProjectPage,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        top: 80,
        behavior: 'smooth',
      }
    }

    if (savedPosition) {
      return savedPosition
    }

    return {
      top: 0,
      left: 0,
      behavior: 'auto',
    }
  },
})

export default router
