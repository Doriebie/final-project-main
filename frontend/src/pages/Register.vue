<template>
  <div class="auth-container">
    <div class="auth-grid">
      <div class="auth-illustration">
        <img src="/src/assets/product-placeholder.svg" alt="Register" />
      </div>

      <div class="auth-card">
        <div class="auth-header">
          <h2>Create Your Account 🛍️</h2>
          <p>Join Alastria Marketplace as a Buyer or Seller.</p>
        </div>

        <form @submit.prevent="registerUser" class="auth-form">
          <input v-model="email" type="email" placeholder="Email address" required />
          <input v-model="password" type="password" placeholder="Password" required />
          <input v-model="confirm" type="password" placeholder="Confirm password" required />

          <select v-model="type" required>
            <option disabled value="">Select account type</option>
            <option value="buyer">Buyer</option>
            <option value="seller">Seller</option>
          </select>

          <div class="auth-actions">
            <router-link to="/login" class="btn-outline">Already have an account?</router-link>
            <button class="btn" type="submit">Register</button>
          </div>
        </form>
      </div>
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
const confirm = ref('')
const type = ref('')

function registerUser() {
  if (password.value !== confirm.value) {
    alert('Passwords do not match!')
    return
  }
  stores.login({ email: email.value, type: type.value })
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

.auth-grid {
  display: flex;
  align-items: center;
  gap: 40px;
  max-width: 920px;
  width: 100%;
  flex-wrap: wrap;
  justify-content: center;
}

.auth-illustration {
  flex: 1;
  min-width: 300px;
  display: flex;
  justify-content: center;
}

.auth-illustration img {
  width: 100%;
  max-width: 420px;
  border-radius: 16px;
  box-shadow: 0 8px 28px rgba(15, 23, 42, 0.08);
  animation: float 3s ease-in-out infinite;
}

.auth-card {
  flex: 1;
  background: white;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(15, 23, 42, 0.08);
  padding: 36px 28px;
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

.auth-form input,
.auth-form select {
  padding: 12px;
  border-radius: 10px;
  border: 1px solid #e6e9f2;
  background: #f9fafb;
  font-size: 15px;
  transition: all 0.2s ease;
}

.auth-form input:focus,
.auth-form select:focus {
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

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

@media (max-width: 768px) {
  .auth-grid {
    flex-direction: column;
    text-align: center;
  }

  .auth-illustration {
    order: -1;
  }
}
</style>