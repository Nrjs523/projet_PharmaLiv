import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Dashboard from '../views/Dashboard.vue'
import Cart from '../views/Cart.vue'
import About from '../views/About.vue'
import Contact from '../views/Contact.vue'
import ProductDetail from '../views/ProductDetail.vue'
import Advice from '../views/Advice.vue'

const routes = [
  { path: '/', component: Home },

  { path: '/login', component: Login },
  { path: '/register', component: Register },

  { path: '/dashboard', component: Dashboard },

  { path: '/product/:id', component: ProductDetail },

  { path: '/cart', component: Cart },
  { path: '/about', component: About },
  { path: '/contact', component: Contact },
  { path: '/advice', component: Advice },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
