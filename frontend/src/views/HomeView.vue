<script setup>
import { onMounted } from 'vue'
import { useShopStore } from '../stores/shop'
import ProductCard from '../components/ProductCard.vue'

const shopStore = useShopStore()

onMounted(() => {
  shopStore.fetchProducts()
})

const handleAddToCart = (product) => {
  shopStore.addToCart(product)
}

const handleToggleFavorite = (product) => {
  shopStore.toggleFavorite(product)
}

const selectCategory = (categoryName) => {
  if (shopStore.selectedCategory === categoryName) {
    shopStore.selectedCategory = ''
  } else {
    shopStore.selectedCategory = categoryName
  }
}
</script>

<template>
  <main class="store-page">
    
    <!-- 1. ШАПКА САЙТА (По 1-й картинке) -->
    <header class="site-header">
      <div class="header-logo">
        <span class="logo-bold">7</span>cyber
      </div>
      <div class="search-bar-container">
        <input 
          v-model="shopStore.searchQuery" 
          type="text" 
          placeholder="Search" 
          class="header-search-input"
        />
      </div>
      <div class="header-icons">
        <RouterLink to="/favorites" class="icon-link" title="Favorites">🤍</RouterLink>
        <RouterLink to="/cart" class="icon-link" title="Cart">🛒</RouterLink>
      </div>
    </header>

    <!-- 2. ГЛАВНЫЙ БАННЕР IPHONE 14 PRO (По 1-й картинке) -->
    <section class="hero-banner" v-if="!shopStore.searchQuery && !shopStore.selectedCategory">
      <div class="hero-text">
        <p class="hero-subtitle">Pro.Beyond.</p>
        <h1 class="hero-title">iPhone 14 Pro</h1>
        <p class="hero-description">Created to change everything for the better. For everyone</p>
        <button class="btn-shop-now">Shop Now</button>
      </div>
      <div class="hero-images">
        <img src="https://cdn.mos.cms.futurecdn.net/PT7kMDtXQf24idFDnbZuSE-1440-80.jpg.webp" alt="iPhone 14 Pro" class="img-hero-phone" />
      </div>
    </section>

    <!-- 3. СЕТКА РЕКЛАМНЫХ БЛОКОВ С ТЕКСТОМ (По 1-й и 3-й картинке) -->
    <section class="featured-blocks" v-if="!shopStore.searchQuery && !shopStore.selectedCategory">
      <div class="feat-box ps5-box">
        <div class="feat-content">
          <h3>Playstation 5</h3>
          <p>Incredibly powerful CPUs, GPUs, and an SSD with Integrated I/O will redefine your PlayStation experience.</p>
        </div>
      </div>
      
           <!-- Обновленный блок MacBook Air с фоновым изображением -->
      <div class="feat-box macbook-box">
        <!-- Прямая качественная ссылка на изображение MacBook Air -->
        <img src="https://cdn.mos.cms.futurecdn.net/ftDV5jz4RD7WdUeaVuRadb-1920-80.jpg.webp" class="block-bg-img" alt="Macbook Air" />
        
        <!-- Текстовый контент, наложенный поверх картинки на передний план -->
        <div class="feat-content-overlay">
          <h3>Macbook Air</h3>
          <p>The new 15-inch MacBook Air makes room for more of what you love with a spacious Liquid Retina display.</p>
          <button class="btn-shop-outline">Shop Now</button>
        </div>
      </div>


      <div class="feat-box airpods-box">
        <div class="feat-content">
          <h3>Apple AirPods Max</h3>
          <p>Computational audio. Listen, it's powerful</p>
        </div>
      </div>

      <div class="feat-box vision-box">
        <div class="feat-content">
          <h3>Apple Vision Pro</h3>
          <p>An immersive way to experience entertainment</p>
        </div>
      </div>
    </section>



    <!-- 5. КАТАЛОГ С ТАБАМИ NEW ARRIVAL (По 2-й картинке) -->
    <section class="catalog-section">
      <div class="catalog-tabs">
        <span class="tab active">New Arrival</span>
        <span class="tab" @click="shopStore.sortBy = 'price-asc'">Bestseller</span>
        <span class="tab" @click="shopStore.sortBy = 'price-desc'">Featured Products</span>
      </div>

      <div v-if="shopStore.loading" class="info-status">Loading items...</div>
      <div v-else-if="shopStore.error" class="info-status error">{{ shopStore.error }}</div>
      <div v-else-if="shopStore.filteredProducts.length === 0" class="info-status">No products found.</div>
      
      <div v-else class="products-grid">
        <ProductCard 
          v-for="product in shopStore.filteredProducts.slice(0, 8)" 
          :key="product.id"
          :product="product"
          @add-to-cart="handleAddToCart"
          @toggle-favorite="handleToggleFavorite"
        />
      </div>
    </section>

    <!-- 6. РАЗДЕЛ СКИДОК DISCOUNTS UP TO -50% (По 3-й картинке) -->
    <section class="catalog-section" v-if="!shopStore.searchQuery && !shopStore.selectedCategory">
      <h2 class="discount-title">Discounts up to -50%</h2>
      <div class="products-grid">
        <ProductCard 
          v-for="product in shopStore.filteredProducts.slice(2, 6)" 
          :key="'discount-'+product.id"
          :product="product"
          @add-to-cart="handleAddToCart"
          @toggle-favorite="handleToggleFavorite"
        />
      </div>
    </section>

    <!-- 7. БАННЕР БОЛЬШОЙ РАСПРОДАЖИ (Нижняя часть 4-й картинки) -->
    <section class="big-sale-banner" v-if="!shopStore.searchQuery">
      <div class="sale-content">
        <h2 class="sale-title">Big Summer <span>Sale</span></h2>
        <p class="sale-desc">Commodo farnes vitae vitae leo mauris in. Eu consequat.</p>
        <button class="btn-shop-outline-white">Shop Now</button>
      </div>
    </section>

    <!-- 8. ЧЕРНЫЙ ФУТЕР ИЗ МАКЕТА (Нижняя часть 4-й картинки) -->
    <footer class="site-footer" v-if="!shopStore.searchQuery">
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

  </main>
</template>

<style scoped>
.store-page {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background: #ffffff;
  color: #000000;
  min-height: 100vh;
}

/* 1. Шапка */
.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 160px;
  background: #ffffff;
}
.header-logo { font-size: 24px; font-weight: 300; }
.logo-bold { font-weight: 800; }
.search-bar-container { flex-grow: 1; max-width: 500px; margin: 0 40px; }
.header-search-input { width: 100%; padding: 12px 20px; background: #f5f5f5; border: none; border-radius: 8px; font-size: 14px; outline: none; }
.header-icons { display: flex; gap: 24px; }
.icon-link { text-decoration: none; font-size: 22px; }

/* 2. Баннер iPhone */
.hero-banner {
  background: #211c24;
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 80px 160px;
  min-height: 500px;
}
.hero-text { max-width: 450px; }
.hero-subtitle { color: rgba(255, 255, 255, 0.4); font-size: 18px; font-weight: 500; margin: 0 0 8px 0; }
.hero-title { font-size: 72px; font-weight: 200; margin: 0 0 16px 0; line-height: 1; }
.hero-description { color: #909090; font-size: 16px; margin: 0 0 32px 0; }
.btn-shop-now { background: transparent; color: #ffffff; border: 1px solid #ffffff; padding: 14px 40px; font-size: 14px; border-radius: 6px; cursor: pointer; }
.img-hero-phone { max-height: 450px; object-fit: contain; }

/* 3. Рекламные блоки под баннером */
.featured-blocks {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(2, 240px);
}
.feat-box { padding: 30px; display: flex; flex-direction: column; justify-content: center; }
.ps5-box { grid-column: 1 / 3; grid-row: 1 / 2; background-color: #ffffff; }
.macbook-box { grid-column: 3 / 5; grid-row: 1 / 3; background-color: #ededed; }
.airpods-box { grid-column: 1 / 2; grid-row: 2 / 3; background-color: #f6f6f6; }
.vision-box { grid-column: 2 / 3; grid-row: 2 / 3; background-color: #353535; color: #ffffff; }
.feat-content h3 { font-size: 28px; font-weight: 500; margin: 0 0 12px 0; }
.feat-content p { font-size: 14px; color: #909090; margin: 0 0 16px 0; max-width: 300px; }
.btn-shop-outline { background: transparent; border: 1px solid #000; padding: 10px 24px; border-radius: 6px; cursor: pointer; width: fit-content; }

/* 4. Категории */
.categories-section { padding: 60px 160px 20px 160px; background: #fafafa; }
.section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 32px; }
.section-header h2 { font-size: 24px; font-weight: 500; margin: 0; }
.carousel-arrows { display: flex; gap: 16px; font-size: 18px; cursor: pointer; color: #858585; }
.categories-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 16px; }
.category-box { border: 1px solid #e5e5e5; background: #f6f6f6; border-radius: 12px; padding: 24px 10px; display: flex; flex-direction: column; align-items: center; gap: 8px; cursor: pointer; text-align: center; }
.category-box.is-active { background: #000000; color: #ffffff; border-color: #000000; }
.cat-icon { font-size: 28px; }
.cat-name { font-size: 14px; font-weight: 500; }

/* 5. Каталог */
.catalog-section { padding: 40px 160px; }
.catalog-tabs { display: flex; gap: 32px; margin-bottom: 32px; }
.tab { font-size: 16px; color: #858585; cursor: pointer; padding-bottom: 8px; }
.tab.active { color: #000000; border-bottom: 2px solid #000000; }
.discount-title { font-size: 24px; font-weight: 500; margin-bottom: 32px; }
.products-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.info-status { text-align: center; padding: 40px; color: #858585; }

/* 6. Баннер Big Summer Sale */
.big-sale-banner {
  background: #1a1a1a;
  color: #ffffff;
  padding: 120px 20px;
  text-align: center;
  display: flex;
  justify-content: center;
}
.sale-title { font-size: 56px; font-weight: 200; margin: 0 0 16px 0; }
.sale-title span { font-weight: 800; }
.sale-desc { color: #7a7a7a; margin-bottom: 32px; }
.btn-shop-outline-white { background: transparent; color: #ffffff; border: 1px solid #ffffff; padding: 14px 48px; font-size: 14px; border-radius: 6px; cursor: pointer; }

/* 7. Стилизация Футера */
.site-footer {
  background: #000000;
  color: #909090;
  padding: 80px 160px 40px 160px;
}
.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 60px;
  margin-bottom: 40px;
}
.footer-logo {
  color: #ffffff;
  font-size: 28px;
  font-weight: 800;
  margin: 0 0 16px 0;
}
.footer-info p {
  line-height: 1.6;
  max-width: 380px;
  font-size: 14px;
}
.footer-links-col h4 {
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 20px 0;
}
.footer-links-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.footer-links-col li {
  font-size: 14px;
  margin-bottom: 12px;
  cursor: pointer;
}
.footer-links-col li:hover {
  color: #ffffff;
}
.footer-socials {
  display: flex;
  gap: 24px;
  font-size: 20px;
  border-top: 1px solid #222222;
  padding-top: 30px;
}
.footer-socials span {
  cursor: pointer;
}

.featured-blocks {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-template-rows: repeat(2, 200px); /* Фиксированная высота строк */
}

/* 2. Контейнер самого блока макбука */
.feat-box {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  height: 100%; /* Полностью заполняет ячейку сетки */
}

/* 3. НАСТРОЙКА КАРТИНКИ: заставляем её центрироваться при любой высоте */
.block-bg-img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;         /* Картинка масштабируется без искажения пропорций */
  object-position: center;   /* Центрирует изображение по вертикали и горизонтали */
  z-index: 1;                /* Уводит на задний план под текст */
}
.feat-content-overlay {
  position: relative;
  z-index: 2;
  padding: 20px;
  box-sizing: border-box;
  width: 100%;
  /* Затемнение снизу вверх для читаемости текста на фоне ноутбука */
  background: linear-gradient(to top, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0) 100%);
  color: #ffffff;
}

.feat-content-overlay h3 {
  font-size: 24px;
  margin: 0 0 6px 0;
}

.feat-content-overlay p {
  font-size: 12px;
  line-height: 1.4;
  margin: 0 0 12px 0;
  max-width: 280px;
  opacity: 0.9;
}

/* Белая кнопка Shop Now для контраста на темном фоне градиента */
.btn-shop-outline {
  background: transparent;
  border: 1px solid #ffffff;
  color: #ffffff;
  padding: 8px 20px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  width: fit-content;
  transition: background 0.2s, color 0.2s;
}

.btn-shop-outline:hover {
  background: #ffffff;
  color: #000000;
}

</style>
