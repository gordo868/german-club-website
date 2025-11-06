import { createRouter, createWebHistory } from 'vue-router'
import Homepage from '@/views/Homepage.vue'
import AboutUs from '@/views/AboutUs.vue'
import ContactUs from '@/views/ContactUs.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Homepage,
    },

    {
      path: '/about-us',
      name: 'about-us',
      component: AboutUs,
    },

    {
      path: '/contact-us',
      name: 'contact-us',
      component: ContactUs,
    }
  ],
})

export default router
