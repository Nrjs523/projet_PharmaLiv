import { reactive } from 'vue'

export const store = reactive({
  cart: [], // { id, name, price, qte }
  user: { connected: false, name: '', email: '' },
  search: '',
})

// Ajoute au panier
export function addToCart(product) {
  const found = store.cart.find((p) => p.id === product.id)

  if (found) found.qte++
  else store.cart.push({ ...product, qte: 1 })
}

// Supprime du panier
export function removeFromCart(id) {
  const index = store.cart.findIndex((p) => p.id === id)
  if (index !== -1) store.cart.splice(index, 1)
}
