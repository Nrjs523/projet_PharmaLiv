<template>
  <div class="auth-page">
    <div class="auth-box">
      <h2>Connexion</h2>

      <form @submit.prevent="loginUser">
        <label>Email</label>
        <input v-model="email" type="email" class="input" required />

        <label>Mot de passe</label>
        <input v-model="password" type="password" class="input" required />

        <button class="btn">Se connecter</button>
      </form>

      <p class="switch-text">
        Pas de compte ?
        <router-link to="/register">Créer un compte</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const emit = defineEmits(['user-updated'])
const router = useRouter()

const loginUser = () => {
  if (!email.value || !password.value) {
    alert('Veuillez remplir tous les champs')
    return
  }

  const user = {
    name: email.value.split('@')[0],
    email: email.value,
    age: 22,
    phone: '55 000 000',
  }

  localStorage.setItem('user', JSON.stringify(user))
  emit('user-updated', user)

  alert('Bienvenue !')
  router.push('/dashboard')
}
</script>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
  padding-top: 60px;
}
.auth-box {
  background: white;
  padding: 30px;
  width: 350px;
  border-radius: 12px;
  box-shadow: 0 4px 20px #1805751a;
}
.input {
  width: 100%;
  padding: 10px;
  margin-bottom: 18px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
.btn {
  width: 100%;
  padding: 10px;
  background: #841744;
  color: white;
  border-radius: 6px;
  font-weight: bold;
}
.switch-text {
  margin-top: 15px;
  text-align: center;
}
</style>
