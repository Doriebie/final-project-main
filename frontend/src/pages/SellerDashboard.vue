<template>
  <div>
    <h2>Seller Dashboard</h2>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
      <div>Inventory ({{ store.products.length }})</div>
      <button class="btn" @click="show = true">Add Product</button>
    </div>

    <div class="grid">
      <div v-for="p in store.products" :key="p.id" class="card">
        <img :src="p.image" />
        <h4>{{ p.name }}</h4>
        <div class="meta">
          <div>${{ p.price }}</div>
          <div>{{ p.qty || '-' }} qty</div>
        </div>
      </div>
    </div>

    <!-- Add Product Modal -->
    <div v-if="show" class="modal-backdrop">
      <div class="modal">
        <h3>Add Product</h3>
        <form @submit.prevent="addProduct">
          <input v-model="name" placeholder="Product name" required />
          <textarea v-model="desc" placeholder="Description"></textarea>
          <input v-model.number="price" type="number" placeholder="Price" required />
          <input v-model.number="qty" type="number" placeholder="Quantity" required />
          <input type="file" @change="onFile" />
          <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:12px">
            <button type="button" class="btn-ghost" @click="show=false">Cancel</button>
            <button class="btn" type="submit">Add</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useMainStore } from '../stores/mainStore'

const store = useMainStore() // ✅ fixed variable name
const show = ref(false)
const name = ref('')
const desc = ref('')
const price = ref(0)
const qty = ref(1)
const imageUrl = ref('/src/assets/product-placeholder.svg')

function onFile(e) {
  const f = e.target.files[0]
  if (f) imageUrl.value = URL.createObjectURL(f)
}

function addProduct() {
  store.addProduct({
    id: Date.now(),
    name: name.value,
    description: desc.value,
    price: price.value,
    qty: qty.value,
    image: imageUrl.value,
    sold: 0
  })
  show.value = false
  name.value = ''
  desc.value = ''
  price.value = 0
  qty.value = 1
  imageUrl.value = '/src/assets/product-placeholder.svg'
}
</script>
