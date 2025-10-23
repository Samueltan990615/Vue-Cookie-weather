import { createRouter, createWebHistory } from 'vue-router'

import Home from '../AnotherVue/Home.vue'
import About from '../AnotherVue/About.vue'
import Store from '../AnotherVue/Store.vue'
import Weather from '../AnotherVue/Weather.vue'
import Contract from '../AnotherVue/Contract.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/about', component: About },
  { path: '/store', component: Store },
  { path: '/weather', component: Weather },
  { path: '/contract', component: Contract },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
