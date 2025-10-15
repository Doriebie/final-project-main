<template>
  <div>
    <h2>Orders</h2>

    <div v-if="store.orders.length === 0" style="padding:20px;background:var(--card);border-radius:12px">
      No orders yet.
    </div>

    <div v-else style="margin-top:12px">
      <div
        v-for="(o, i) in store.orders"
        :key="i"
        class="card"
        style="margin-bottom:12px"
      >
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>{{ o.product.map(p => p.name).join(', ') }}</div>
          <div style="color:var(--muted)">{{ o.status }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useMainStore } from '../stores/mainStore'

const store = useMainStore() // ✅ fixed variable name
</script>
