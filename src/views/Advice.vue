<template>
  <div class="advice-page">
    <h1>💡 Conseils Santé & Bien-être</h1>
    <p class="intro">
      Retrouvez ici des recommandations simples, pratiques et validées pour améliorer votre santé au
      quotidien. Ces conseils ne remplacent pas l’avis d’un médecin.
    </p>

    <div class="advice-list">
      <!-- Nutrition -->
      <div class="advice-card">
        <h3>🥗 Conseils Nutrition</h3>
        <ul>
          <li>Mangez au moins 5 fruits et légumes par jour.</li>
          <li>Limitez le sucre, les boissons gazeuses et les pâtisseries.</li>
          <li>Privilégiez les céréales complètes et les aliments riches en fibres.</li>
          <li>Évitez les fast-foods et les repas trop gras.</li>
        </ul>
      </div>

      <!-- Hydratation -->
      <div class="advice-card">
        <h3>💧 Hydratation</h3>
        <ul>
          <li>Buvez 1.5 à 2 litres d'eau par jour.</li>
          <li>Hydratez-vous davantage en été ou lors d'un effort physique.</li>
          <li>Évitez les boissons trop sucrées ou trop caféinées.</li>
        </ul>
      </div>

      <!-- Activité Physique -->
      <div class="advice-card">
        <h3>🚶 Activité Physique</h3>
        <ul>
          <li>Marchez au moins 30 minutes par jour.</li>
          <li>Évitez de rester assis plus de 2 heures sans bouger.</li>
          <li>Faites des étirements réguliers pour réduire les douleurs.</li>
        </ul>
      </div>

      <!-- Sommeil -->
      <div class="advice-card">
        <h3>😴 Sommeil & Récupération</h3>
        <ul>
          <li>Dormez entre 7 et 8 heures par nuit.</li>
          <li>Évitez les écrans 1 heure avant de dormir.</li>
          <li>Gardez une chambre calme, sombre et fraîche.</li>
        </ul>
      </div>

      <!-- Stress -->
      <div class="advice-card">
        <h3>🧘 Gestion du Stress</h3>
        <ul>
          <li>Pratiquez 5 minutes de respiration profonde chaque jour.</li>
          <li>Faites des pauses régulières pendant le travail.</li>
          <li>Marchez ou faites du sport pour évacuer le stress.</li>
        </ul>
      </div>

      <!-- Santé : Hypertension -->
      <div class="advice-card">
        <h3>🫀 Conseils pour Hypertension</h3>
        <ul>
          <li>Réduisez le sel dans vos repas.</li>
          <li>Évitez le stress et pratiquez la relaxation.</li>
          <li>Mesurez régulièrement votre tension.</li>
          <li>Arrêtez le tabac et limitez l’alcool.</li>
        </ul>
      </div>

      <!-- Santé : Diabète -->
      <div class="advice-card">
        <h3>🩸 Conseils pour Diabète</h3>
        <ul>
          <li>Privilégiez les aliments à faible index glycémique.</li>
          <li>Évitez les boissons gazeuses sucrées.</li>
          <li>Pratiquez une activité physique régulière.</li>
          <li>Contrôlez votre glycémie selon les recommandations du médecin.</li>
        </ul>
      </div>

      <!-- Rhume & Grippe -->
      <div class="advice-card">
        <h3>🤧 Rhume & Grippe</h3>
        <ul>
          <li>Buvez beaucoup d'eau et des tisanes chaudes.</li>
          <li>Utilisez un spray nasal à l'eau de mer.</li>
          <li>Dormez suffisamment pour booster votre immunité.</li>
          <li>Consultez un médecin en cas de fièvre persistante.</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.advice-page {
  padding: 40px;
}
.intro {
  text-align: center;
  margin-bottom: 25px;
  font-size: 18px;
}
.advice-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 22px;
}
.advice-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  border-left: 5px solid #d833c8;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}
.advice-card h3 {
  margin-bottom: 10px;
  color: #d833c8;
}
.advice-card ul {
  margin-left: 15px;
}
.advice-card ul li {
  margin-bottom: 8px;
  line-height: 1.4;
}
</style>
