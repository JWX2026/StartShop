<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/store/cartStore'
import { useUserStore } from '@/store/userStore'
// import { ElMessage } from 'element-plus'
import UserMenu from '@/views/UserMenu.vue'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()
const userStore = useUserStore()

// // 是否展示用户菜单页
// const showUserMenu = userStore.showUserMenu

const cartCount = computed(() => cartStore.cartTotalCount)

function isActive(path) {
  return route.path === path
}

function handleHeaderSearch() {
  const keyword = cartStore.searchKeyword.trim()
  if (route.path === '/') {
    router.replace({ path: '/', query: keyword ? { q: keyword } : {} })
  } else {
    router.push({ path: '/', query: keyword ? { q: keyword } : {} })
  }
}

// function handleLogout() {
//   userStore.logout()
//   const redirect = route.query.redirect || '/'
//   ElMessage.success({
//     showClose: true,
//     message: '用户登出成功！',
//   })
//   setTimeout(() => {
//     router.replace(String(redirect) + 'login')
//   }, 500);
//   showUserMenu.value = false
//   router.push('/')
// }

  // function toggleUserMenu() {
  //   userStore.toggleUserMenu
  //   console.log("header里面的"+showUserMenu);
    
  // }

  // function closeUserMenu() {
  //   userStore.closeUserMenu

  // }
</script>

<template>
  <header class="header">
    <div class="header-inner">
      <RouterLink to="/" class="logo">
        <span class="logo-icon">🛍</span>
        祺兴杂货铺
      </RouterLink>

      <div class="search-box">
        <input
          v-model="cartStore.searchKeyword"
          type="search"
          class="search-input"
          placeholder="搜索商品..."
          @keyup.enter="handleHeaderSearch"
        />
        <button class="search-btn" aria-label="搜索" @click="handleHeaderSearch">🔍</button>
      </div>

      <nav class="nav">
        <RouterLink to="/" class="nav-link" :class="{ active: isActive('/') }">首页</RouterLink>
        <div v-if="userStore.isLoggedIn" class="user-area">
          <button class="user-trigger" @click="userStore.toggleUserMenu">
            <span class="user-avatar">{{ userStore.username.charAt(0).toUpperCase() }}</span>
            <span class="user-name">{{ userStore.username }}</span>
          </button>
          <div v-if="userStore.showUserMenu" class="user-menu">
            <!-- 用户菜单页 -->
            <!-- <p class="menu-email">我的主页</p>
            <p class="menu-email">我的订单</p>
            <button class="menu-item logout-btn" @click="handleLogout">退出登录</button> -->
            <UserMenu></UserMenu>  
          </div>
          <div v-if="userStore.showUserMenu" class="menu-overlay" @click="userStore.closeUserMenu" />
        </div>

        <template v-else>

          <RouterLink
            to="/login"
            class="nav-link login-link"
            :class="{ active: isActive('/login') }"
          >
            登录
          </RouterLink>
          <RouterLink
            to="/register"
            class="nav-link register-link"
            :class="{ active: isActive('/register') }"
          >
            注册
          </RouterLink>
        </template>

        <RouterLink to="/cart" class="nav-link cart-link" :class="{ active: isActive('/cart') }">
          购物车
          <span v-if="cartCount > 0" class="badge">{{ cartCount > 99 ? '99+' : cartCount }}</span>
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* 用户菜单start */

/* 用户菜单end */

.header {
  position: sticky;
  top: 0;
  z-index: 100;
  height: var(--header-height);
  background: var(--color-white);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}

.header-inner {
  max-width: var(--max-width);
  margin: 0 auto;
  height: 100%;
  padding: 0 16px;
  display: flex;
  align-items: center;
  gap: 24px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 20px;
  font-weight: 700;
  color: var(--color-primary);
  white-space: nowrap;
  flex-shrink: 0;
}

.logo-icon {
  font-size: 22px;
}

.search-box {
  flex: 1;
  max-width: 480px;
  display: flex;
  align-items: center;
  background: var(--color-bg);
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid transparent;
  transition: border-color 0.2s;
}

.search-box:focus-within {
  border-color: var(--color-primary);
  background: var(--color-white);
}

.search-input {
  flex: 1;
  padding: 8px 16px;
  border: none;
  outline: none;
  font-size: 14px;
  background: transparent;
  color: var(--color-text);
}

.search-btn {
  padding: 8px 14px;
  font-size: 16px;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.search-btn:hover {
  opacity: 1;
}

.nav {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-shrink: 0;
  margin-left: auto;
}

.nav-link {
  position: relative;
  font-size: 15px;
  color: var(--color-text-secondary);
  transition: color 0.2s;
  white-space: nowrap;
}

.nav-link:hover,
.nav-link.active {
  color: var(--color-primary);
}

.register-link {
  padding: 4px 14px;
  border: 1px solid var(--color-primary);
  border-radius: 16px;
  color: var(--color-primary);
}

.register-link:hover,
.register-link.active {
  background: var(--color-primary);
  color: var(--color-white);
}

.user-area {
  position: relative;
}

.user-trigger {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px 4px 4px;
  border-radius: 20px;
  transition: background 0.2s;
}

.user-trigger:hover {
  background: var(--color-bg);
}

.user-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-primary);
  color: var(--color-white);
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.user-name {
  font-size: 14px;
  color: var(--color-text);
  max-width: 80px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.user-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  min-width: 160px;
  /* background: var(--color-white); */
  border-radius: var(--radius);
  /* box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12); */
  padding: 6px 0;
  z-index: 110;
}


.menu-email {
  padding: 8px 16px;
  font-size: 12px;
  color: var(--color-text-muted);
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.menu-item {
  display: block;
  width: 100%;
  padding: 10px 16px;
  text-align: left;
  font-size: 14px;
  color: var(--color-text);
  transition: background 0.2s;
}

.menu-item:hover {
  background: var(--color-bg);
}

.logout-btn {
  color: var(--color-primary);
}

.menu-overlay {
  position: fixed;
  inset: 0;
  z-index: 105;
}

.cart-link {
  display: flex;
  align-items: center;
  gap: 4px;
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  background: var(--color-primary);
  color: var(--color-white);
  font-size: 11px;
  font-weight: 600;
  border-radius: 9px;
  line-height: 1;
}

@media (max-width: 768px) {
  .header-inner {
    gap: 12px;
  }

  .logo {
    font-size: 16px;
  }

  .search-box {
    max-width: none;
  }

  .nav-link:not(.cart-link):not(.register-link):not(.login-link) {
    display: none;
  }

  .user-name {
    display: none;
  }
}
</style>
