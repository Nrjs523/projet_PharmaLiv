<template>
  <div id="app" class="app-container">
    <HeaderNav :user-name="userName" :cart-count="cartCount" @logout="handleLogout" />

    <main class="main-content">
      <router-view
        :key="$route.fullPath"
        @cart-updated="updateCartCount"
        @user-updated="updateUser"
      />
    </main>

    <AppFooter />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, provide } from 'vue'
import { useRouter } from 'vue-router'

import HeaderNav from './components/HeaderNav.vue'
import AppFooter from './components/AppFooter.vue'

const user = ref(null)
const cart = ref([])
const router = useRouter()

const userName = computed(() => (user.value ? user.value.name : '')) //Si l’utilisateur connecté, n’affichiw esmou, sinon vide.

const cartCount = computed(() => cart.value.reduce((sum, item) => sum + (item.quantity || 1), 0)) //Calcul ch7al f-cart total (si quantity mawjoud, n’estimalha, sinon 1).

const updateCartCount = () => {
  cart.value = JSON.parse(localStorage.getItem('cart') || '[]') //N’update le panier depuis localStorage.
}

const updateUser = (data) => {
  //N’update l’utilisateur et synchronisation m3a localStorage.
  user.value = data
  if (data) localStorage.setItem('user', JSON.stringify(data))
  else localStorage.removeItem('user')
}

const handleLogout = () => {
  user.value = null
  localStorage.removeItem('user')
  router.push('/')
}

onMounted(() => {
  //Ki l’utilisateur ouvre la page
  //supprime les données mta3 l’utilisateur w retour page d’accueil.
  const stored = localStorage.getItem('user')
  if (stored) user.value = JSON.parse(stored)

  updateCartCount()

  window.addEventListener('cart-updated', updateCartCount)
})

onUnmounted(() => {
  //Ki l’utilisateur quitte la page
  window.removeEventListener('cart-updated', updateCartCount)
})
//N’partagi les données user w cart m3a les composants enfants
provide('user', user)
provide('cart', cart)
</script>

<style scoped>
.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}
.main-content {
  flex: 1;
}
</style>
