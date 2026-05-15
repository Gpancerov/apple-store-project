<template>
  <div class="app-container">
    <!-- Сюда мы позже вставим компонент Шапки (Header) -->
    <nav style="padding: 20px; background: #f5f5f7; display: flex; gap: 20px;">
      <RouterLink to="/">Главная</RouterLink>
      <RouterLink to="/favorites">Избранное</RouterLink>
      <RouterLink to="/cart">Корзина</RouterLink>
    </nav>

    <!-- Компонент RouterView автоматически подставляет нужную страницу -->
    <RouterView />
  </div>
</template>

<style>
/* Базовые глобальные стили для сброса отступов */
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  color: #1d1d1f;
  background-color: #ffffff;
}
.app-container {
  max-width: 1440px;
  margin: 0 auto;
}
</style>
