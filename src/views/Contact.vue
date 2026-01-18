<template>
  <div class="contact-page">
    <section class="contact-hero">
      <h1>Nous Contacter</h1>
      <p>Avez-vous des questions? Nous sommes là pour vous aider</p>
    </section>

    <div class="contact-container">
      <div class="contact-form-section">
        <h2>Envoyez-nous un Message</h2>
        <form @submit.prevent="sendMessage">
          <div class="form-group">
            <label>Nom Complet</label>
            <input v-model="form.name" type="text" placeholder="Votre nom" required />
          </div>

          <div class="form-group">
            <label>Email</label>
            <input v-model="form.email" type="email" placeholder="Votre email" required />
          </div>

          <div class="form-group">
            <label>Sujet</label>
            <input v-model="form.subject" type="text" placeholder="Sujet du message" required />
          </div>

          <div class="form-group">
            <label>Message</label>
            <textarea
              v-model="form.message"
              placeholder="Votre message..."
              rows="5"
              required
            ></textarea>
          </div>

          <button type="submit" class="btn-submit">Envoyer</button>
        </form>
      </div>

      <div class="contact-info-section">
        <h2>Nos Coordonnées</h2>

        <div class="info-block">
          <h3>📞 Téléphone</h3>
          <p>+216 55 123 456</p>
          <p>Disponible de 9h à 18h</p>
        </div>

        <div class="info-block">
          <h3>📧 Email</h3>
          <p>pharmacie.contact@gmail.com</p>
          <p>Nous répondons dans les 2 heures</p>
        </div>

        <div class="info-block">
          <h3>📍 Adresse</h3>
          <p>Tunis, Tunisie</p>
          <p>Zone industrielle</p>
        </div>

        <div class="info-block">
          <h3>🕐 Horaires</h3>
          <p>Lundi - Vendredi: 9h - 18h</p>
          <p>Samedi: 10h - 16h</p>
          <p>Dimanche: Fermé</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: '',
})

const sendMessage = () => {
  if (!form.value.name || !form.value.email || !form.value.subject || !form.value.message) {
    alert('Veuillez remplir tous les champs!')
    return
  }

  console.log('Message envoyé:', form.value)
  alert('Merci! Votre message a été envoyé avec succès. Nous vous répondrons bientôt.')

  form.value = { name: '', email: '', subject: '', message: '' }
}
</script>

<style scoped>
.contact-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #f0f3f7 100%);
}
.contact-hero {
  background: linear-gradient(135deg, #d833c8 0%, #00a3d4 100%);
  color: white;
  padding: 60px 20px;
  text-align: center;
}
.contact-hero h1 {
  font-size: 40px;
  margin: 0 0 10px 0;
  font-weight: 700;
}
.contact-hero p {
  font-size: 16px;
  margin: 0;
  opacity: 0.95;
}
.contact-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  max-width: 1000px;
  margin: 0 auto;
  padding: 60px 20px;
}
.contact-form-section,
.contact-info-section {
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}
h2 {
  color: #333;
  font-size: 24px;
  margin-top: 0;
  margin-bottom: 25px;
}
.form-group {
  margin-bottom: 20px;
}
.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #333;
}
.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  box-sizing: border-box;
  font-family: inherit;
  transition: all 0.3s;
}
.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #d833c8;
  box-shadow: 0 0 0 3px rgba(0, 184, 148, 0.1);
}
.btn-submit {
  width: 100%;
  padding: 12px;
  background: #d833c8;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}
.btn-submit:hover {
  background: #d833c8;
  transform: scale(1.02);
}
.info-block {
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}
.info-block:last-child {
  border-bottom: none;
  margin-bottom: 0;
}
.info-block h3 {
  color: #333;
  margin: 0 0 10px 0;
  font-size: 18px;
}
.info-block p {
  color: #666;
  margin: 5px 0;
  line-height: 1.6;
}
@media (max-width: 768px) {
  .contact-container {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 40px 20px;
  }
  .contact-hero h1 {
    font-size: 28px;
  }
}
</style>
