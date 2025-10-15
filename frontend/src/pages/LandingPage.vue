<template>
  <section class="page-enter">
    <div class="hero">
      <div class="left">
        <h1>Welcome to Alastria Marketplace</h1>
        <p>Shop Smart. Sell Fast. A modern marketplace for small businesses and savvy buyers.</p>
        <div style="margin-top:18px;display:flex;gap:12px">
          <router-link to="/home" class="btn">Start Shopping</router-link>
          <router-link to="/register" class="btn btn-ghost">Sell with Us</router-link>
        </div>
      </div>
      <div class="right" style="width:360px">
        <img
          src="/src/assets/product-placeholder.svg"
          style="width:100%;border-radius:12px;box-shadow:0 12px 30px rgba(11,13,25,0.08)"
        />
      </div>
    </div>

    <h3 style="margin-top:18px">Top Picks</h3>
    <div class="grid">
      <ProductCard v-for="p in products" :key="p.id" :product="p" @add="addToCart" />
    </div>
  </section>
</template>

<script setup>
import ProductCard from '../components/ProductCard.vue'
import { useMainStore } from '../stores/mainStore'
const stores = useMainStore()
const products = stores.products

function addToCart(p){
  if(!stores.user) return alert('Please login or register to buy.')
  stores.addToCart(p)
  alert('Added to cart')
}
</script>

<style scoped>
.page-enter {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease forwards;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
