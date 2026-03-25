import { createRouter, createWebHistory } from 'vue-router'
import Head from '@/views/Head.vue'
import Home from '@/views/Home.vue'
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Home,
      children: [
        {
          path: '/musichall',
          name: 'musichall',
          component: () => import('../views/MusicHall.vue'),
        },
        {
          path: '/player',
          name: 'player',
          component: () => import('../views/Player.vue'),
        },
        {
          path: '/musicList',
          name: 'musicList',
          component: () => import('../views/MusicList.vue'),
        },
        {
          path: '/login',
          name: 'login',
          component: () => import('../views/Login.vue'),
        },

        {
          path: '/search',
          name: 'search',
          component: () => import('../views/Search.vue'),
        },
        {
          path: '/mymusic',
          name: 'mymusic',
          component: () => import('../views/MyMusic.vue'),
        },
      ]
    },

  ],
})

export default router
