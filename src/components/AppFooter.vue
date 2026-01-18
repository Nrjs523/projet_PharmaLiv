<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-section">
        <h3>Contact</h3>
        <p>📞 +216 55 123 456</p>
        <p>📧 pharmacie.contact@gmail.com</p>
        <p>📍 Tunis, Tunisie</p>
      </div>

      <div class="footer-section">
        <h3>Pages</h3>
        <ul>
          <li><router-link to="/">Accueil</router-link></li>
          <li><router-link to="/about">À propos</router-link></li>
          <li><router-link to="/contact">Contact</router-link></li>
        </ul>
      </div>

      <div class="footer-section">
        <h3>Réseaux Sociaux</h3>
        <p>
          <a href="https://facebook.com" target="_blank" rel="noopener">Facebook</a>
          <a href="https://instagram.com" target="_blank" rel="noopener">Instagram</a>
        </p>
      </div>

      <div class="footer-section">
        <h3>À propos</h3>
        <p>Livraison rapide et fiable de médicaments à domicile</p>
      </div>
    </div>

    <div class="footer-bottom">© 2025 PharmaLiv — Tous droits réservés</div>
  </footer>
</template>

<style scoped>
.footer {
  background: linear-gradient(135deg, #d833c8 0%, #00a3d4 100%);
  color: white;
  padding: 40px 20px 20px;
  margin-top: 60px;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
  max-width: 1200px;
  margin: 0 auto 20px;
}

.footer-section h3 {
  margin-bottom: 15px;
  color: white;
  font-weight: 700;
}

.footer-section ul {
  list-style: none;
  padding: 0;
}

.footer-section p {
  margin: 8px 0;
  line-height: 1.6;
}

.footer-section a {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  transition: all 0.3s;
}

.footer-section a:hover {
  color: white;
  text-decoration: underline;
}

.footer-section li {
  margin: 8px 0;
}

.footer-bottom {
  text-align: center;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 15px;
  font-size: 14px;
}

@media (max-width: 768px) {
  .footer {
    padding: 30px 20px 15px;
  }

  .footer-content {
    gap: 20px;
  }
}
</style>
