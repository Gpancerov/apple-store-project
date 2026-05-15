import { defineStore } from 'pinia'
import axios from 'axios'

export const useShopStore = defineStore('shop', {
  state: () => ({
    products: [],
    cart: [],
    favorites: [],
    loading: false,
    error: null,
    
    // Переменные для фильтрации
    searchQuery: '',
    selectedCategory: '',
    sortBy: 'default'
  }),

  actions: {
    async fetchProducts() {
      this.loading = true
      this.error = null
      try {
        const response = await axios.get('http://localhost:1452/api/products/')
        this.products = response.data
      } catch (err) {
        this.error = 'Не удалось загрузить товары от сервера'
        console.error(err)
      } finally {
        this.loading = false
      }
    },
    addToCart(product) {
      const existingItem = this.cart.find(item => item.id === product.id)
      if (existingItem) existingItem.quantity++
      else this.cart.push({ ...product, quantity: 1 })
    },
    toggleFavorite(product) {
      const index = this.favorites.findIndex(item => item.id === product.id)
      if (index > -1) this.favorites.splice(index, 1)
      else this.favorites.push(product)
    },
    removeFromCart(productId) {
      this.cart = this.cart.filter(item => item.id !== productId)
    }
  },

  getters: {
    filteredProducts(state) {
      // Начинаем с полного списка товаров
      let result = [...state.products]

      // 1. Фильтрация по категории
      if (state.selectedCategory) {
        result = result.filter(product => product.category === state.selectedCategory)
      }

      // 2. Безопасный поиск по названию (проверяет и name, и title)
      if (state.searchQuery.trim()) {
        const query = state.searchQuery.toLowerCase().trim()
        result = result.filter(product => {
          const productName = (product.name || product.title || '').toLowerCase()
          return productName.includes(query)
        })
      }

      // 3. Сортировка по цене
      if (state.sortBy === 'price-asc') {
        result.sort((a, b) => a.price - b.price)
      } else if (state.sortBy === 'price-desc') {
        result.sort((a, b) => b.price - a.price)
      }

      return result
    },

    // Безопасное получение списка уникальных категорий
    categories(state) {
      const allCategories = state.products.map(p => p.category).filter(Boolean)
      return [...new Set(allCategories)]
    }
  }
})
