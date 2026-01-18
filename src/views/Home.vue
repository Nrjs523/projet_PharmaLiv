<template>
  <div class="home">
    <!-- Hero Section
    @keyup.enter :: recherche quand l’utilisateur appuie sur “Entrée
    selectCategory(category) → sélectionne la catégorie et réinitialise la recherche.
    :class  ::: Cela permet de déterminer quelles classes CSS appliquer dynamiquement en fonction d’une condition ou d’une expression JavaScript
    -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title" v-text="heroTitle"></h1>
        <p class="hero-subtitle" v-text="heroSubtitle"></p>
        <div class="hero-search">
          <input
            v-model="searchQuery"
            type="text"
            :placeholder="searchPlaceholder"
            @keyup.enter="doSearch"
          />
          <button @click="doSearch" class="btn-primary">Rechercher</button>
        </div>
      </div>
    </section>

    <!-- Promo Banner -->
    <section v-if="showPromo" class="promo-banner">
      <div class="promo-content">
        <h2 v-html="promoTitle"></h2>
        <p v-text="promoText"></p>
      </div>
    </section>

    <!-- Categories -->
    <section class="categories">
      <h2 v-text="categoriesTitle"></h2>
      <div class="category-grid">
        <button
          v-for="category in categories"
          :key="category.id"
          @click="selectCategory(category)"
          :class="{
            active: selectedCategoryId === category.id,
            'category-btn': true,
          }"
        >
          {{ category.name }}
        </button>
      </div>
    </section>

    <!-- Products -->
    <section class="products-section">
      <!--Titre dynamique selon catégorie sélectionnée-->
      <h2 v-text="currentCategoryTitle"></h2>

      <!-- Recherche active -->
      <div v-if="searchQuery" class="search-info">
        <p>
          Résultats pour : <strong>"{{ searchQuery }}"</strong>
        </p>
        <button @click="clearSearch" class="clear-search-btn">✕ Effacer la recherche</button>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <p>Chargement des produits...</p>
      </div>

      <div v-else>
        <!-- Statistiques :: nombre de produits filtrés + options de tri.-->
        <div v-if="filteredProducts.length > 0" class="products-stats">
          <p>
            {{ filteredProducts.length }} produit{{
              filteredProducts.length > 1 ? 's' : ''
            }}
            trouvé{{ filteredProducts.length > 1 ? 's' : '' }}
          </p>
          <div class="sort-options">
            <select v-model="sortOption" @change="sortProducts" class="sort-select">
              <option value="default">Trier par :</option>
              <option value="name-asc">Nom (A-Z)</option>
              <option value="name-desc">Nom (Z-A)</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>

        <div v-if="filteredProducts.length > 0" class="products-grid">
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
            @add-to-cart="handleAddToCart"
          />
        </div>

        <div v-if="filteredProducts.length === 0" class="no-products">
          <div class="no-products-icon">🔍</div>
          <h3 v-text="noProductsMessage"></h3>
          <p v-if="searchQuery" class="suggestions">
            Essayez avec d'autres mots-clés ou parcourez nos catégories
          </p>
          <div v-if="searchQuery" class="suggested-categories">
            <button
              v-for="category in categories"
              :key="category.id"
              @click="selectCategory(category)"
              class="suggested-category"
            >
              {{ category.name }}
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import ProductCard from '../components/ProductCard.vue'

const router = useRouter()

// État réactif
const searchQuery = ref('')
const selectedCategoryId = ref(null)
const loading = ref(true)
const products = ref([])
const sortOption = ref('default')

// Données statiques
const heroTitle = 'Vos Médicaments à Domicile'
const heroSubtitle = 'Livraison rapide et fiable dans toute la Tunisie'
const searchPlaceholder = 'Rechercher un médicament...'
const categoriesTitle = 'Parcourir par Catégorie'
const showPromo = true
const promoTitle = '🎉 Livraison Gratuite'
const promoText = 'Pour les commandes supérieures à 50 DT'

const categories = ref([
  { id: null, name: 'Tous' },
  { id: 1, name: 'Vitamines' },
  { id: 2, name: 'Antalgiques' },
  { id: 3, name: 'Antibiotiques' },
  { id: 4, name: 'Dermato' },
  { id: 5, name: 'Pédiatrie' },
])

// Computed properties
const currentCategoryTitle = computed(() => {
  if (!selectedCategoryId.value) return 'Tous les Produits'
  const category = categories.value.find((cat) => cat.id === selectedCategoryId.value)
  return category ? category.name : 'Tous les Produits'
})

const baseProducts = computed(() => {
  let base = products.value

  // Filtrer par catégorie
  if (selectedCategoryId.value) {
    base = base.filter((p) => p.categoryId === selectedCategoryId.value)
  }

  // Filtrer par recherche
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    base = base.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        (p.tags && p.tags.some((tag) => tag.toLowerCase().includes(query)))
    )
  }

  return base
})

const filteredProducts = computed(() => {
  let sorted = [...baseProducts.value]

  // Trier les produits
  switch (sortOption.value) {
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name))
      break
    case 'name-desc':
      sorted.sort((a, b) => b.name.localeCompare(a.name))
      break
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price)
      break
    default:
      // Par défaut : par popularité ou ID
      break
  }

  return sorted
})

const noProductsMessage = computed(() => {
  if (searchQuery.value) {
    return `Aucun produit trouvé pour "${searchQuery.value}"`
  }
  return selectedCategoryId.value
    ? `Aucun produit disponible dans la catégorie "${currentCategoryTitle.value}"`
    : 'Aucun produit disponible'
})

// Méthodes
const selectCategory = (category) => {
  selectedCategoryId.value = category.id
  searchQuery.value = '' // Réinitialiser la recherche quand on change de catégorie
  scrollToProducts()
}

const doSearch = () => {
  if (searchQuery.value.trim()) {
    selectedCategoryId.value = null // Désélectionner la catégorie quand on recherche
    scrollToProducts()
  }
}

const clearSearch = () => {
  searchQuery.value = ''
}

const scrollToProducts = () => {
  const productsSection = document.querySelector('.products-section')
  if (productsSection) {
    productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

const sortProducts = () => {
  // Le tri est géré dans le computed filteredProducts
}

const handleAddToCart = (product) => {
  // Émettre l'événement vers le parent
  const event = new CustomEvent('cart-updated')
  window.dispatchEvent(event)

  // Notification
  showNotification('Produit ajouté au panier !')
}

const showNotification = (message) => {
  const notification = document.createElement('div')
  notification.className = 'notification'
  notification.textContent = message
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #4CAF50;
    color: white;
    padding: 15px 20px;
    border-radius: 5px;
    z-index: 9999;
    animation: slideIn 0.3s ease;
  `
  document.body.appendChild(notification)

  setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease'
    setTimeout(() => notification.remove(), 300)
  }, 2000)
}

const goToProduct = (productId) => {
  router.push(`/product/${productId}`)
}

// Simulation de chargement de données
onMounted(async () => {
  try {
    loading.value = true

    // Simuler un appel API
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Données de produits avec catégories
    products.value = [
      {
        id: 1,
        name: 'Vitamine C 1000mg',
        categoryId: 1,
        price: 12.99,
        description: "Renforce l'immunité, antioxydant puissant",
        image:
          'https://www.parashop.tn/image/cache/catalog/produits/vitavea/vitavea-acerola-1000-mg-vitamine-c-24-comprimes-a-croquer-620x620.jpg.webp',
        tags: ['vitamines', 'immunité', 'antioxydant'],
      },
      {
        id: 2,
        name: 'Vitamine D3',
        categoryId: 1,
        price: 15.5,
        description: 'Essentielle pour la santé osseuse',
        image: 'https://paraland.tn/5214-thickbox_default/vital-vitamine-d3-gelule.jpg',
        tags: ['vitamines', 'os', 'santé'],
      },
      {
        id: 3,
        name: 'Doliprane 1000mg',
        categoryId: 2,
        price: 8.5,
        description: 'Antalgique et antipyrétique',
        image: 'https://www.pharma-medicaments.com/wp-content/uploads/2022/05/3400941631245.jpg',
        tags: ['douleur', 'fièvre', 'antalgique'],
      },
      {
        id: 4,
        name: 'Ibuprofène 400mg',
        categoryId: 2,
        price: 9.75,
        description: 'Anti-inflammatoire non stéroïdien',
        image:
          'https://www.pharma-gdd.com/media/cache/resolve/product_show/766961747275732d69627570726f66656e652d3430306d672d31322d636f6d7072696d65732d6661636568a21cc8.jpg',
        tags: ['douleur', 'inflammation', 'anti-inflammatoire'],
      },
      {
        id: 5,
        name: 'Amoxicilline 500mg',
        categoryId: 3,
        price: 22.99,
        description: 'Antibiotique à large spectre',
        image:
          'https://cdn.pim.mesoigner.fr/mesoigner/d904d84a753bc4b46ba9098b18043b1a/mesoigner-thumbnail-1000-1000-inset/712/954/amoxicilline-biogaran-500-mg-gelule.webp',
        tags: ['antibiotique', 'infection', 'bactérie'],
      },
      {
        id: 6,
        name: 'Crème hydratante',
        categoryId: 4,
        price: 14.99,
        description: 'Pour peaux sèches et sensibles',
        image: 'https://pharma-shop.tn/16017/cerave-creme-hydratante-visage-pns-52-ml.jpg',
        tags: ['dermato', 'peau', 'hydratation'],
      },
      {
        id: 7,
        name: 'Sirop pédiatrique',
        categoryId: 5,
        price: 18.5,
        description: 'Toux et refroidissements',
        image:
          'https://parafendri.tn/6833-large_default/naturalium-pectoralinn-sirop-bebe-100ml.webp',
        tags: ['pédiatrie', 'toux', 'enfants'],
      },
      {
        id: 8,
        name: 'Complexe multivitaminé',
        categoryId: 1,
        price: 29.99,
        description: 'Toutes les vitamines essentielles',
        image:
          'https://static.ticimax.cloud/cdn-cgi/image/width=-,quality=85/31032/uploads/urunresimleri/buyuk/nutraxin-multivitamin-kadin-60-tabletm-0-c811.png',
        tags: ['vitamines', 'énergie', 'complément'],
      },
    ]
  } catch (error) {
    console.error('Erreur lors du chargement des produits:', error)
    // Données de secours
    products.value = [
      {
        id: 1,
        name: 'Vitamine C 1000mg',
        categoryId: 1,
        price: 12.99,
        description: "Renforce l'immunité",
        image: 'https://via.placeholder.com/300x200?text=Vitamine+C',
      },
      {
        id: 2,
        name: 'Doliprane 1000mg',
        categoryId: 2,
        price: 8.5,
        description: 'Soulage la douleur',
        image: 'https://via.placeholder.com/300x200?text=Doliprane',
      },
    ]
  } finally {
    loading.value = false
  }
})

// Définir les événements
const emit = defineEmits(['cart-updated'])
</script>

<style scoped>
.home {
  min-height: 100vh;
}

/* Hero Section */
.hero {
  background: linear-gradient(135deg, #a15b7f 0%, #00a3d4 100%);
  color: white;
  padding: 80px 20px;
  text-align: center;
}

.hero-content {
  max-width: 700px;
  margin: 0 auto;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 10px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.hero-subtitle {
  font-size: 18px;
  margin-bottom: 30px;
  opacity: 0.95;
}

.hero-search {
  display: flex;
  gap: 10px;
  max-width: 500px;
  margin: 0 auto;
}

.hero-search input {
  flex: 1;
  padding: 12px 16px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
  transition: all 0.3s;
}

.hero-search input:focus {
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.3);
}

/* Promo Banner */
.promo-banner {
  background: linear-gradient(135deg, #fff9e6 0%, #ffe6f2 100%);
  border-left: 5px solid #ff69b4;
  padding: 20px 30px;
  margin: 30px auto;
  border-radius: 12px;
  max-width: 1200px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.promo-banner h2 {
  color: #ff1493;
  margin: 0;
  font-size: 24px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.promo-banner p {
  color: #666;
  margin: 5px 0 0 0;
  font-size: 16px;
}

/* Categories */
.categories {
  padding: 40px 20px;
  text-align: center;
  max-width: 1200px;
  margin: 0 auto;
}

.categories h2 {
  font-size: 28px;
  margin-bottom: 30px;
  color: #333;
}

.category-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  max-width: 900px;
  margin: 0 auto;
}

.category-btn {
  padding: 12px 24px;
  background: white;
  border: 2px solid #e1e5e9;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  color: #333;
  transition: all 0.3s;
  font-size: 14px;
}

.category-btn:hover {
  background: #f8f9ff;
  border-color: #a15b7f;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(161, 91, 127, 0.2);
}

.category-btn.active {
  background: linear-gradient(135deg, #a15b7f 0%, #ff69b4 100%);
  color: white;
  border-color: transparent;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(161, 91, 127, 0.3);
}

/* Products Section */
.products-section {
  padding: 40px 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.products-section h2 {
  font-size: 28px;
  margin-bottom: 20px;
  color: #333;
  text-align: center;
}

/* Search Info */
.search-info {
  background: #f8f9ff;
  padding: 15px 20px;
  border-radius: 10px;
  margin-bottom: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.search-info p {
  margin: 0;
  color: #333;
  font-size: 16px;
}

.clear-search-btn {
  background: none;
  border: 1px solid #dc3545;
  color: #dc3545;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
}

.clear-search-btn:hover {
  background: #dc3545;
  color: white;
}

/* Products Stats */
.products-stats {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding: 15px 0;
  border-bottom: 1px solid #e1e5e9;
}

.products-stats p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

.sort-options {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sort-select {
  padding: 8px 12px;
  border: 2px solid #e1e5e9;
  border-radius: 6px;
  background: white;
  color: #333;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.sort-select:focus {
  outline: none;
  border-color: #a15b7f;
}

/* Products Grid */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
  margin-top: 20px;
}

/* Loading */
.loading {
  text-align: center;
  padding: 60px 20px;
  color: #666;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #a15b7f;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 20px;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* No Products */
.no-products {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin: 20px 0;
}

.no-products-icon {
  font-size: 60px;
  margin-bottom: 20px;
  color: #a15b7f;
  opacity: 0.5;
}

.no-products h3 {
  font-size: 24px;
  color: #333;
  margin-bottom: 15px;
}

.no-products .suggestions {
  color: #666;
  margin-bottom: 25px;
  font-size: 16px;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}

.suggested-categories {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-top: 20px;
}

.suggested-category {
  padding: 8px 16px;
  background: #f8f9ff;
  border: 1px solid #e1e5e9;
  border-radius: 20px;
  cursor: pointer;
  color: #333;
  font-size: 14px;
  transition: all 0.3s;
}

.suggested-category:hover {
  background: #a15b7f;
  color: white;
  border-color: #a15b7f;
}

/* Buttons */
.btn-primary {
  background: white;
  color: #b800a6;
  border: none;
  padding: 12px 30px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 16px;
  transition: all 0.3s;
  white-space: nowrap;
}

.btn-primary:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* Responsive */
@media (max-width: 768px) {
  .hero {
    padding: 60px 20px;
  }

  .hero-title {
    font-size: 32px;
  }

  .hero-search {
    flex-direction: column;
  }

  .hero-search input,
  .btn-primary {
    width: 100%;
  }

  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
  }

  .products-stats {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }

  .search-info {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .clear-search-btn {
    align-self: flex-end;
  }
}

@media (max-width: 480px) {
  .hero-title {
    font-size: 28px;
  }

  .hero-subtitle {
    font-size: 16px;
  }

  .categories h2,
  .products-section h2 {
    font-size: 24px;
  }

  .category-grid {
    gap: 8px;
  }

  .category-btn {
    padding: 10px 16px;
    font-size: 13px;
  }

  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<style>
/* Styles globaux pour les animations */
@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slideOut {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}
</style>
