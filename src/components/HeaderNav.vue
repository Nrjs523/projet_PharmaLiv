<template>
  <nav class="navbar">
    <div class="navbar-container">
      <router-link to="/" class="logo">💊 PharmaLiv</router-link>

      <ul class="nav-menu">
        <li><router-link class="nav-link" to="/">Accueil</router-link></li>
        <li><router-link class="nav-link" to="/about">À propos</router-link></li>
        <li><router-link class="nav-link" to="/contact">Contact</router-link></li>
        <li><router-link class="nav-link" to="/advice">Conseils Santé</router-link></li>

        <li>
          <router-link class="nav-link cart" to="/cart"> 🛒 Panier </router-link>
        </li>

        <li v-if="!isLoggedIn">
          <router-link class="nav-btn" to="/login">Connexion</router-link>
        </li>

        <li v-if="!isLoggedIn">
          <router-link class="nav-btn secondary" to="/register">Inscription</router-link>
        </li>

        <li v-if="isLoggedIn" class="dropdown">
          <button class="profile-btn">{{ userName }}</button>
          <div class="dropdown-menu">
            <router-link class="nav-btn secondary" to="/dashboard">Mon Profil</router-link>
            <button @click="logout" class="nav-btn secondary">Déconnexion</button>
          </div>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  userName: String,
  cartCount: Number,
})

const emit = defineEmits(['logout'])

const isLoggedIn = computed(() => !!props.userName)

const logout = () => emit('logout')
</script>

<style scoped>
.navbar {
  background: #e47db9;
  padding: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
.navbar-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logo {
  font-size: 26px;
  color: white;
  font-weight: bold;
}

.nav-menu {
  display: flex;
  gap: 18px;
  list-style: none;
  align-items: center;
}

.nav-link {
  color: white;
  font-size: 16px;
  padding: 6px 10px;
  border-radius: 6px;
  transition: 0.3s;
}
.nav-link:hover {
  background: rgba(255, 255, 255, 0.25);
}

.nav-btn {
  background: white;
  padding: 8px 14px;
  border-radius: 8px;
  font-weight: bold;
  color: #d833c8;
}
.nav-btn.secondary {
  background: #ba10a9;
  color: white;
}

.profile-btn {
  background: #ffffff;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  color: #d833c8;
  font-weight: bold;
}

.dropdown {
  position: relative;
}
.dropdown-menu {
  position: absolute;
  right: 0;
  top: 45px;
  background: white;
  padding: 10px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 150px;
}
.dropdown-menu a,
.dropdown-menu button {
  padding: 6px;
  border-radius: 6px;
  text-align: left;
}
.dropdown-menu button {
  cursor: pointer;
}
</style>
