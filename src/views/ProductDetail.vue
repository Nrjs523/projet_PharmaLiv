<template>
  <div class="product-detail">
    <router-link to="/" class="back-link">← Retour</router-link>

    <div v-if="product" class="container">
      <div class="detail-container">
        <div class="product-image-section">
          <img :src="product.image" :alt="product.name" class="main-image" />
        </div>

        <div class="product-details-section">
          <h1>{{ product.name }}</h1>
          <p class="category">{{ product.category }}</p>
          <p class="description">{{ product.description }}</p>

          <div class="price-section">
            <span class="price">{{ product.price }} DT</span>
          </div>

          <div class="quantity-section">
            <label>Quantité:</label>
            <div class="quantity-input">
              <button @click="decrement" :disabled="quantity <= 1">-</button>
              <input v-model.number="quantity" type="number" min="1" @input="normalizeQuantity" />
              <button @click="increment">+</button>
            </div>
          </div>

          <div class="actions">
            <button @click="addToCart" class="btn-add-to-cart">Ajouter au Panier</button>
          </div>

          <div class="info-section">
            <h3>Informations</h3>
            <ul>
              <li>✓ Livraison gratuite à partir de 50 DT</li>
              <li>✓ Produit 100% original</li>
              <li>✓ Retour facile dans les 14 jours</li>
              <li>✓ Support client 24/7</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="not-found">
      <p>Produit non trouvé</p>
      <router-link to="/" class="btn-primary">Retour à l'accueil</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { products as allProducts } from '../data/products.js'

const route = useRoute()
const router = useRouter()
const product = ref(null)
const quantity = ref(1)

onMounted(() => {
  const id = parseInt(route.params.id)
  product.value = allProducts.find((p) => p.id === id) || null
})

const normalizeQuantity = () => {
  if (!Number.isFinite(quantity.value) || quantity.value < 1) quantity.value = 1
  quantity.value = Math.floor(quantity.value)
}

const increment = () => {
  quantity.value = Math.max(1, (quantity.value || 0) + 1)
}
const decrement = () => {
  if (quantity.value > 1) quantity.value -= 1
}

const addToCart = () => {
  if (!product.value) return
  try {
    const user = JSON.parse(localStorage.getItem('user') || 'null')
    if (!user) {
      alert('Veuillez vous connecter pour ajouter au panier.')
      return
    }

    let cart = JSON.parse(localStorage.getItem('cart') || '[]')
    if (!Array.isArray(cart)) cart = []

    const existing = cart.find((item) => item.id === product.value.id)
    if (existing) {
      existing.quantity = (existing.quantity || 0) + (quantity.value || 1)
    } else {
      cart.push({ ...product.value, quantity: quantity.value || 1 })
    }
    localStorage.setItem('cart', JSON.stringify(cart))

    // si tu veux informer parent (dashboard/app) : émettre un event
    // dans un SFC route-view tu peux $emit via router-view - on a utilisé dans ProductCard l'event 'cart-updated'
    // ici on déclenche aussi un event sur window pour compatibilité simple :
    window.dispatchEvent(new CustomEvent('cart-updated'))

    alert(`${quantity.value}x ${product.value.name} ajouté(s) au panier !`)
    quantity.value = 1
    router.push('/cart')
  } catch (e) {
    console.error(e)
    alert("Impossible d'ajouter au panier pour le moment.")
  }
}

const addToWishlist = () => {
  if (!product.value) return
  try {
    let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]')
    if (!Array.isArray(wishlist)) wishlist = []
    if (!wishlist.find((item) => item.id === product.value.id)) {
      wishlist.push(product.value)
      localStorage.setItem('wishlist', JSON.stringify(wishlist))
      alert('Produit ajouté aux favoris!')
    } else {
      alert('Produit déjà dans les favoris!')
    }
  } catch (e) {
    console.error(e)
    alert("Impossible d'ajouter aux favoris pour le moment.")
  }
}
</script>

<style scoped>
.product-detail {
  min-height: 80vh;
  padding: 40px 20px;
  background: linear-gradient(135deg, #cf93ba 0%, #cf93ba 100%);
}
.container {
  max-width: 1000px;
  margin: 0 auto;
}
.back-link {
  display: inline-block;
  margin-bottom: 20px;
  color: #d833c8;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
}
.back-link:hover {
  text-decoration: underline;
}
.detail-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}
.product-image-section {
  display: flex;
  align-items: center;
  justify-content: center;
}
.main-image {
  width: 100%;
  max-width: 400px;
  border-radius: 8px;
}
.product-details-section h1 {
  font-size: 32px;
  margin: 0 0 10px 0;
  color: #333;
}
.category {
  color: #d833c8;
  font-weight: 600;
  font-size: 14px;
  margin: 0 0 15px 0;
}
.description {
  color: #666;
  line-height: 1.6;
  margin: 0 0 20px 0;
}
.price-section {
  margin: 30px 0;
}
.price {
  font-size: 36px;
  font-weight: 700;
  color: #d833c8;
}
.quantity-section {
  margin: 30px 0;
}
.quantity-section label {
  display: block;
  margin-bottom: 10px;
  font-weight: 600;
  color: #333;
}
.quantity-input {
  display: flex;
  gap: 10px;
  align-items: center;
  width: fit-content;
}
.quantity-input button {
  width: 40px;
  height: 40px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 18px;
  font-weight: 700;
  color: #d833c8;
  transition: all 0.3s;
}
.quantity-input input {
  width: 60px;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 6px;
  text-align: center;
  font-size: 16px;
}
.actions {
  display: flex;
  gap: 15px;
  margin: 30px 0;
}
.btn-add-to-cart {
  flex: 1;
  padding: 15px 30px;
  background: #d833c8;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s;
}
.btn-add-to-cart:hover {
  background: #d833c8;
  transform: scale(1.05);
}
.btn-wishlist {
  padding: 15px 30px;
  background: white;
  border: 2px solid #ffc0cb;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}
.btn-wishlist:hover {
  background: #ffe6f0;
}
.info-section {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}
.info-section h3 {
  margin-bottom: 15px;
  color: #333;
}
.info-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.info-section li {
  padding: 8px 0;
  color: #666;
}
.not-found {
  text-align: center;
  padding: 60px 20px;
}
.not-found p {
  font-size: 24px;
  margin-bottom: 20px;
  color: #666;
}
@media (max-width: 768px) {
  .detail-container {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 20px;
  }
  .product-details-section h1 {
    font-size: 24px;
  }
  .actions {
    flex-direction: column;
  }
}
</style>
