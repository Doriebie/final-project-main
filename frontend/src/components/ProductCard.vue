<template>
  <div class="card">
    <img :src="product.image" alt="product" />
    <h4>{{ product.name }}</h4>
    <div class="meta">
      <div>\${{ product.price.toFixed(2) }}</div>
      <div>{{ product.sold }} sold</div>
    </div>
    <div style="margin-top:10px;display:flex;gap:8px">
      <button class="btn-ghost" @click="$emit('view', product)">View</button>
      <button class="btn" @click="$emit('add', product)">Add to Cart</button>
    </div>
  </div>
</template>

<script setup>
defineProps({ product: Object })
</script>
