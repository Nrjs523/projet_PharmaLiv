<template>
  <div class="about-page">
    <section class="about-hero">
      <h1>À Propos de PharmaLiv</h1>
      <p>Votre partenaire de santé de confiance</p>
    </section>

    <section class="about-content">
      <div class="content-block">
        <h2>Notre Mission</h2>
        <p>
          PharmaLiv s'engage à offrir des services pharmaceutiques de qualité supérieure, en livrant
          vos médicaments et produits de santé directement à votre domicile, rapidement et en toute
          sécurité.
        </p>
      </div>

      <div class="features-grid">
        <div class="feature">
          <span class="icon">🚚</span>
          <h3>Livraison Rapide</h3>
          <p>Livraison garantie en 24-48 heures</p>
        </div>
        <div class="feature">
          <span class="icon">💯</span>
          <h3>100% Authentique</h3>
          <p>Tous nos produits sont certifiés et authentiques</p>
        </div>
        <div class="feature">
          <span class="icon">🛡️</span>
          <h3>Confidentiel</h3>
          <p>Vos données sont sécurisées et confidentielles</p>
        </div>
        <div class="feature">
          <span class="icon">⭐</span>
          <h3>Support 24/7</h3>
          <p>Notre équipe est disponible pour vous aider</p>
        </div>
      </div>

      <div class="content-block">
        <h2>Pourquoi Nous Choisir?</h2>
        <ul class="benefits-list">
          <li>✓ Sélection large de médicaments et produits de santé</li>
          <li>✓ Livraison gratuite pour les commandes supérieures à 50 DT</li>
          <li>✓ Paiement sécurisé et flexible</li>
          <li>✓ Retour facile dans les 14 jours</li>
          <li>✓ Pharmaciens disponibles pour consultation</li>
          <li>✓ Service client réactif et professionnel</li>
        </ul>
      </div>
    </section>
  </div>
</template>

<style scoped>
.about-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #fafaf5 0%, #f0f3f7 100%);
}
.about-hero {
  background: linear-gradient(135deg, #d78cd0 0%, #d78cd0 100%);
  color: white;
  padding: 80px 20px;
  text-align: center;
}
.about-hero h1 {
  font-size: 48px;
  margin: 0 0 10px 0;
  font-weight: 700;
}
.about-hero p {
  font-size: 18px;
  margin: 0;
  opacity: 0.95;
}
.about-content {
  max-width: 1000px;
  margin: 0 auto;
  padding: 60px 20px;
}
.content-block {
  background: white;
  padding: 40px;
  border-radius: 12px;
  margin-bottom: 40px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}
.content-block h2 {
  color: #333;
  font-size: 28px;
  margin-top: 0;
  margin-bottom: 15px;
}
.content-block p {
  color: #666;
  line-height: 1.8;
  margin: 0;
}
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}
.feature {
  background: white;
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s;
}
.feature:hover {
  transform: translateY(-5px);
}
.feature .icon {
  font-size: 48px;
  display: block;
  margin-bottom: 15px;
}
.feature h3 {
  color: #333;
  margin: 0 0 10px 0;
  font-size: 18px;
}
.feature p {
  color: #666;
  margin: 0;
  font-size: 14px;
}
.benefits-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.benefits-list li {
  padding: 12px 0;
  color: #666;
  border-bottom: 1px solid #eee;
  font-size: 16px;
  line-height: 1.6;
}
.benefits-list li:last-child {
  border-bottom: none;
}
@media (max-width: 768px) {
  .about-hero h1 {
    font-size: 32px;
  }
  .content-block {
    padding: 25px;
  }
}
</style>
