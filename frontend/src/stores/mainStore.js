import { defineStore } from 'pinia'

export const useMainStore = defineStore('main', {
  state: () => ({
    user: null,
    products: [
      { id: 1, name: 'Laptop Stand', price: 49.99, sold: 67, image: '/src/assets/product-placeholder.svg' },
      { id: 2, name: 'Coffee Beans', price: 24.99, sold: 234, image: '/src/assets/product-placeholder.svg' },
      { id: 3, name: 'Smart Watch', price: 199.99, sold: 89, image: '/src/assets/product-placeholder.svg' },
      { id: 4, name: 'Headphones', price: 99.99, sold: 150, image: '/src/assets/product-placeholder.svg' },
    ],
    cart: [],
    orders: []
  }),
  actions: {
    login(user) { this.user = user },
    logout() { this.user = null },
    addToCart(product) { this.cart.push(product) },
    addOrder(order) { this.orders.push(order) },
    addProduct(product) { this.products.unshift(product) }
  }
})
