<template>
  <div class="auth-container">
    <div class="auth-card">
      <div class="auth-header">
        <h2>Welcome Back 👋</h2>
        <p>Please sign in to continue shopping.</p>
      </div>

      <form @submit.prevent="loginUser" class="auth-form">
        <input v-model="email" type="email" placeholder="Email address" required />
        <input v-model="password" type="password" placeholder="Password" required />

        <div class="auth-actions">
          <router-link to="/register" class="btn-outline">Create Account</router-link>
          <button class="btn" type="submit">Sign In</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMainStore } from '../stores/mainStore'

const router = useRouter()
const stores = useMainStore()

const email = ref('')
const password = ref('')

function loginUser() {
  stores.login({ email: email.value, type: 'buyer' })
  router.push('/home')
}
</script>

<style scoped>
.auth-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 90vh;
  background: linear-gradient(180deg, #f9faff, #eef1ff);
  padding: 40px 16px;
}

.auth-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(15, 23, 42, 0.08);
  padding: 36px 28px;
  width: 100%;
  max-width: 420px;
  animation: fadeIn 0.4s ease;
}

.auth-header {
  text-align: center;
  margin-bottom: 24px;
}

.auth-header h2 {
  margin: 0;
  font-size: 26px;
  font-weight: 700;
  color: #0f172a;
}

.auth-header p {
  margin-top: 6px;
  color: #6b7280;
  font-size: 14px;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.auth-form input {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #e6e9f2;
  background: #f9fafb;
  font-size: 15px;
  transition: all 0.2s ease;
}

.auth-form input:focus {
  border-color: var(--accent1);
  background: white;
  box-shadow: 0 0 0 3px rgba(90, 94, 230, 0.1);
  outline: none;
}

.auth-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
  gap: 8px;
}

.btn-outline {
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid rgba(15, 23, 42, 0.12);
  background: transparent;
  color: var(--accent1);
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s ease;
}

.btn-outline:hover {
  border-color: var(--accent2);
  color: var(--accent2);
  transform: translateY(-2px);
}

.btn {
  padding: 10px 14px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(90deg, var(--accent1), var(--accent2));
  color: white;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 6px 18px rgba(90, 94, 230, 0.12);
  transition: all 0.2s ease;
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 30px rgba(90, 86, 230, 0.2);
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>