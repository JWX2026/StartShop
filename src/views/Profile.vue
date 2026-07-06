<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/userStore'
import { useCartStore } from '@/store/cartStore'

const router = useRouter()
const userStore = useUserStore()
const cartStore = useCartStore()

const userInfo = computed(() => userStore.userInfo)
const username = computed(() => userStore.username)
const cartCount = computed(() => cartStore.cartTotalCount)

function goToEditProfile() {
  router.push('/EditProfile')
}

function goToCart(){  
  router.push('/cart');
}


function goToOrders(){  
  router.push('/orders');
}
</script>

<template>
  <div class="profile">
    <!-- 头部背景装饰 -->
    <div class="header-bg">
      <div class="bg-blob blob-1"></div>
      <div class="bg-blob blob-2"></div>
      <div class="bg-blob blob-3"></div>
    </div>

    <div class="profile-header">
      <div class="profile-card">
        <div class="avatar-wrapper">
          <div class="avatar-ring">
            <div class="avatar">
              {{ username.charAt(0).toUpperCase() }}
            </div>
          </div>
          <div class="avatar-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        </div>
        <div class="profile-info">
          <h2 class="profile-name">{{ username }}</h2>
          <p class="profile-email">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            {{ userInfo?.email || '未绑定邮箱' }}
          </p>
          <div class="profile-tag">
            <span class="tag-dot"></span>
            已认证
          </div>
        </div>
        <button class="edit-btn" @click="goToEditProfile">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
          编辑资料
        </button>
      </div>
    </div>

    <div class="page-container">
      <!-- 个人信息卡片 -->
      <div class="info-card">
        <div class="info-header">
          <span class="info-title">👤 个人资料</span>
          <button class="info-edit" @click="goToEditProfile">编辑</button>
        </div>
        <div class="info-content">
          <div class="info-row">
            <span class="info-label">昵称</span>
            <span class="info-value">{{ username }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">性别</span>
            <span class="info-value">{{ userInfo?.gender || '未设置' }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">生日</span>
            <span class="info-value">{{ userInfo?.birthday || '未设置' }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">邮箱</span>
            <span class="info-value">{{ userInfo?.email || '未绑定' }}</span>
          </div>
          <div class="info-row">
            <span class="info-label">简介</span>
            <span class="info-value">{{ userInfo?.bio || '这个人很懒，什么都没写~' }}</span>
          </div>
          <div class="info-row" v-if="userInfo?.interests && userInfo.interests.length">
            <span class="info-label">兴趣</span>
            <div class="info-tags">
              <span v-for="interest in userInfo.interests" :key="interest" class="info-tag">{{ interest }}</span>
            </div>
          </div>
        </div>
      </div>
      <!-- 统计卡片 -->
      <div class="stats-grid">
        <div class="stat-item stat-item-1" @click="goToCart">
          <div class="stat-icon">🛒</div>
          <div class="stat-content">
            <div class="stat-value">{{ cartCount }}</div>
            <div class="stat-label">购物车</div>
          </div>
          <div class="stat-trend">+{{ Math.floor(Math.random() * 5) }}</div>
        </div>
        <div class="stat-item stat-item-2" @click="goToOrders">
          <div class="stat-icon">📦</div>
          <div class="stat-content">
            <div class="stat-value">0</div>
            <div class="stat-label">我的订单</div>
          </div>
          <div class="stat-trend">待收货</div>
        </div>
        <div class="stat-item stat-item-3">
          <div class="stat-icon">❤️</div>
          <div class="stat-content">
            <div class="stat-value">0</div>
            <div class="stat-label">收藏</div>
          </div>
          <div class="stat-trend">+0</div>
        </div>
        <div class="stat-item stat-item-4">
          <div class="stat-icon">🎫</div>
          <div class="stat-content">
            <div class="stat-value">0</div>
            <div class="stat-label">优惠券</div>
          </div>
          <div class="stat-trend">可用</div>
        </div>
      </div>

      <!-- 服务菜单 -->
      <div class="menu-section">
        <div class="section-header">
          <span class="section-title">我的服务</span>
          <span class="section-more">全部 ›</span>
        </div>
        <div class="menu-grid">
          <RouterLink to="/orders" class="menu-grid-item">
            <div class="menu-grid-icon" style="background: #fef3f2; color: #e1251b">📦</div>
            <span>我的订单</span>
          </RouterLink>
          <div class="menu-grid-item">
            <div class="menu-grid-icon" style="background: #fef3f2; color: #e1251b">❤️</div>
            <span>我的收藏</span>
          </div>
          <div class="menu-grid-item">
            <div class="menu-grid-icon" style="background: #fef3f2; color: #e1251b">🎫</div>
            <span>优惠券</span>
          </div>
          <div class="menu-grid-item">
            <div class="menu-grid-icon" style="background: #fef3f2; color: #e1251b">📍</div>
            <span>收货地址</span>
          </div>
          <div class="menu-grid-item">
            <div class="menu-grid-icon" style="background: #fef3f2; color: #e1251b">💳</div>
            <span>支付设置</span>
          </div>
          <div class="menu-grid-item">
            <div class="menu-grid-icon" style="background: #fef3f2; color: #e1251b">🎁</div>
            <span>积分商城</span>
          </div>
        </div>
      </div>

      <!-- 账户设置 -->
      <div class="menu-section">
        <div class="section-header">
          <span class="section-title">账户设置</span>
        </div>
        <div class="menu-list">
          <div class="menu-item" @click="goToEditProfile">
            <span class="menu-icon">⚙️</span>
            <span class="menu-text">账号设置</span>
            <span class="menu-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </div>
          <div class="menu-item">
            <span class="menu-icon">🔔</span>
            <span class="menu-text">消息通知</span>
            <span class="menu-badge">3</span>
            <span class="menu-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </div>
          <div class="menu-item">
            <span class="menu-icon">🛡️</span>
            <span class="menu-text">隐私安全</span>
            <span class="menu-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </div>
          <div class="menu-item">
            <span class="menu-icon">ℹ️</span>
            <span class="menu-text">关于我们</span>
            <span class="menu-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </div>
        </div>
      </div>

      <!-- 退出按钮 -->
      <button class="logout-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        退出登录
      </button>
    </div>
  </div>
</template>

<style scoped>
.profile {
  min-height: 100vh;
  background: #f5f6fa;
  padding-bottom: 40px;
  position: relative;
}

/* ===== 头部背景装饰 ===== */
.header-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 280px;
  overflow: hidden;
  pointer-events: none;
  z-index: 0;
}

.bg-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
}

.blob-1 {
  width: 300px;
  height: 300px;
  background: #ff6b35;
  top: -80px;
  right: -60px;
  animation: float 8s ease-in-out infinite;
}

.blob-2 {
  width: 200px;
  height: 200px;
  background: #e1251b;
  top: 40px;
  left: -40px;
  animation: float 10s ease-in-out infinite reverse;
}

.blob-3 {
  width: 150px;
  height: 150px;
  background: #ff8a65;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  animation: float 6s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(20px, -20px) scale(1.1);
  }
}

/* ===== 头部卡片 ===== */
.profile-header {
  position: relative;
  z-index: 1;
  padding: 30px 20px 20px;
  background: linear-gradient(135deg, #e1251b 0%, #ff6b35 100%);
  border-radius: 0 0 32px 32px;
  box-shadow: 0 8px 32px rgba(225, 37, 27, 0.35);
}

.profile-card {
  max-width: var(--max-width, 1200px);
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 20px;
  color: #fff;
}

.avatar-wrapper {
  position: relative;
  flex-shrink: 0;
}

.avatar-ring {
  width: 92px;
  height: 92px;
  border-radius: 50%;
  padding: 3px;
  background: conic-gradient(from 0deg, rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.8));
  animation: spin 8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 38px;
  font-weight: 700;
  border: 2px solid rgba(255, 255, 255, 0.3);
  transition: transform 0.3s ease;
}

.avatar:hover {
  transform: scale(1.05);
}

.avatar-badge {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 26px;
  height: 26px;
  background: #22c55e;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid #e1251b;
  box-shadow: 0 2px 8px rgba(34, 197, 94, 0.4);
}

.avatar-badge svg {
  width: 14px;
  height: 14px;
  color: #fff;
}

.profile-info {
  flex: 1;
  min-width: 0;
}

.profile-name {
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 4px;
  letter-spacing: -0.5px;
}

.profile-email {
  font-size: 14px;
  opacity: 0.85;
  display: flex;
  align-items: center;
  gap: 6px;
}

.profile-email svg {
  width: 16px;
  height: 16px;
  opacity: 0.7;
}

.profile-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  padding: 3px 12px 3px 8px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(4px);
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.tag-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4ade80;
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(0.8);
  }
}

.edit-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 24px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.edit-btn svg {
  width: 18px;
  height: 18px;
}

.edit-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.edit-btn:active {
  transform: scale(0.96);
}

/* ===== 容器 ===== */
.page-container {
  max-width: 950px;
  margin: 0 auto;
  padding: 20px 16px 0;
  position: relative;
  z-index: 1;
}

/* 个人信息卡片 */
.info-card {
  background: #fff;
  border-radius: 20px;
  padding: 20px 24px;
  margin-bottom: 20px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.3s ease;
}

.info-card:hover {
  box-shadow: 0 4px 28px rgba(0, 0, 0, 0.09);
}

.info-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f1f5f9;
}

.info-title {
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
}

.info-edit {
  padding: 4px 16px;
  border: none;
  border-radius: 16px;
  background: #f1f5f9;
  color: #0f172a;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.info-edit:hover {
  background: #e2e8f0;
}

.info-content {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.info-row {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.info-label {
  min-width: 56px;
  font-size: 14px;
  color: #94a3b8;
  font-weight: 500;
  flex-shrink: 0;
}

.info-value {
  font-size: 14px;
  color: #0f172a;
  word-break: break-word;
}

.info-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.info-tag {
  padding: 2px 12px;
  border-radius: 12px;
  background: #f1f5f9;
  font-size: 12px;
  color: #0f172a;
}

@media (max-width: 768px) {
  .info-card {
    padding: 16px;
  }

  .info-row {
    flex-direction: column;
    gap: 4px;
  }

  .info-label {
    min-width: auto;
  }
}

/* ===== 统计卡片 ===== */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

.stat-item {
  background: #fff;
  border-radius: 16px;
  padding: 16px 18px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
  cursor: default;
  position: relative;
  overflow: hidden;
}

.stat-item::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  border-radius: 0 0 4px 4px;
}

.stat-item-1::after {
  background: linear-gradient(90deg, #e1251b, #ff6b35);
}
.stat-item-2::after {
  background: linear-gradient(90deg, #2563eb, #60a5fa);
}
.stat-item-3::after {
  background: linear-gradient(90deg, #dc2626, #f87171);
}
.stat-item-4::after {
  background: linear-gradient(90deg, #16a34a, #4ade80);
}

.stat-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.10);
}

.stat-icon {
  font-size: 28px;
  flex-shrink: 0;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
  border-radius: 12px;
}

.stat-content {
  flex: 1;
  min-width: 0;
}

.stat-value {
  font-size: 26px;
  font-weight: 800;
  color: #0f172a;
  line-height: 1.2;
  letter-spacing: -0.5px;
}

.stat-label {
  font-size: 13px;
  color: #94a3b8;
  font-weight: 500;
}

.stat-trend {
  font-size: 12px;
  font-weight: 600;
  padding: 2px 10px;
  border-radius: 10px;
  background: #f1f5f9;
  color: #64748b;
  flex-shrink: 0;
}

/* ===== 菜单区块 ===== */
.menu-section {
  background: #fff;
  border-radius: 20px;
  margin-bottom: 16px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.3s ease;
}

.menu-section:hover {
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 20px 14px;
  border-bottom: 1px solid #f1f5f9;
}

.section-title {
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
}

.section-more {
  font-size: 13px;
  color: #94a3b8;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.2s;
}

.section-more:hover {
  color: #e1251b;
}

/* ===== 九宫格菜单 ===== */
.menu-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 16px 0 8px;
}

.menu-grid-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 12px 8px 16px;
  font-size: 13px;
  color: #334155;
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 8px;
  text-decoration: none;
}

.menu-grid-item:hover {
  background: #f8fafc;
  transform: scale(1.02);
}

.menu-grid-item:active {
  transform: scale(0.96);
}

.menu-grid-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  transition: transform 0.3s ease;
}

.menu-grid-item:hover .menu-grid-icon {
  transform: translateY(-2px) scale(1.05);
}

.menu-grid-item span {
  font-weight: 500;
}

/* ===== 列表菜单 ===== */
.menu-list {
  display: flex;
  flex-direction: column;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 16px 20px;
  font-size: 15px;
  color: #0f172a;
  transition: all 0.2s ease;
  border-bottom: 1px solid #f1f5f9;
  cursor: pointer;
  text-decoration: none;
  gap: 12px;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:hover {
  background: #f8fafc;
  padding-left: 24px;
}

.menu-icon {
  font-size: 20px;
  width: 28px;
  text-align: center;
  flex-shrink: 0;
}

.menu-text {
  flex: 1;
  font-weight: 500;
}

.menu-badge {
  background: #e1251b;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  padding: 2px 10px;
  border-radius: 10px;
  min-width: 20px;
  text-align: center;
}

.menu-arrow {
  color: #cbd5e1;
  display: flex;
  align-items: center;
  transition: transform 0.2s ease;
}

.menu-arrow svg {
  width: 18px;
  height: 18px;
}

.menu-item:hover .menu-arrow {
  transform: translateX(4px);
  color: #94a3b8;
}

/* ===== 退出按钮 ===== */
.logout-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px;
  background: #fff;
  border: none;
  border-radius: 20px;
  font-size: 15px;
  font-weight: 600;
  color: #ef4444;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  margin-top: 8px;
}

.logout-btn svg {
  width: 20px;
  height: 20px;
}

.logout-btn:hover {
  background: #fef2f2;
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(239, 68, 68, 0.15);
}

.logout-btn:active {
  transform: scale(0.98);
}

/* ===== 响应式 ===== */
@media (max-width: 768px) {
  .profile-header {
    padding: 24px 16px 20px;
    border-radius: 0 0 24px 24px;
  }

  .profile-card {
    flex-wrap: wrap;
    justify-content: center;
    text-align: center;
    gap: 14px;
  }

  .profile-info {
    flex: 0 0 100%;
    text-align: center;
  }

  .profile-name {
    font-size: 22px;
  }

  .profile-email {
    justify-content: center;
  }

  .profile-tag {
    justify-content: center;
  }

  .edit-btn {
    padding: 8px 16px;
    font-size: 13px;
  }

  .avatar-ring {
    width: 76px;
    height: 76px;
  }

  .avatar {
    font-size: 30px;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  .stat-item {
    padding: 14px 14px;
  }

  .stat-value {
    font-size: 22px;
  }
}

@media (max-width: 480px) {
  .menu-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .menu-grid-icon {
    width: 42px;
    height: 42px;
    font-size: 18px;
  }

  .menu-grid-item {
    font-size: 12px;
    padding: 8px 4px 12px;
  }

  .stat-icon {
    width: 40px;
    height: 40px;
    font-size: 22px;
  }

  .stat-value {
    font-size: 20px;
  }
}
</style>