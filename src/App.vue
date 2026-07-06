<script setup>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
</script>

<template>
  <div class="app-layout">
    <Header />

    <main class="main-content">
 <!-- 1. 解构出 route，给动态组件绑定唯一 key，这是官方推荐标准写法 -->
      <RouterView v-slot="{ Component, route }">
        <Transition name="page-fade" mode="out-in">
          <component :is="Component" :key="route.fullPath" />
        </Transition>
      </RouterView>
    </main>

    <Footer />
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}

/* 2. 用 :global() 包裹过渡样式，让类名能匹配到子组件的根元素 */
:global(.page-fade-enter-active) {
  transition: opacity 0.3s var(--ease-out-expo);
}

:global(.page-fade-leave-active) {
  transition: opacity 0.18s ease;
}

:global(.page-fade-enter-from),
:global(.page-fade-leave-to) {
  opacity: 0;
}
</style>
