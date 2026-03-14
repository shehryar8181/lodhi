import { createRouter, createWebHistory } from 'vue-router'
import { defineAsyncComponent } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/about',
      name: 'about',
      component: defineAsyncComponent(() => import('../views/AboutView.vue')),
    },
  ],
})

router.beforeEach((to, from, next) => {
  if (from.name) {
    ScrollTrigger.getAll().forEach((t) => t.kill())
    gsap.killTweensOf('*')
  }
  next()
})

router.afterEach(() => {
  ScrollTrigger.refresh()
})

export default router
