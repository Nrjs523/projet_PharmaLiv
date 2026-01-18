<template>
  <div class="cart-page">
    <h1>Votre Panier</h1>

    <div v-if="cart.length > 0" class="cart-container">
      <div class="cart-items">
        <div v-for="item in cart" :key="item.id" class="cart-item">
          <img :src="item.image" :alt="item.name" class="item-image" />
          <div class="item-info">
            <h3>{{ item.name }}</h3>
            <p class="item-category">{{ item.category }}</p>
          </div>
          <div class="item-quantity">
            <button @click="updateQuantity(item.id, item.quantity - 1)">-</button>
            <input
              v-model.number="item.quantity"
              @change="updateQuantityInput(item.id, item.quantity)"
              type="number"
              min="1"
            />
            <button @click="updateQuantity(item.id, item.quantity + 1)">+</button>
          </div>
          <div class="item-price">
            <!-- calcul total-->
            <span>{{ (item.price * item.quantity).toFixed(2) }} DT</span>
          </div>
          <button @click="removeFromCart(item.id)" class="btn-remove">🗑️</button>
        </div>
      </div>

      <div class="cart-summary">
        <h2>Résumé de la Commande</h2>
        <div class="summary-row">
          <span>Sous-total:</span>
          <!--arrondit le nombre à 2 chiffres après la virgule-->
          <span>{{ subtotal.toFixed(2) }} DT</span>
        </div>
        <div class="summary-row">
          <span>Livraison:</span>
          <span :class="{ free: subtotal >= 50 }">{{ deliveryFee.toFixed(2) }} DT</span>
        </div>
        <div v-if="subtotal >= 50" class="discount-note">✓ Livraison gratuite!</div>
        <div class="summary-row total">
          <span>Total:</span>
          <span>{{ total.toFixed(2) }} DT</span>
        </div>
        <button @click="checkout" class="btn-checkout">Procéder au Paiement</button>
        <router-link to="/" class="btn-continue">Continuer les Achats</router-link>
      </div>
    </div>

    <div v-else class="empty-cart">
      <p>Votre panier est vide</p>
      <router-link to="/" class="btn-primary">Continuer les Achats</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const cart = ref([])

const subtotal = computed(() => {
  try {
    return cart.value.reduce(
      (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0),
      0
    )
  } catch {
    return 0
  }
})

const deliveryFee = computed(() => {
  return subtotal.value >= 50 ? 0 : 5
})

const total = computed(() => {
  return subtotal.value + deliveryFee.value
})

const saveCart = () => {
  try {
    localStorage.setItem('cart', JSON.stringify(cart.value))
  } catch (e) {
    console.error('Impossible de sauvegarder le panier', e)
  }
}

const updateQuantity = (id, newQuantity) => {
  newQuantity = Number(newQuantity)
  if (Number.isNaN(newQuantity) || newQuantity < 1) {
    removeFromCart(id)
    return
  }
  const item = cart.value.find((i) => i.id === id)
  if (item) {
    item.quantity = Math.floor(newQuantity)
    saveCart()
  }
}

const updateQuantityInput = (id, newQuantity) => {
  newQuantity = Number(newQuantity)
  if (Number.isNaN(newQuantity) || newQuantity < 1) {
    updateQuantity(id, 1)
  } else {
    updateQuantity(id, Math.floor(newQuantity))
  }
}

const removeFromCart = (id) => {
  cart.value = cart.value.filter((item) => item.id !== id)
  saveCart()
}

const checkout = () => {
  try {
    if (JSON.parse(localStorage.getItem('user') || 'null')) {
      const orders = JSON.parse(localStorage.getItem('orders') || '[]')
      const newOrder = {
        id: Date.now(),
        date: new Date().toLocaleDateString('fr-FR'),
        total: total.value,
        items: cart.value,
      }
      orders.push(newOrder)
      localStorage.setItem('orders', JSON.stringify(orders))

      alert('Commande passée avec succès!')
      localStorage.setItem('cart', '[]')
      cart.value = []
      router.push('/')
    } else {
      alert('Veuillez vous connecter avant de passer une commande')
      router.push('/login')
    }
  } catch (e) {
    console.error(e)
    alert('Erreur lors du paiement.')
  }
}

onMounted(() => {
  try {
    const stored = JSON.parse(localStorage.getItem('cart') || '[]')
    cart.value = Array.isArray(stored) ? stored : []
  } catch {
    cart.value = []
  }
})
</script>

<style scoped>
.cart-page {
  min-height: 80vh;
  padding: 40px 20px;
  background: linear-gradient(135deg, #f5f7fa 0%, #f0f3f7 100%);
  max-width: 1200px;
  margin: 0 auto;
}
.cart-page h1 {
  font-size: 32px;
  margin-bottom: 30px;
  color: #333;
}
.cart-container {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 30px;
}
.cart-items {
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.cart-item {
  display: flex;
  align-items: center;
  gap: 15px;
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}
.item-image {
  width: 80px;
  height: 80px;
  border-radius: 6px;
  object-fit: cover;
}
.item-info {
  flex: 1;
}
.item-info h3 {
  margin: 0 0 5px 0;
  color: #333;
  font-size: 16px;
}
.item-category {
  margin: 0;
  color: #d833c8;
  font-size: 12px;
  font-weight: 600;
}
.item-quantity {
  display: flex;
  gap: 5px;
  align-items: center;
}
.item-quantity button {
  width: 30px;
  height: 30px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 700;
  color: #d833c8;
}
.item-quantity input {
  width: 60px;
  text-align: center;
  border: 1px solid #ddd;
  border-radius: 4px;
  padding: 5px;
}
.item-price {
  min-width: 80px;
  text-align: right;
  font-weight: 700;
  color: #d833c8;
}
.btn-remove {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}
.btn-remove:hover {
  transform: scale(1.2);
}
.cart-summary {
  background: white;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  height: fit-content;
  position: sticky;
  top: 100px;
}
.cart-summary h2 {
  margin-top: 0;
  color: #333;
  font-size: 20px;
  margin-bottom: 20px;
}
.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  color: #666;
}
.summary-row.total {
  border-top: 2px solid #eee;
  padding-top: 15px;
  margin-top: 15px;
  font-weight: 700;
  font-size: 18px;
  color: #d833c8;
}
.summary-row .free {
  color: #d833c8;
  font-weight: 600;
}
.discount-note {
  color: #d833c8;
  font-weight: 600;
  padding: 10px;
  background: #f0fdf4;
  border-radius: 6px;
  margin: 10px 0;
  text-align: center;
  font-size: 12px;
}
.btn-checkout {
  width: 100%;
  padding: 15px;
  background: #d833c8;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  margin-top: 20px;
  transition: all 0.3s;
}
.btn-checkout:hover {
  background: #d833c8;
  transform: scale(1.02);
}
.btn-continue {
  display: block;
  text-align: center;
  color: #d833c8;
  text-decoration: none;
  margin-top: 10px;
  font-weight: 600;
  transition: all 0.3s;
}
.btn-continue:hover {
  text-decoration: underline;
}
.empty-cart {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 8px;
}
.empty-cart p {
  font-size: 24px;
  color: #666;
  margin-bottom: 20px;
}
@media (max-width: 768px) {
  .cart-container {
    grid-template-columns: 1fr;
  }
  .cart-summary {
    position: relative;
    top: 0;
  }
  .cart-item {
    flex-wrap: wrap;
  }
  .item-quantity {
    order: 4;
    flex-basis: 100%;
    margin-top: 10px;
  }
}
</style>
