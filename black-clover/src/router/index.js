import { createRouter, createWebHistory } from 'vue-router'

import InicioView from '@/views/InicioView.vue'
import HierarquiaView from '@/views/HierarquiaView.vue'
import PersonagensView from '@/views/PersonagensView.vue'
import GrimoriosView from '@/views/GrimoriosView.vue'
import MagiaView from '@/views/MagiaView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { 
      path: '/', 
      name: 'inicio', 
      component: InicioView 
    },
    { 
      path: '/hierarquia', 
      name: 'hierarquia', 
      component: HierarquiaView 
    },
    { 
      path: '/personagens', 
      name: 'personagens', 
      component: PersonagensView 
    },
    { 
      path: '/grimorios', 
      name: 'grimorios', 
      component: GrimoriosView 
    },
    { 
      path: '/magias', 
      name: 'magias', 
      component: MagiaView 
    }
  ]
})

export default router