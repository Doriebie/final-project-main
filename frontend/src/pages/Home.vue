<template>
  <div class="page-enter">
    <div style="display:flex;gap:12px;align-items:center">
      <input v-model="search" placeholder="Search products..." style="flex:1" />
      <select v-model="sort" style="width:180px">
        <option value="name">Name</option>
        <option value="price_low">Price: Low to High</option>
        <option value="price_high">Price: High to Low</option>
        <option value="top_sales">Top Sales</option>
      </select>
    </div>

    <div class="grid">
      <ProductCard v-for="p in filtered" :key="p.id" :product="p" @add="addToCart" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProductCard from '../components/ProductCard.vue'
import { useMainStore } from '../stores/mainStore'

const stores = useMainStore()
const search = ref('')
const sort = ref('name')

const filtered = computed(() => {
  let list = stores.products.filter(p => p.name.toLowerCase().includes(search.value.toLowerCase()))
  if (sort.value === 'price_low') list.sort((a, b) => a.price - b.price)
  if (sort.value === 'price_high') list.sort((a, b) => b.price - a.price)
  if (sort.value === 'top_sales') list.sort((a, b) => b.sold - a.sold)
  return list
})

function addToCart(p){
  if(!stores.user) return alert('Please login or register to buy.')
  stores.addToCart(p)
  alert('Added to cart')
}
</script>

<style scoped>
.page-enter {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInPage 0.6s ease forwards;
}

@keyframes fadeInPage {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
