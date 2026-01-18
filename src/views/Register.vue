<template>
  <div class="auth-page">
    <div class="auth-box">
      <h2>Créer un compte</h2>

      <form @submit.prevent="registerUser">
        <label>Nom complet</label>
        <input v-model="name" class="input" required />

        <label>Email</label>
        <input v-model="email" type="email" class="input" required />

        <label>Numéro téléphone</label>
        <input v-model="phone" class="input" required />

        <label>Âge</label>
        <input v-model="age" type="number" class="input" required />

        <label>Mot de passe</label>
        <input v-model="password" type="password" class="input" required />

        <label>Confirmer le mot de passe</label>
        <input v-model="confirm" type="password" class="input" required />
        <label>Adresse</label>
        <input v-model="address" class="input" required />

        <label>Photo (URL)</label>
        <input v-model="photo" class="input" placeholder="https://..." required />

        <button class="btn">Créer le compte</button>
      </form>

      <p class="switch-text">
        Déjà inscrit ?
        <router-link to="/login">Connexion</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const address = ref('')
const photo = ref('')

const name = ref('')
const email = ref('')
const phone = ref('')
const age = ref('')
const password = ref('')
const confirm = ref('')
//defineEmits → pour envoyer un événement au parent (user-updated)
const emit = defineEmits(['user-updated'])
const router = useRouter()

const registerUser = () => {
  if (password.value !== confirm.value) {
    alert('Les mots de passe ne correspondent pas')
    return
  }

  const newUser = {
    id: Date.now(),
    name: name.value,
    email: email.value,
    phone: phone.value,
    age: age.value,
    address: address.value,
    photo: photo.value,
  }

  localStorage.setItem('user', JSON.stringify(newUser))
  emit('user-updated', newUser)

  alert('Compte créé !')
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
  width: 380px;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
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
  padding: 11px;
  background: #640640;
  color: white;
  border-radius: 6px;
  font-weight: bold;
}
.switch-text {
  margin-top: 15px;
  text-align: center;
}
</style>
