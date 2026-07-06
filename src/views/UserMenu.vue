<template>
  <div class="menu-card" role="navigation" aria-label="用户菜单">
    <!-- 用户信息头部 -->
    <div class="menu-header">
      <div class="avatar">👤</div>
      <div class="user-info">
        <div class="user-name">{{ userName }}</div>
        <div class="user-email">{{ userEmail }}</div>
      </div>
    </div>

    <!-- 菜单列表 -->
    <div class="menu-list">
      <!-- 我的主页 -->
      <a
        href="#"
        class="menu-item"
        :class="{ active: activeKey === 'home' }"
        @click.prevent="setActive('home')"
      >
        <span class="icon"><i class="fas fa-home"></i></span>
        <span class="label">我的主页</span>
        <span class="arrow"><i class="fas fa-chevron-right"></i></span>
      </a>

      <!-- 我的订单 -->
      <a
        href="#"
        class="menu-item"
        :class="{ active: activeKey === 'orders' }"
        @click.prevent="setActive('orders')"
      >
        <span class="icon"><i class="fas fa-receipt"></i></span>
        <span class="label">我的订单</span>
        <span class="arrow"><i class="fas fa-chevron-right"></i></span>
      </a>

      <div class="menu-divider"></div>

      <!-- 优惠券 -->
      <a
        href="#"
        class="menu-item"
        :class="{ active: activeKey === 'coupons' }"
        @click.prevent="setActive('coupons')"
      >
        <span class="icon"><i class="fas fa-ticket-alt"></i></span>
        <span class="label">优惠券</span>
        <span class="arrow"><i class="fas fa-chevron-right"></i></span>
      </a>

      <!-- 我的收藏 -->
      <a
        href="#"
        class="menu-item"
        :class="{ active: activeKey === 'favorites' }"
        @click.prevent="setActive('favorites')"
      >
        <span class="icon"><i class="fas fa-heart"></i></span>
        <span class="label">我的收藏</span>
        <span class="arrow"><i class="fas fa-chevron-right"></i></span>
      </a>

      <div class="menu-divider"></div>

      <!-- 退出登录（危险操作） -->
      <a
        href="#"
        class="menu-item danger"
        :class="{ active: activeKey === 'logout' }"
        @click.prevent="setActive('logout')"
        @click="handleLogout"
      >
        <span class="icon"><i class="fas fa-sign-out-alt"></i></span>
        <span class="label">退出登录</span>
        <span class="arrow"><i class="fas fa-chevron-right"></i></span>
      </a>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref } from 'vue'
import router from '@/router/index.js'
import { useUserStore } from '@/store/userStore'
import { ElMessage } from 'element-plus'
// 此处可改为动态数据（例如从 store 或 props 获取）
const userName = '李小明'
const userEmail = 'xiaoming@example.com'

const route = useRoute()
// const router = useRouter()

// 当前高亮菜单的标识，默认选中“我的主页”
const activeKey = ref('home')

const userStore = useUserStore()

// 点击切换激活项
const setActive = (key) => {
  activeKey.value = key
  userStore.closeUserMenu()
  // 如果需要跳转路由，可以在这里添加 router.push 逻辑
  // 例如：if (key === 'home') router.push('/home')
  if (key === "orders") {
    router.push('/orders')
  } else if (key === "home") {
    router.push('/profile')

  }

}

function handleLogout() {
  userStore.logout()
  const redirect = route.query.redirect || '/'
  console.log(redirect);
  
  ElMessage.success({
    showClose: true,
    message: '用户登出成功！',
  })
  setTimeout(() => {
    router.replace(String(redirect) + 'login')
    // router.replace('/login')
  }, 500);
  userStore.changeMenu(false)
//   router.push('/login')
}
</script>

<style scoped>
/* ===== 变量（如需全局可用可移至 :root，但 scoped 下不影响外部） ===== */
.menu-card {
  --color-bg: #f8f9fc;
  --color-card: #ffffff;
  --color-primary: #e1251b;
  --color-primary-hover: #c8161d;
  --color-text: #1a1a2e;
  --color-text-secondary: #6b7280;
  --color-text-muted: #9ca3af;
  --color-border: #e9edf4;
  --color-shadow: rgba(79, 110, 247, 0.12);
  --radius: 16px;
  --transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.menu-card {
  width: 220px;
  background: var(--color-card);
  border-radius: var(--radius);
  padding: 12px 8px;
  box-shadow:
    0 8px 30px var(--color-shadow),
    0 1px 3px rgba(0, 0, 0, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.5);
  backdrop-filter: blur(2px);
  transition: box-shadow var(--transition);
}

.menu-card:hover {
  box-shadow:
    0 16px 48px var(--color-shadow),
    0 2px 6px rgba(0, 0, 0, 0.03);
}

.menu-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 12px 14px 12px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 6px;
}

.menu-header .avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), #a78bfa);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-weight: 600;
  font-size: 16px;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(79, 110, 247, 0.3);
}

.menu-header .user-info {
  flex: 1;
  min-width: 0;
}

.menu-header .user-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text);
  line-height: 1.3;
}

.menu-header .user-email {
  font-size: 12px;
  color: var(--color-text-secondary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.menu-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 14px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-secondary);
  text-decoration: none;
  cursor: pointer;
  transition: all var(--transition);
  position: relative;
  border: none;
  background: transparent;
  width: 100%;
  text-align: left;
  font-family: inherit;
  line-height: 1.4;
}

.menu-item .icon {
  width: 32px;
  height: 32px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
  background: var(--color-bg);
  color: var(--color-text-secondary);
  transition: all var(--transition);
}

.menu-item .label {
  flex: 1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.menu-item .arrow {
  font-size: 12px;
  color: var(--color-text-muted);
  opacity: 0;
  transform: translateX(-6px);
  transition: all var(--transition);
}

.menu-item:hover {
  background: var(--color-bg);
  color: var(--color-text);
}

.menu-item:hover .icon {
  background: var(--color-primary);
  color: #fff;
  transform: scale(1.04);
  box-shadow: 0 4px 12px rgba(79, 110, 247, 0.3);
}

.menu-item:hover .arrow {
  opacity: 1;
  transform: translateX(0);
}

.menu-item.active {
  background: rgba(79, 110, 247, 0.08);
  color: var(--color-primary);
}

.menu-item.active .icon {
  background: var(--color-primary);
  color: #fff;
  box-shadow: 0 4px 12px rgba(79, 110, 247, 0.3);
}

.menu-item.active .arrow {
  opacity: 1;
  transform: translateX(0);
  color: var(--color-primary);
}

.menu-item:active {
  transform: scale(0.97);
}

.menu-divider {
  height: 1px;
  background: var(--color-border);
  margin: 6px 12px;
}

.menu-item.danger:hover .icon {
  background: #ef4444;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
}

.menu-item.danger:hover {
  color: #ef4444;
}

.menu-item.danger.active {
  background: rgba(239, 68, 68, 0.08);
  color: #ef4444;
}

.menu-item.danger.active .icon {
  background: #ef4444;
  color: #fff;
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
}

@media (max-width: 400px) {
  .menu-card {
    width: 100%;
    max-width: 300px;
  }
}
</style>