<script setup>
import { ref, computed } from 'vue'

const activeTab = ref('all')

const tabs = [
  { id: 'all', name: '全部' },
  { id: 'pending', name: '待付款' },
  { id: 'shipped', name: '待发货' },
  { id: 'receiving', name: '待收货' },
  { id: 'review', name: '待评价' },
]

const orders = ref([
  {
    id: 'ORD20241201001',
    status: 'pending',
    createTime: '2024-12-01 14:30',
    items: [
      {
        id: 1,
        name: '无线蓝牙耳机',
        price: 299.0,
        img: 'https://picsum.photos/seed/product1/100/100',
        num: 1,
      },
    ],
    totalPrice: 299.0,
  },
  {
    id: 'ORD20241128002',
    status: 'shipped',
    createTime: '2024-11-28 09:15',
    items: [
      {
        id: 2,
        name: '机械键盘',
        price: 459.0,
        img: 'https://picsum.photos/seed/product2/100/100',
        num: 1,
      },
      {
        id: 7,
        name: '无线鼠标',
        price: 159.0,
        img: 'https://picsum.photos/seed/product7/100/100',
        num: 1,
      },
    ],
    totalPrice: 618.0,
  },
  {
    id: 'ORD20241120003',
    status: 'receiving',
    createTime: '2024-11-20 16:45',
    items: [
      {
        id: 3,
        name: '便携充电宝',
        price: 129.0,
        img: 'https://picsum.photos/seed/product3/100/100',
        num: 2,
      },
    ],
    totalPrice: 258.0,
  },
  {
    id: 'ORD20241115004',
    status: 'review',
    createTime: '2024-11-15 11:20',
    items: [
      {
        id: 6,
        name: '护眼台灯',
        price: 199.0,
        img: 'https://picsum.photos/seed/product6/100/100',
        num: 1,
      },
    ],
    totalPrice: 199.0,
  },
])

const filteredOrders = computed(() => {
  if (activeTab.value === 'all') {
    return orders.value
  }
  return orders.value.filter((order) => order.status === activeTab.value)
})

function getStatusText(status) {
  const map = {
    pending: '待付款',
    shipped: '待发货',
    receiving: '待收货',
    review: '待评价',
    completed: '已完成',
    cancelled: '已取消',
  }
  return map[status] || status
}

function getStatusClass(status) {
  const map = {
    pending: 'status-pending',
    shipped: 'status-shipped',
    receiving: 'status-receiving',
    review: 'status-review',
    completed: 'status-completed',
    cancelled: 'status-cancelled',
  }
  return map[status] || ''
}

function getStatusIcon(status) {
  const map = {
    pending: '⏳',
    shipped: '📦',
    receiving: '🚚',
    review: '⭐',
    completed: '✅',
    cancelled: '❌',
  }
  return map[status] || '📋'
}
</script>

<template>
  <div class="orders">
    <!-- 头部 -->
    <header class="orders-header">
      <div class="header-bg">
        <div class="bg-blob blob-1"></div>
        <div class="bg-blob blob-2"></div>
      </div>
      <div class="header-inner">
        <button class="back-btn" @click="$router.back()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <div class="header-content">
          <h1 class="page-title">我的订单</h1>
          <p class="page-subtitle">共 {{ filteredOrders.length }} 笔订单</p>
        </div>
        <div class="header-right"></div>
      </div>
    </header>

    <!-- 标签栏 -->
    <div class="tabs-container">
      <div class="tabs-inner">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          class="tab-item"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id"
        >
          <span class="tab-name">{{ tab.name }}</span>
          <span class="tab-indicator"></span>
        </button>
      </div>
    </div>

    <div class="page-container">
      <!-- 空状态 -->
      <div v-if="filteredOrders.length === 0" class="empty-state">
        <div class="empty-illustration">
          <div class="empty-icon">📦</div>
          <div class="empty-ring"></div>
        </div>
        <h3 class="empty-title">暂无订单</h3>
        <p class="empty-desc">快去逛逛心仪的商品吧</p>
        <button class="btn-shop" @click="$router.push('/')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          去购物
        </button>
      </div>

      <!-- 订单列表 -->
      <div v-else class="orders-list">
        <div v-for="order in filteredOrders" :key="order.id" class="order-card">
          <!-- 订单头部 -->
          <div class="order-header">
            <div class="order-info">
              <span class="order-id">#{{ order.id.slice(-8) }}</span>
              <span class="order-time">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {{ order.createTime }}
              </span>
            </div>
            <div class="order-status" :class="getStatusClass(order.status)">
              <span class="status-icon">{{ getStatusIcon(order.status) }}</span>
              {{ getStatusText(order.status) }}
            </div>
          </div>

          <!-- 商品列表 -->
          <div class="order-items">
            <div
              v-for="(item, index) in order.items"
              :key="item.id"
              class="order-item"
              :class="{ 'has-more': index === 0 && order.items.length > 1 }"
            >
              <div class="item-img-wrapper">
                <img :src="item.img" :alt="item.name" class="item-img" />
                <span v-if="index === 0 && order.items.length > 1" class="item-more">
                  +{{ order.items.length - 1 }}
                </span>
              </div>
              <div class="item-info">
                <h4 class="item-name">{{ item.name }}</h4>
                <div class="item-meta">
                  <span class="item-price">¥{{ item.price.toFixed(2) }}</span>
                  <span class="item-num">×{{ item.num }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 订单底部 -->
          <div class="order-footer">
            <div class="order-total">
              <span class="total-label">共 {{ order.items.length }} 件商品 合计</span>
              <span class="total-price">¥{{ order.totalPrice.toFixed(2) }}</span>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="order-actions">
            <button
              v-if="order.status === 'pending'"
              class="action-btn primary"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2v4M12 22v-4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M22 12h-4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
              去付款
            </button>
            <button
              v-if="order.status === 'receiving'"
              class="action-btn primary"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              确认收货
            </button>
            <button
              v-if="order.status === 'review'"
              class="action-btn primary"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              去评价
            </button>
            <button v-if="order.status === 'pending'" class="action-btn outline">
              取消订单
            </button>
            <button class="action-btn ghost">
              查看详情
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ===== 全局重置 ===== */
.orders {
  min-height: 100vh;
  background: #f5f6fa;
}

/* ===== 头部 ===== */
.orders-header {
  position: relative;
  background: linear-gradient(135deg, #e1251b 0%, #ff6b35 100%);
  padding: 20px 16px 28px;
  overflow: hidden;
}

.header-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.bg-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.3;
}

.blob-1 {
  width: 300px;
  height: 300px;
  background: #ff8a65;
  top: -120px;
  right: -80px;
  animation: float 8s ease-in-out infinite;
}

.blob-2 {
  width: 200px;
  height: 200px;
  background: #fbbf24;
  bottom: -60px;
  left: -60px;
  animation: float 10s ease-in-out infinite reverse;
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

.header-inner {
  position: relative;
  z-index: 1;
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 16px;
}

.back-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  color: #fff;
  cursor: pointer;
  transition: all 0.25s ease;
  flex-shrink: 0;
}

.back-btn svg {
  width: 20px;
  height: 20px;
  stroke: #fff;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(1.05);
}

.back-btn:active {
  transform: scale(0.94);
}

.header-content {
  flex: 1;
}

.page-title {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  margin: 0;
  letter-spacing: -0.3px;
}

.page-subtitle {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
  margin: 2px 0 0;
}

.header-right {
  width: 40px;
  flex-shrink: 0;
}

/* ===== 标签栏 ===== */
.tabs-container {
  position: sticky;
  top: 0;
  z-index: 90;
  background: #fff;
  border-bottom: 1px solid #f1f5f9;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
}

.tabs-inner {
  max-width: 820px;
  margin: 0 auto;
  display: flex;
  padding: 0 4px;
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.tabs-inner::-webkit-scrollbar {
  display: none;
}

.tab-item {
  position: relative;
  flex: 1;
  min-width: 60px;
  padding: 16px 12px 14px;
  border: none;
  background: transparent;
  font-size: 14px;
  font-weight: 500;
  color: #94a3b8;
  cursor: pointer;
  transition: color 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.tab-item:hover {
  color: #0f172a;
}

.tab-item.active {
  color: #e1251b;
}

.tab-indicator {
  width: 20px;
  height: 3px;
  border-radius: 4px;
  background: transparent;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}

.tab-item.active .tab-indicator {
  background: linear-gradient(90deg, #e1251b, #ff6b35);
  width: 28px;
}

.tab-name {
  font-size: 14px;
}

/* ===== 容器 ===== */
.page-container {
  max-width: 820px;
  margin: 0 auto;
  padding: 16px;
}

/* ===== 空状态 ===== */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 420px;
  padding: 40px 20px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.05);
}

.empty-illustration {
  position: relative;
  margin-bottom: 24px;
}

.empty-icon {
  font-size: 72px;
  line-height: 1;
  position: relative;
  z-index: 1;
  animation: float-icon 3s ease-in-out infinite;
}

@keyframes float-icon {
  0%,
  100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-12px) scale(1.05);
  }
}

.empty-ring {
  position: absolute;
  inset: -16px;
  border-radius: 50%;
  border: 2px dashed #e2e8f0;
  animation: spin-ring 20s linear infinite;
}

@keyframes spin-ring {
  to {
    transform: rotate(360deg);
  }
}

.empty-title {
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 6px;
}

.empty-desc {
  font-size: 15px;
  color: #94a3b8;
  margin: 0 0 28px;
}

.btn-shop {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 32px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #e1251b, #ff6b35);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(225, 37, 27, 0.3);
}

.btn-shop svg {
  width: 20px;
  height: 20px;
  stroke: #fff;
}

.btn-shop:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 32px rgba(225, 37, 27, 0.4);
}

.btn-shop:active {
  transform: scale(0.96);
}

/* ===== 订单列表 ===== */
.orders-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.order-card {
  background: #fff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.order-card:hover {
  box-shadow: 0 4px 28px rgba(0, 0, 0, 0.09);
  transform: translateY(-2px);
}

/* ===== 订单头部 ===== */
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
}

.order-info {
  display: flex;
  align-items: center;
  gap: 14px;
}

.order-id {
  font-size: 13px;
  font-weight: 600;
  color: #0f172a;
  font-family: 'SF Mono', monospace;
  letter-spacing: 0.5px;
}

.order-time {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #94a3b8;
}

.order-time svg {
  width: 14px;
  height: 14px;
  stroke: #94a3b8;
}

.order-status {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 13px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
}

.status-icon {
  font-size: 14px;
}

.status-pending {
  color: #e1251b;
  background: #fef3f2;
}

.status-shipped {
  color: #f59e0b;
  background: #fffbeb;
}

.status-receiving {
  color: #3b82f6;
  background: #eff6ff;
}

.status-review {
  color: #8b5cf6;
  background: #f5f3ff;
}

.status-completed {
  color: #22c55e;
  background: #f0fdf4;
}

.status-cancelled {
  color: #94a3b8;
  background: #f1f5f9;
}

/* ===== 商品列表 ===== */
.order-items {
  padding: 12px 20px;
}

.order-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 8px 0;
}

.order-item.has-more {
  padding-bottom: 4px;
}

.item-img-wrapper {
  position: relative;
  flex-shrink: 0;
}

.item-img {
  width: 68px;
  height: 68px;
  border-radius: 12px;
  object-fit: cover;
  background: #f1f5f9;
  border: 1px solid #f1f5f9;
}

.item-more {
  position: absolute;
  inset: 0;
  border-radius: 12px;
  background: rgba(15, 23, 42, 0.7);
  backdrop-filter: blur(4px);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-name {
  font-size: 14px;
  font-weight: 500;
  color: #0f172a;
  margin: 0 0 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.item-meta {
  display: flex;
  align-items: center;
  gap: 12px;
}

.item-price {
  font-size: 15px;
  font-weight: 700;
  color: #e1251b;
}

.item-num {
  font-size: 13px;
  color: #94a3b8;
}

/* ===== 订单底部 ===== */
.order-footer {
  display: flex;
  justify-content: flex-end;
  padding: 8px 20px 0;
  border-top: 1px solid #f1f5f9;
}

.order-total {
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding: 12px 0 8px;
}

.total-label {
  font-size: 13px;
  color: #94a3b8;
}

.total-price {
  font-size: 20px;
  font-weight: 800;
  color: #e1251b;
  letter-spacing: -0.3px;
}

.total-price::before {
  content: '¥';
  font-size: 14px;
  font-weight: 600;
  margin-right: 1px;
}

/* ===== 操作按钮 ===== */
.order-actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
  padding: 14px 20px 18px;
  border-top: 1px solid #f1f5f9;
  flex-wrap: wrap;
}

.action-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 8px 18px;
  border: none;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s ease;
}

.action-btn svg {
  width: 16px;
  height: 16px;
}

.action-btn.primary {
  background: linear-gradient(135deg, #e1251b, #ff6b35);
  color: #fff;
  box-shadow: 0 2px 12px rgba(225, 37, 27, 0.25);
}

.action-btn.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 24px rgba(225, 37, 27, 0.35);
}

.action-btn.primary:active {
  transform: scale(0.96);
}

.action-btn.outline {
  background: transparent;
  color: #64748b;
  border: 1.5px solid #e2e8f0;
}

.action-btn.outline:hover {
  border-color: #e1251b;
  color: #e1251b;
  background: #fef3f2;
}

.action-btn.ghost {
  background: transparent;
  color: #94a3b8;
}

.action-btn.ghost:hover {
  color: #0f172a;
  background: #f1f5f9;
}

.action-btn.ghost svg {
  width: 14px;
  height: 14px;
  stroke: #94a3b8;
  transition: transform 0.2s ease;
}

.action-btn.ghost:hover svg {
  stroke: #0f172a;
  transform: translateX(2px);
}

/* ===== 响应式 ===== */
@media (max-width: 768px) {
  .orders-header {
    padding: 16px 12px 24px;
  }

  .page-title {
    font-size: 20px;
  }

  .tab-item {
    padding: 14px 8px 12px;
    min-width: 50px;
  }

  .tab-name {
    font-size: 13px;
  }

  .page-container {
    padding: 12px;
  }

  .order-header {
    flex-wrap: wrap;
    gap: 6px;
    padding: 14px 16px;
  }

  .order-info {
    flex-wrap: wrap;
    gap: 8px;
  }

  .order-status {
    font-size: 12px;
    padding: 2px 10px;
  }

  .order-items {
    padding: 8px 16px;
  }

  .item-img {
    width: 60px;
    height: 60px;
  }

  .item-name {
    font-size: 13px;
  }

  .item-price {
    font-size: 14px;
  }

  .order-footer {
    padding: 6px 16px 0;
  }

  .total-price {
    font-size: 18px;
  }

  .order-actions {
    padding: 12px 16px 16px;
    gap: 8px;
  }

  .action-btn {
    font-size: 12px;
    padding: 6px 14px;
    flex: 1;
    min-width: calc(50% - 4px);
  }

  .action-btn.ghost {
    flex: 0.5;
    min-width: auto;
  }
}

@media (max-width: 480px) {
  .header-content {
    flex: 1;
  }

  .page-title {
    font-size: 18px;
  }

  .page-subtitle {
    font-size: 12px;
  }

  .back-btn {
    width: 36px;
    height: 36px;
  }

  .back-btn svg {
    width: 18px;
    height: 18px;
  }

  .header-right {
    width: 36px;
  }

  .order-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .order-status {
    align-self: flex-start;
  }

  .order-actions {
    flex-direction: column;
  }

  .action-btn {
    width: 100%;
    flex: none;
  }

  .action-btn.ghost {
    width: 100%;
    flex: none;
  }

  .empty-icon {
    font-size: 56px;
  }

  .empty-title {
    font-size: 18px;
  }
}
</style>