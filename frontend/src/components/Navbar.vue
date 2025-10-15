<template>
  <nav class="navbar">
    <div class="brand">
      <div class="logo">
        <img src="/src/assets/logo.svg" alt="A" style="width:28px;height:28px" />
      </div>
      <div>Alastria Marketplace</div>
    </div>

    <div class="search-wrap">
      <input v-model="q" placeholder="Search products, e.g. 'coffee'" />
    </div>

    <div style="display:flex;gap:10px;align-items:center">
      <!-- Always visible -->
      <router-link to="/home" class="btn-nav">Shop</router-link>

      <!-- Visible only when logged in as seller -->
      <router-link
        v-if="user && user.type === 'seller'"
        to="/dashboard"
        class="btn-nav"
      >
        Dashboard
      </router-link>

      <!-- Visible only when logged in as buyer -->
      <router-link
        v-if="user && user.type === 'buyer'"
        to="/orders"
        class="btn-nav"
      >
        Orders
      </router-link>

      <!-- Visible only when not logged in -->
      <router-link v-if="!user" to="/login" class="btn-nav">Login</router-link>
      <router-link v-if="!user" to="/register" class="btn-primary">Register</router-link>

      <!-- When logged in -->
      <div v-if="user" class="user-wrap">
        <span class="user-email">{{ user.email }}</span>
        <button class="btn-nav" @click="logoutUser">Logout</button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useMainStore } from '../stores/mainStore'

const q = ref('')
const store = useMainStore()
const user = computed(() => store.user)

function logoutUser() {
  store.logout()
}
</script>

<style scoped>
.user-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-email {
  color: var(--muted);
  font-size: 14px;
}
</style>
