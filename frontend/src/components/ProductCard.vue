<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useShopStore } from '../stores/shop'

// Принимаем объект товара от родительского компонента
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

// Регистрируем события для добавления в корзину и переключения избранного
defineEmits(['add-to-cart', 'toggle-favorite'])

const router = useRouter()
const shopStore = useShopStore()

// Проверяем, находится ли данный товар в массиве избранного Pinia
const isFavorite = computed(() => {
  return shopStore.favorites.some(f => f.id === props.product.id)
})

// Метод для перехода на динамическую страницу деталей товара по его ID
const openDetails = () => {
  router.push(`/product/${props.props ? props.props.product.id : props.product.id}`)
}
</script>

<template>
  <div class="product-card">
    <!-- Кнопка-сердечко в верхнем правом углу -->
    <button 
      @click="$emit('toggle-favorite', product)" 
      class="btn-favorite"
    >
      {{ isFavorite ? '❤️' : '🤍' }}
    </button>

    <!-- Контейнер изображения с обработчиком клика для перехода на страницу Details -->
    <div class="image-container" @click="openDetails">
      <img 
        v-if="product.images && product.images.length"
        :src="`http://localhost:1452/${product.images}`" 
        :alt="product.name" 
        class="product-image"
      />
    </div>

    <!-- Текстовая информация о товаре -->
    <div class="info-container" @click="openDetails">
      <h3 class="product-title">{{ product.name || product.title }}</h3>
      <p class="product-price">${{ product.price.toLocaleString() }}</p>
    </div>

    <!-- Кнопка добавления в корзину (Buy Now) по макету -->
    <button @click="$emit('add-to-cart', product)" class="btn-buy">
      Buy Now
    </button>
  </div>
</template>

<style scoped>
.product-card {
  background: #f6f6f6;
  border-radius: 12px;
  padding: 24px 16px 16px 16px;
  display: flex;
  flex-direction: column;
  position: relative;
  text-align: center;
  justify-content: space-between;
  min-height: 400px;
}

/* Стилизация интерактивной кнопки избранного */
.btn-favorite {
  position: absolute;
  top: 16px;
  right: 16px;
  background: transparent;
  border: none;
  font-size: 20px;
  cursor: pointer;
  z-index: 2;
  user-select: none;
  transition: transform 0.1s ease;
}

.btn-favorite:hover {
  transform: scale(1.1);
}

/* Кликабельный контейнер картинки */
.image-container {
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  cursor: pointer;
}

.product-image {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
}

/* Кликабельный блок описания */
.info-container {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  margin-bottom: 16px;
  cursor: pointer;
}

.product-title {
  font-size: 14px;
  font-weight: 500;
  color: #000000;
  margin: 0 0 8px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-price {
  font-size: 24px;
  font-weight: 600;
  color: #000000;
  margin: 0;
  letter-spacing: -0.5px;
}

/* Черная кнопка покупки во всю ширину */
.btn-buy {
  width: 100%;
  background: #000000;
  color: #ffffff;
  border: none;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-buy:hover {
  background: #222222;
}
</style>
