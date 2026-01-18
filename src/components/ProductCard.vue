<template>
  <div class="product-card">
    <img :src="product.image" :alt="product.name" class="product-image" @click="openDetails" />

    <h3 class="product-name" @click="openDetails">
      {{ product.name }}
    </h3>

    <p class="product-price">{{ product.price }} DT</p>

    <div class="product-actions">
      <button class="btn-details" @click="openDetails">Voir Détails</button>

      <button class="btn-add" @click="onAddToCart">Ajouter au Panier</button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['cart-updated', 'view-details'])

const router = useRouter()

// Fonction qui vérifie si l'utilisateur est connecté puis ajoute au localStorage
// Fonction déclenchée lorsqu’un utilisateur clique sur “Ajouter au panier”
const onAddToCart = () => {
  try {
    // Récupère l'utilisateur depuis le localStorage
    // JSON.parse transforme la chaîne stockée en objet JavaScript
    const user = JSON.parse(localStorage.getItem('user') || 'null')

    // Si aucun utilisateur n'est connecté, on affiche un message et on arrête la fonction
    if (!user) {
      alert('Veuillez vous connecter pour ajouter au panier.')
      return
    }

    // Récupère le panier depuis le localStorage
    // Si aucun panier n'existe, on initialise un tableau vide []
    let cart = JSON.parse(localStorage.getItem('cart') || '[]')

    // Sécurité : s'assurer que cart est bien un tableau
    if (!Array.isArray(cart)) cart = []

    // Vérifie si le produit existe déjà dans le panier
    const existing = cart.find((i) => i.id === props.product.id)

    if (existing) {
      // Si le produit existe, on augmente sa quantité de 1
      existing.quantity = (existing.quantity || 0) + 1
    } else {
      // Sinon, on ajoute le produit avec une quantité initiale de 1
      cart.push({ ...props.product, quantity: 1 })
    }

    // Sauvegarde le panier mis à jour dans le localStorage
    localStorage.setItem('cart', JSON.stringify(cart))

    // Prévenir le composant parent que le panier a été mis à jour
    emit('cart-updated')

    // Message de confirmation
    alert(`${props.product.name} ajouté au panier avec succès !`)
  } catch (e) {
    // En cas d'erreur, l'afficher dans la console et prévenir l'utilisateur
    console.error('Erreur ajout panier:', e)
    alert("Impossible d'ajouter au panier pour le moment.")
  }
}
</script>

<style scoped>
.product-card {
  background: white;
  padding: 15px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: 0.3s;
}
.product-card:hover {
  transform: translateY(-5px);
}
.product-image {
  width: 100%;
  height: auto;
  max-height: 220px; /* limite pour garder la carte jolie */
  object-fit: contain; /* ne coupe pas et n’étire pas l’image */
  background: #fff; /* ajoute un fond propre autour */
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #e5e5e5;
  cursor: pointer;
  display: block;
  margin: 0 auto;
  image-rendering: auto;
}

.product-name {
  font-size: 18px;
  margin: 10px 0;
  color: #333;
  cursor: pointer;
}
.product-price {
  color: #d833c8;
  font-weight: bold;
  margin-bottom: 15px;
}
.product-actions {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
.btn-details {
  flex: 1;
  background: #eee;
  border: none;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
}
.btn-add {
  flex: 1;
  background: #d833c8;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 8px;
  cursor: pointer;
}
.btn-add:hover {
  background: #d833c8;
}
</style>
