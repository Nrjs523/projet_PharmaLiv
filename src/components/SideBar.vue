<template>
  <aside>
    <h3>Catégories</h3>

    <button @click="visible = !visible">
      {{ visible ? 'Cacher' : 'Afficher' }}
    </button>

    <ul v-show="visible">
      <li v-for="(cat, index) in categories" :key="index">
        {{ cat }}
      </li>
    </ul>
  </aside>
</template>

<script setup>
import { ref } from 'vue'

const visible = ref(true)

const categories = ref(['Informatique', 'Smartphones', 'Accessoires', 'Montres connectées'])
</script>

<style scoped>
aside {
  border: 1px solid #ccc;
  padding: 10px;
  width: 200px;
}
</style>
