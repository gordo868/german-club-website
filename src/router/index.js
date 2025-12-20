import { createRouter, createWebHistory } from 'vue-router'
import Homepage from '@/views/Homepage.vue'
import Officers from '@/views/Officers.vue'
import AboutUs from '@/views/AboutUs.vue'
import ContactUs from '@/views/ContactUs.vue'
import Events from '@/views/Events.vue'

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
      path: '/officers',
      name: 'officers',
      component: Officers,
    },

    {
      path: '/events',
      name: 'events',
      component: Events,
    },

    {
      path: '/contact-us',
      name: 'contact-us',
      component: ContactUs,
    }
  ],
})

export default router
