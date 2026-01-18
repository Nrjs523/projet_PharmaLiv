<template>
  <div class="dash-page">
    <div class="dash-box">
      <h1>Mon Profil</h1>

      <div v-if="user">
        <!-- Image de profil -->
        <img :src="user.photo" alt="Photo de profil" class="profile-img" />

        <div class="info">
          <p><b>Nom :</b> {{ user.name }}</p>
          <p><b>Email :</b> {{ user.email }}</p>
          <p><b>Âge :</b> {{ user.age }}</p>
          <p><b>Téléphone :</b> {{ user.phone }}</p>
          <p><b>Adresse :</b> {{ user.address }}</p>
        </div>
      </div>

      <div v-else>
        <p>Veuillez vous connecter.</p>
        <router-link to="/login">Connexion</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const user = ref(null)

onMounted(() => {
  user.value = JSON.parse(localStorage.getItem('user') || 'null')
})
</script>

<style scoped>
.dash-page {
  display: flex;
  justify-content: center;
  margin-top: 40px;
}

.dash-box {
  background: white;
  padding: 30px;
  width: 420px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.1);
}

.profile-img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 15px;
  border: 3px solid #d833c8;
}

.info p {
  text-align: left;
  margin-bottom: 10px;
  font-size: 16px;
}
</style>
