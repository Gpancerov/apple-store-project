<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useShopStore } from '../stores/shop'

const router = useRouter()
const shopStore = useShopStore()

// Gauname krepšelio prekių sąrašą iš Pinia store
const cartItems = computed(() => shopStore.cart)

// Skaičiuojame tarpinę sumą (Subtotal)
const subtotal = computed(() => {
  return shopStore.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
})

// Skaičiuojame bendrą sumą su mokesčiais ir pristatymu (pagal maketo pavyzdį: +50$ mokesčiai, +29$ pristatymas)
const totalSum = computed(() => {
  if (cartItems.value.length === 0) return 0
  return subtotal.value + 50 + 29
})

// Prekių kiekių keitimo funkcijos
const decreaseQty = (item) => {
  if (item.quantity > 1) {
    item.quantity--
  } else {
    shopStore.removeFromCart(item.id)
  }
}

const increaseQty = (item) => {
  item.quantity++
}

const removeItem = (id) => {
  shopStore.removeFromCart(id)
}
</script>

<template>
  <div class="cart-page-wrapper">
    
    <!-- 1. HEADER (Suderintas su bendru stiliumi) -->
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

    <!-- 2. PAGRINDINIS KREPŠELIO TURINYS -->
    <div class="cart-main-container">
      
      <!-- Kairioji pusė: prekių sąrašas -->
      <div class="cart-left-side">
        <h1 class="cart-page-title">Shopping Cart</h1>

        <div v-if="cartItems.length === 0" class="empty-cart-message">
          <p>Your cart is empty.</p>
          <button class="btn-return" @click="router.push('/')">Back to Catalog</button>
        </div>

        <div v-else class="cart-items-list">
          <div v-for="item in cartItems" :key="item.id" class="cart-item-row">
            <!-- Prekės nuotrauka -->
            <div class="item-img-container">
              <img :src="`http://localhost:1452/${item.images}`" :alt="item.name" />
            </div>

            <!-- Pavadinimas ir ID -->
            <div class="item-details-box">
              <h3 class="item-title">{{ item.name || item.title }}</h3>
              <span class="item-serial-number">#{{ item.id * 234567 }}</span>
            </div>

            <!-- Kiekio valdymas (- 1 +) -->
            <div class="item-quantity-controls">
              <button class="qty-btn" @click="decreaseQty(item)">−</button>
              <span class="qty-value">{{ item.quantity }}</span>
              <button class="qty-btn" @click="increaseQty(item)">+</button>
            </div>

            <!-- Kaina -->
            <div class="item-price-box">
              ${{ (item.price * item.quantity).toLocaleString() }}
            </div>

            <!-- Pašalinimo kryžiukas (X) -->
            <button class="btn-remove-item" @click="removeItem(item.id)">×</button>
          </div>
        </div>
      </div>

      <!-- Dešinioji pusė: Order Summary (Suvestinė iš maketo) -->
      <div class="cart-right-side" v-if="cartItems.length > 0">
        <div class="summary-card">
          <h2>Order Summary</h2>

          <!-- Promo kodo laukas -->
          <div class="input-group">
            <label>Discount code / Promo code</label>
            <input type="text" placeholder="Code" class="summary-input" />
          </div>

          <!-- Bonus kortelės laukas -->
          <div class="input-group">
            <label>Your bonus card number</label>
            <div class="bonus-row">
              <input type="text" placeholder="Enter Card Number" class="summary-input" />
              <button class="btn-apply-bonus">Apply</button>
            </div>
          </div>

          <!-- Kainų išklotinė -->
          <div class="pricing-rows-container">
            <div class="price-summary-line">
              <span>Subtotal</span>
              <strong>${{ subtotal.toLocaleString() }}</strong>
            </div>
            <div class="price-summary-line dimmed">
              <span>Estimated Tax</span>
              <span>$50</span>
            </div>
            <div class="price-summary-line dimmed">
              <span>Estimated Shipping & Handling</span>
              <span>$29</span>
            </div>
            <div class="price-summary-line total-line">
              <span>Total</span>
              <strong>${{ totalSum.toLocaleString() }}</strong>
            </div>
          </div>

          <!-- Checkout mygtukas -->
          <button class="btn-checkout" @click="alert('Checkout integration ready!')">Checkout</button>
        </div>
      </div>

    </div>

    <!-- 3. JUODAS FOOTERIS (Atkurtas pagal paskutinę nuotrauką) -->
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
    </footer>

  </div>
</template>

<style scoped>
.cart-page-wrapper {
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
.icon-link { text-decoration: none; font-size: 22px; }

/* Main Layout */
.cart-main-container {
  max-width: 1200px;
  width: 100%;
  margin: 40px auto;
  display: flex;
  gap: 48px;
  padding: 0 20px;
  flex-grow: 1;
}

.cart-left-side { flex: 2; }
.cart-right-side { flex: 1; }

.cart-page-title { font-size: 28px; font-weight: 600; margin: 0 0 32px 0; }

/* Cart items listing */
.cart-items-list { display: flex; flex-direction: column; }
.cart-item-row {
  display: flex;
  align-items: center;
  padding: 24px 0;
  border-bottom: 1px solid #f0f0f0;
  position: relative;
}

.item-img-container { width: 80px; height: 80px; display: flex; align-items: center; justify-content: center; }
.item-img-container img { max-width: 100%; max-height: 100%; object-fit: contain; }

.item-details-box { flex-grow: 1; padding: 0 24px; max-width: 300px; }
.item-title { font-size: 16px; font-weight: 500; margin: 0 0 4px 0; }
.item-serial-number { color: #b5b5b5; font-size: 12px; }

/* - 1 + Controls */
.item-quantity-controls { display: flex; align-items: center; gap: 16px; margin: 0 32px; }
.qty-btn { background: transparent; border: none; font-size: 18px; cursor: pointer; padding: 0 4px; color: #000; }
.qty-value { font-size: 16px; font-weight: 500; min-width: 16px; text-align: center; }

.item-price-box { font-size: 20px; font-weight: 600; min-width: 100px; text-align: right; }

.btn-remove-item {
  background: transparent;
  border: none;
  font-size: 22px;
  color: #c5c5c5;
  cursor: pointer;
  margin-left: 32px;
}
.btn-remove-item:hover { color: #000; }

/* Summary card on the right */
.summary-card {
  border: 1px solid #efefef;
  border-radius: 12px;
  padding: 32px;
  background: #ffffff;
}
.summary-card h2 { font-size: 20px; font-weight: 600; margin: 0 0 24px 0; }

.input-group { display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px; }
.input-group label { font-size: 12px; color: #909090; }
.summary-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
  box-sizing: border-box;
}

.bonus-row { display: flex; gap: 12px; }
.btn-apply-bonus {
  background: transparent;
  border: 1px solid #000;
  padding: 0 24px;
  border-radius: 8px;
  font-weight: 500;
  cursor: pointer;
}

/* Pricing layout */
.pricing-rows-container { margin-top: 32px; display: flex; flex-direction: column; gap: 16px; }
.price-summary-line { display: flex; justify-content: space-between; font-size: 15px; }
.price-summary-line.dimmed { color: #909090; }
.price-summary-line.total-line { border-top: 1px solid #f0f0f0; padding-top: 16px; margin-top: 8px; }
.price-summary-line strong { font-size: 18px; color: #000; }

.btn-checkout {
  width: 100%;
  background: #000000;
  color: #ffffff;
  border: none;
  padding: 16px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  margin-top: 32px;
  cursor: pointer;
}

.empty-cart-message { text-align: center; padding: 40px 0; color: #858585; }
.btn-return { background: #000; color: #fff; border: none; padding: 10px 24px; border-radius: 6px; margin-top: 16px; cursor: pointer; }

/* Footer */
.site-footer { background: #000000; color: #909090; padding: 60px 160px; font-size: 14px; margin-top: 60px; }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 40px; }
.footer-logo { color: #fff; font-size: 24px; margin-bottom: 16px; font-weight: 800; }
.footer-links-col h4 { color: #fff; margin-bottom: 16px; }
.footer-links-col ul { list-style: none; padding: 0; }
.footer-links-col li { margin-bottom: 10px; font-size: 13px; }
</style>
