<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useShopStore } from '../stores/shop'

const route = useRoute()
const router = useRouter()
const shopStore = useShopStore()
const activeImageIndex = ref(0)

// Находим нужный товар в хранилище по ID из адресной строки
const product = computed(() => {
  return shopStore.products.find(p => p.id === parseInt(route.params.id))
})

onMounted(() => {
  if (!shopStore.products.length) {
    shopStore.fetchProducts()
  }
})

const handleAddToCart = () => {
  if (product.value) {
    shopStore.addToCart(product.value)
  }
}

const handleAddToWishlist = () => {
  if (product.value) {
    shopStore.toggleFavorite(product.value)
  }
}
</script>

<template>
  <div class="product-page" v-if="product">
    
    <!-- HEADER -->
    <header class="site-header">
      <div class="header-logo" @click="router.push('/')"><span class="logo-bold">7</span>cyber</div>
      <div class="search-bar-container">
        <input type="text" placeholder="Search" class="header-search-input" @input="router.push('/')" />
      </div>
      <div class="header-icons">
        <RouterLink to="/favorites" class="icon-link">🤍</RouterLink>
        <RouterLink to="/cart" class="icon-link">🛒</RouterLink>
      </div>
    </header>

    <!-- ОСНОВНОЙ КОНТЕНТ (По вашему скриншоту) -->
    <div class="product-container">
      
      <!-- Левая колонка: Галерея картинок -->
      <div class="gallery-side">
        <div class="thumbnails">
          <div 
            v-for="(img, index) in product.images" 
            :key="index" 
            class="thumb-item"
            :class="{ active: activeImageIndex === index }"
            @click="activeImageIndex = index"
          >
            <img :src="`http://localhost:1452/${img}`" alt="thumb" />
          </div>
        </div>
        <div class="main-image">
          <img :src="`http://localhost:1452/${product.images[activeImageIndex]}`" :alt="product.name" />
        </div>
      </div>

      <!-- Правая колонка: Инфо и Кнопки -->
      <div class="info-side">
        <h1 class="product-title">{{ product.name || product.title }}</h1>
        <div class="price-block">
          <span class="price-current">${{ product.price }}</span>
          <span class="price-old" v-if="product.discount_price">${{ product.discount_price }}</span>
        </div>

        <!-- Серые плашки характеристик из макета -->
        <div class="specs-grid">
          <div class="spec-card">📱 <span>Screen size</span> <strong>6.7"</strong></div>
          <div class="spec-card">🧠 <span>CPU</span> <strong>Apple A16 Bionic</strong></div>
          <div class="spec-card">⚙️ <span>Number of Cores</span> <strong>6</strong></div>
          <div class="spec-card">📷 <span>Main camera</span> <strong>48+12+12 MP</strong></div>
          <div class="spec-card">🤳 <span>Front camera</span> <strong>12 MP</strong></div>
          <div class="spec-card">🔋 <span>Battery capacity</span> <strong>4323 mAh</strong></div>
        </div>

        <p class="description-short">
          Enhanced capabilities thanks to an enlarged display of 6.7 inches and work without recharging throughout the day. Incredible photos in weak, varied and bright light using the new system with two cameras. <span class="more-link">more...</span>
        </p>

        <!-- Кнопки действий -->
        <div class="buttons-row">
          <button class="btn-outline" @click="handleAddToWishlist">Add to Wishlist</button>
          <button class="btn-solid" @click="handleAddToCart">Add to Cart</button>
        </div>

        <!-- Дополнительные плашки доставки -->
        <div class="shipping-row">
          <div class="ship-box">📦 <div><strong>Free Delivery</strong><span>1-2 day</span></div></div>
          <div class="ship-box">🏢 <div><strong>In Stock</strong><span>Today</span></div></div>
          <div class="ship-box">🛡️ <div><strong>Guaranteed</strong><span>1 year</span></div></div>
        </div>
      </div>
    </div>

    <!-- ТЕХНИЧЕСКИЙ БЛОК DETAILS (Нижняя часть вашего скриншота) -->
    <section class="details-section">
      <div class="details-content">
        <h2>Details</h2>
        <p class="details-text">
          Just as a book is judged by its cover, the first thing you notice when you pick up a modern smartphone is the display. Nothing surprising, because advanced technologies allow you to practically level the display frames and cutouts for the front camera and speaker, leaving no room for bold design solutions. And how good that in such realities Apple everything is fine with displays. Both critics and mass consumers always praise the quality of the picture provided by the products of the Californian brand. And last year's 6.7-inch Retina panels, which had ProMotion, caused real admiration for many.
        </p>

        <!-- Таблица характеристик -->
        <div class="specs-table">
          <div class="table-row"><span>Screen diagonal</span><strong>6.7"</strong></div>
          <div class="table-row"><span>The screen resolution</span><strong>2796x1290</strong></div>
          <div class="table-row"><span>The screen refresh rate</span><strong>120 Hz</strong></div>
          <div class="table-row"><span>The pixel density</span><strong>460 ppi</strong></div>
          <div class="table-row"><span>Screen type</span><strong>OLED</strong></div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
.product-page { background: #ffffff; min-height: 100vh; }

/* Шапка */
.site-header { display: flex; align-items: center; justify-content: space-between; padding: 20px 160px; border-bottom: 1px solid #f0f0f0; }
.header-logo { font-size: 24px; font-weight: 800; cursor: pointer; }
.search-bar-container { flex-grow: 1; max-width: 500px; margin: 0 40px; }
.header-search-input { width: 100%; padding: 12px 20px; background: #f5f5f5; border: none; border-radius: 8px; outline: none; }
.header-icons { display: flex; gap: 24px; }
.icon-link { text-decoration: none; font-size: 22px; }

/* Сетка контента */
.product-container { max-width: 1200px; margin: 40px auto; display: flex; gap: 60px; padding: 0 20px; }
.gallery-side { display: flex; gap: 24px; flex: 1; }
.thumbnails { display: flex; flex-direction: column; gap: 12px; }
.thumb-item { width: 80px; height: 80px; border: 1px solid #e5e5e5; border-radius: 8px; padding: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; background: #fff; }
.thumb-item.active { border-color: #000000; }
.thumb-item img { max-width: 100%; max-height: 100%; object-fit: contain; }
.main-image { flex-grow: 1; display: flex; align-items: center; justify-content: center; padding: 20px; background: #fafafa; border-radius: 16px; }
.main-image img { max-width: 100%; max-height: 400px; object-fit: contain; }

/* Правая сторона */
.info-side { flex: 1; }
.product-title { font-size: 36px; font-weight: 700; margin: 0 0 16px 0; color: #000; }
.price-block { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
.price-current { font-size: 32px; font-weight: 600; }
.price-old { font-size: 22px; color: #b5b5b5; text-decoration: line-through; }

/* Характеристики */
.specs-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 24px; }
.spec-card { background: #f6f6f6; padding: 12px; border-radius: 8px; display: flex; flex-direction: column; font-size: 12px; color: #7d7d7d; gap: 4px; }
.spec-card strong { color: #000; font-size: 13px; }

.description-short { color: #7d7d7d; font-size: 14px; line-height: 1.5; margin-bottom: 30px; }
.more-link { color: #000; text-decoration: underline; cursor: pointer; }

/* Кнопки */
.buttons-row { display: flex; gap: 16px; margin-bottom: 30px; }
.btn-outline { flex: 1; background: transparent; border: 1px solid #000; padding: 16px; font-size: 15px; font-weight: 500; border-radius: 6px; cursor: pointer; }
.btn-solid { flex: 1; background: #000; color: #fff; border: none; padding: 16px; font-size: 15px; font-weight: 500; border-radius: 6px; cursor: pointer; }

.shipping-row { display: flex; gap: 16px; }
.ship-box { flex: 1; background: #f9f9f9; padding: 12px; border-radius: 8px; display: flex; align-items: center; gap: 12px; font-size: 13px; }
.ship-box div { display: flex; flex-direction: column; }
.ship-box span { color: #7d7d7d; font-size: 11px; }

/* Стили блока деталей */
.details-section { background: #f9f9f9; padding: 60px 0; margin-top: 40px; }
.details-content { max-width: 1200px; margin: 0 auto; background: #fff; padding: 40px; border-radius: 16px; }
.details-content h2 { font-size: 24px; margin: 0 0 16px 0; }
.details-text { color: #7d7d7d; font-size: 14px; line-height: 1.6; margin-bottom: 32px; }

.specs-table { display: flex; flex-direction: column; gap: 14px; border-top: 1px solid #f0f0f0; padding-top: 20px; }
.table-row { display: flex; justify-content: space-between; font-size: 14px; border-bottom: 1px solid #f5f5f5; padding-bottom: 10px; }
.table-row span { color: #7d7d7d; }
</style>
