<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useShopStore } from '../stores/shop'

const router = useRouter()
const shopStore = useShopStore()

// Gauname įsimintų prekių sąrašą iš Pinia store
const favoriteItems = computed(() => shopStore.favorites)

// Funkcija prekės pašalinimui paspaudus ant širdelės arba kryžiuko
const removeFavorite = (product) => {
  shopStore.toggleFavorite(product)
}

// Funkcija, leidžianti pereiti į prekės detalizacijos puslapį
const goToProduct = (id) => {
  router.push(`/product/${id}`)
}
</script>

<template>
  <div class="favorites-page-wrapper">
    
    <!-- 1. HEADER (Suderintas su jūsų bendru stiliumi) -->
    <header class="site-header">
      <div class="header-logo" @click="router.push('/')"><span class="logo-bold">7</span>cyber</div>
      <div class="search-bar-container">
        <input type="text" placeholder="Search" class="header-search-input" @input="router.push('/')" />
      </div>
      <div class="header-icons">
        <RouterLink to="/favorites" class="icon-link active-link">❤️</RouterLink>
        <RouterLink to="/cart" class="icon-link">🛒</RouterLink>
      </div>
    </header>

    <!-- 2. PAGRINDINIS ĮSIMINTŲ PREKIŲ TURINYS -->
    <div class="favorites-main-container">
      <h1 class="favorites-page-title">Favorite</h1>

      <!-- Jei sąrašas tuščias -->
      <div v-if="favoriteItems.length === 0" class="empty-favorites-message">
        <p>Your favorites list is empty.</p>
        <button class="btn-return" @click="router.push('/')">Explore Catalog</button>
      </div>

      <!-- Vertikalus prekių sąrašas tiksliai pagal maketą -->
      <div v-else class="favorites-list">
        <div v-for="item in favoriteItems" :key="item.id" class="favorite-item-row">
          
          <!-- Prekės nuotrauka (Kompaktiška, baltame fone) -->
          <div class="item-img-container" @click="goToProduct(item.id)">
            <img :src="`http://localhost:1452/${item.images}`" :alt="item.name" />
          </div>

          <!-- Pavadinimas ir ID numeris -->
          <div class="item-details-box" @click="goToProduct(item.id)">
            <h3 class="item-title">{{ item.name || item.title }}</h3>
            <span class="item-serial-number">#{{ item.id * 234567 }}</span>
          </div>

          <!-- Mygtukas prekei įsidėti į krepšelį tiesiai iš čia -->
          <button class="btn-add-to-cart-direct" @click="shopStore.addToCart(item)">
            Add to Cart
          </button>

          <!-- Pašalinimo kryžiukas (X) -->
          <button class="btn-remove-favorite" @click="removeFavorite(item)" title="Remove">×</button>
        </div>
      </div>
    </div>

    <!-- 3. JUODAS FOOTERIS -->
    <footer class="site-footer">
      <div class="footer-grid">
        <div class="footer-info">
          <h3 class="footer-logo">cyber</h3>
          <p>We are a residential interior design firm located in Portland. Our boutique-studio offers more than</p>
        </div>
        <div class="footer-links-col">
          <h4>Services</h4>
          <ul>
            <li>Bonus program</li>
            <li>Gift cards</li>
            <li>Credit and payment</li>
            <li>Service contracts</li>
            <li>Non-cash account</li>
            <li>Payment</li>
          </ul>
        </div>
        <div class="footer-links-col">
          <h4>Assistance to the buyer</h4>
          <ul>
            <li>Find an order</li>
            <li>Terms of delivery</li>
            <li>Exchange and return of goods</li>
            <li>Guarantee</li>
            <li>Frequently asked questions</li>
            <li>Terms of use of the site</li>
          </ul>
        </div>
      </div>
      <div class="footer-socials">
        <span>🕊️</span>
        <span>📘</span>
        <span>🎵</span>
        <span>📷</span>
      </div>
    </footer>

  </div>
</template>

<style scoped>
.favorites-page-wrapper {
  background: #ffffff;
  min-height: 100vh;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

/* Header */
.site-header { display: flex; align-items: center; justify-content: space-between; padding: 20px 160px; border-bottom: 1px solid #f0f0f0; }
.header-logo { font-size: 24px; font-weight: 800; cursor: pointer; }
.search-bar-container { flex-grow: 1; max-width: 500px; margin: 0 40px; }
.header-search-input { width: 100%; padding: 12px 20px; background: #f5f5f5; border: none; border-radius: 8px; outline: none; }
.header-icons { display: flex; gap: 24px; }
.icon-link { text-decoration: none; font-size: 22px; color: #000; }
.active-link { opacity: 0.5; }

/* Main Layout */
.favorites-main-container {
  max-width: 700px; /* Siauresnis išdėstymas centre pagal maketo proporcijas */
  width: 100%;
  margin: 60px auto;
  padding: 0 20px;
  flex-grow: 1;
}

.favorites-page-title {
  font-size: 28px;
  font-weight: 500;
  margin: 0 0 40px 0;
  text-align: left;
}

/* Įsimintų prekių sąrašas */
.favorites-list {
  display: flex;
  flex-direction: column;
}

.favorite-item-row {
  display: flex;
  align-items: center;
  padding: 32px 0;
  border-bottom: 1px solid #e5e5e5;
}

.item-img-container {
  width: 100px;
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.item-img-container img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.item-details-box {
  flex-grow: 1;
  padding: 0 32px;
  cursor: pointer;
}
.item-title {
  font-size: 16px;
  font-weight: 500;
  color: #000000;
  margin: 0 0 6px 0;
}
.item-serial-number {
  color: #a0a0a0;
  font-size: 13px;
}

/* Mygtukai */
.btn-add-to-cart-direct {
  background: #000000;
  color: #ffffff;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  margin-right: 24px;
  transition: background 0.2s;
}
.btn-add-to-cart-direct:hover {
  background: #222222;
}

.btn-remove-favorite {
  background: transparent;
  border: none;
  font-size: 26px;
  color: #b5b5b5;
  cursor: pointer;
}
.btn-remove-favorite:hover {
  color: #ff3b30;
}

.empty-favorites-message {
  text-align: center;
  padding: 40px 0;
  color: #858585;
}
.btn-return {
  background: #000;
  color: #fff;
  border: none;
  padding: 10px 24px;
  border-radius: 6px;
  margin-top: 16px;
  cursor: pointer;
}

/* Footer */
.site-footer { background: #000000; color: #757575; padding: 60px 160px 40px 160px; font-size: 14px; margin-top: 80px; }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 40px; margin-bottom: 40px; }
.footer-logo { color: #fff; font-size: 24px; margin-bottom: 16px; font-weight: 800; }
.footer-info p { line-height: 1.6; max-width: 380px; }
.footer-links-col h4 { color: #fff; margin-bottom: 16px; font-size: 16px; }
.footer-links-col ul { list-style: none; padding: 0; }
.footer-links-col li { margin-bottom: 10px; font-size: 13px; }
.footer-socials { display: flex; gap: 24px; font-size: 18px; border-top: 1px solid #222222; padding-top: 30px; }
</style>
