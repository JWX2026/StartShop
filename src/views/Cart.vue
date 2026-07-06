<script setup>
import { computed, ref } from 'vue'
import CartItem from '@/components/CartItem.vue'
import { useCartStore } from '@/store/cartStore'

const cartStore = useCartStore()
const isCheckingOut = ref(false)

const cartList = computed(() => cartStore.cartList)
const isAllChecked = computed(() => cartStore.isAllChecked)
const totalPrice = computed(() => cartStore.totalPrice)
const selectedCount = computed(() => cartStore.selectedCount)
const isEmpty = computed(() => cartList.value.length === 0)
const hasSelected = computed(() => selectedCount.value > 0)

function handleToggleAll(event) {
  cartStore.toggleAllChecked(event.target.checked)
}

function handleCheckout() {
  if (!hasSelected.value) return
  isCheckingOut.value = true
  // 模拟结算跳转
  setTimeout(() => {
    isCheckingOut.value = false
    // router.push('/checkout')
  }, 800)
}
</script>

<template>
  <div class="page-container cart-page">
    <!-- 头部 -->
    <div class="cart-header">
      <h1 class="page-title">🛒 购物车</h1>
      <span v-if="!isEmpty" class="cart-count">{{ cartList.length }} 件商品</span>
    </div>

    <Transition name="fade-switch" mode="out-in">
      <!-- 空状态 -->
      <div v-if="isEmpty" key="empty" class="empty-state">
        <div class="empty-illustration">
          <div class="empty-icon-wrap">
            <span class="empty-icon">🛒</span>
          </div>
          <div class="empty-ring"></div>
        </div>
        <h3 class="empty-title">购物车空空的</h3>
        <p class="empty-desc">快去挑选心仪的商品吧</p>
        <RouterLink to="/" class="btn-shop">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          去逛逛
        </RouterLink>
      </div>

      <!-- 购物车列表 -->
      <div v-else key="list" class="cart-content">
        <!-- 工具栏 -->
        <Transition name="toolbar-slide" appear>
          <div class="cart-toolbar">
            <label class="select-all">
              <input type="checkbox" :checked="isAllChecked" @change="handleToggleAll" />
              <span class="checkmark"></span>
              <span class="select-label">全选</span>
            </label>
            <div class="toolbar-actions">
              <button
                class="btn-clear"
                :disabled="!hasSelected"
                @click="cartStore.clearSelected"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
                删除选中
                <span v-if="hasSelected" class="clear-count">({{ selectedCount }})</span>
              </button>
            </div>
          </div>
        </Transition>

        <!-- 商品列表 -->
        <TransitionGroup name="cart-item" tag="div" class="cart-list">
          <CartItem
            v-for="(item, index) in cartList"
            :key="item.id"
            :item="item"
            :index="index"
            @toggle-check="cartStore.toggleChecked"
            @increase="cartStore.increaseQuantity"
            @decrease="cartStore.decreaseQuantity"
            @remove="cartStore.removeItem"
          />
        </TransitionGroup>

        <!-- 底部结算栏 -->
        <Transition name="footer-slide" appear>
          <div class="cart-footer">
            <div class="footer-left">
              <span class="selected-info">
                已选 <strong>{{ selectedCount }}</strong> 件商品
              </span>
              <span class="divider">|</span>
              <span class="total-info">
                合计
                <span class="total-price">¥{{ totalPrice }}</span>
              </span>
            </div>
            <button
              class="btn-checkout"
              :disabled="!hasSelected || isCheckingOut"
              @click="handleCheckout"
            >
              <span v-if="isCheckingOut" class="btn-spinner"></span>
              <span v-else>去结算</span>
              <svg v-if="!isCheckingOut" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </Transition>
      </div>
    </Transition>

    <!-- 底部安全提示 -->
    <div v-if="!isEmpty" class="security-badge">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
      交易安全 · 正品保障 · 七天退换
    </div>
  </div>
</template>

<style scoped>
/* ========== 页面容器 ========== */
.page-container {
  max-width: 880px;
  margin: 0 auto;
  padding: 20px 16px 40px;
}

.cart-page {
  animation: fadeInUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
}

/* ========== 头部 ========== */
.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.page-title {
  font-size: 26px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
  letter-spacing: -0.3px;
}

.cart-count {
  font-size: 14px;
  color: #94a3b8;
  background: #f1f5f9;
  padding: 4px 16px;
  border-radius: 20px;
  font-weight: 500;
}

/* ========== 空状态 ========== */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 20px;
  background: #ffffff;
  border-radius: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 8px 32px rgba(0, 0, 0, 0.05);
  min-height: 420px;
}

.empty-illustration {
  position: relative;
  margin-bottom: 28px;
}

.empty-icon-wrap {
  width: 96px;
  height: 96px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
  border-radius: 50%;
  position: relative;
  z-index: 1;
  animation: float 3.5s ease-in-out infinite;
}

.empty-icon {
  font-size: 48px;
}

.empty-ring {
  position: absolute;
  inset: -12px;
  border-radius: 50%;
  border: 2px dashed #e2e8f0;
  animation: spin-ring 20s linear infinite;
}

@keyframes spin-ring {
  to {
    transform: rotate(360deg);
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.empty-title {
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 8px;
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
  padding: 12px 36px;
  border: none;
  border-radius: 14px;
  background: linear-gradient(135deg, #e1251b, #ff6b35);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 0 4px 20px rgba(225, 37, 27, 0.25);
}

.btn-shop svg {
  width: 20px;
  height: 20px;
  stroke: #fff;
}

.btn-shop:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 32px rgba(225, 37, 27, 0.35);
}

.btn-shop:active {
  transform: scale(0.96);
}

/* ========== 工具栏 ========== */
.cart-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  background: #ffffff;
  border-radius: 14px;
  margin-bottom: 14px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.04);
}

.select-all {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  color: #0f172a;
  user-select: none;
}

.select-all input {
  display: none;
}

.checkmark {
  width: 20px;
  height: 20px;
  border: 2px solid #cbd5e1;
  border-radius: 6px;
  position: relative;
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  flex-shrink: 0;
}

.select-all input:checked + .checkmark {
  background: linear-gradient(135deg, #e1251b, #ff6b35);
  border-color: #e1251b;
}

.select-all input:checked + .checkmark::after {
  content: '';
  position: absolute;
  left: 6px;
  top: 3px;
  width: 6px;
  height: 10px;
  border: 2px solid #fff;
  border-top: none;
  border-left: none;
  transform: rotate(45deg);
}

.select-label {
  font-weight: 500;
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-clear {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 16px;
  border: none;
  border-radius: 8px;
  background: transparent;
  font-size: 13px;
  font-weight: 500;
  color: #94a3b8;
  cursor: pointer;
  transition: all 0.25s ease;
}

.btn-clear svg {
  width: 16px;
  height: 16px;
  stroke: #94a3b8;
}

.btn-clear:hover:not(:disabled) {
  background: #fef3f2;
  color: #e1251b;
}

.btn-clear:hover:not(:disabled) svg {
  stroke: #e1251b;
}

.btn-clear:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.clear-count {
  font-weight: 600;
}

/* ========== 商品列表 ========== */
.cart-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: relative;
}

.cart-item-enter-active {
  transition: all 0.45s cubic-bezier(0.34, 1.2, 0.64, 1);
  transition-delay: calc(var(--item-index, 0) * 50ms);
}

.cart-item-leave-active {
  transition: all 0.3s ease;
}

.cart-item-enter-from {
  opacity: 0;
  transform: translateX(-24px) scale(0.96);
}

.cart-item-leave-to {
  opacity: 0;
  transform: translateX(24px) scale(0.96);
}

.cart-item-move {
  transition: transform 0.35s ease;
}

/* ========== 底部结算栏 ========== */
.cart-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 20px;
  padding: 16px 24px;
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 24px rgba(0, 0, 0, 0.06);
  position: sticky;
  bottom: 0;
  z-index: 10;
}

.footer-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.selected-info {
  font-size: 14px;
  color: #64748b;
}

.selected-info strong {
  color: #e1251b;
  font-weight: 700;
}

.divider {
  color: #e2e8f0;
}

.total-info {
  font-size: 14px;
  color: #64748b;
}

.total-price {
  font-size: 24px;
  font-weight: 800;
  color: #e1251b;
  margin-left: 4px;
  letter-spacing: -0.3px;
}

.total-price::before {
  content: '¥';
  font-size: 16px;
  font-weight: 600;
  margin-right: 1px;
}

.btn-checkout {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 40px;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #e1251b, #ff6b35);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 0 4px 20px rgba(225, 37, 27, 0.25);
}

.btn-checkout svg {
  width: 18px;
  height: 18px;
  stroke: #fff;
}

.btn-checkout:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(225, 37, 27, 0.35);
}

.btn-checkout:active:not(:disabled) {
  transform: scale(0.96);
}

.btn-checkout:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

.btn-spinner {
  width: 20px;
  height: 20px;
  border: 2.5px solid rgba(255, 255, 255, 0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* ========== 安全标识 ========== */
.security-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 20px;
  font-size: 13px;
  color: #94a3b8;
}

.security-badge svg {
  width: 16px;
  height: 16px;
  stroke: #94a3b8;
}

/* ========== 过渡动画 ========== */
.fade-switch-enter-active,
.fade-switch-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.fade-switch-enter-from {
  opacity: 0;
  transform: translateY(16px);
}

.fade-switch-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

.toolbar-slide-enter-active {
  transition: all 0.5s cubic-bezier(0.34, 1.2, 0.64, 1);
}

.toolbar-slide-enter-from {
  opacity: 0;
  transform: translateY(-16px);
}

.footer-slide-enter-active {
  transition: all 0.5s cubic-bezier(0.34, 1.2, 0.64, 1);
  transition-delay: 0.1s;
}

.footer-slide-enter-from {
  opacity: 0;
  transform: translateY(24px);
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ========== 响应式 ========== */
@media (max-width: 768px) {
  .page-container {
    padding: 16px 12px 30px;
  }

  .cart-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
    margin-bottom: 18px;
  }

  .page-title {
    font-size: 22px;
  }

  .cart-toolbar {
    padding: 12px 16px;
    flex-wrap: wrap;
    gap: 10px;
  }

  .cart-footer {
    flex-direction: column;
    gap: 14px;
    padding: 16px 18px;
    border-radius: 14px;
  }

  .footer-left {
    width: 100%;
    justify-content: space-between;
  }

  .btn-checkout {
    width: 100%;
    justify-content: center;
    padding: 14px;
    font-size: 15px;
  }

  .total-price {
    font-size: 20px;
  }

  .empty-state {
    padding: 60px 16px;
    min-height: 340px;
  }

  .empty-icon-wrap {
    width: 76px;
    height: 76px;
  }

  .empty-icon {
    font-size: 38px;
  }

  .empty-title {
    font-size: 18px;
  }

  .security-badge {
    font-size: 12px;
    flex-wrap: wrap;
    gap: 6px;
  }
}

@media (max-width: 480px) {
  .page-title {
    font-size: 20px;
  }

  .cart-toolbar {
    padding: 10px 14px;
    border-radius: 12px;
  }

  .select-label {
    font-size: 13px;
  }

  .btn-clear {
    font-size: 12px;
    padding: 4px 12px;
  }

  .btn-clear svg {
    width: 14px;
    height: 14px;
  }

  .cart-footer {
    padding: 14px 14px;
    border-radius: 12px;
  }

  .selected-info {
    font-size: 13px;
  }

  .total-info {
    font-size: 13px;
  }

  .total-price {
    font-size: 18px;
  }

  .btn-checkout {
    font-size: 14px;
    padding: 12px;
    border-radius: 10px;
  }

  .empty-state {
    padding: 40px 12px;
    min-height: 280px;
  }

  .empty-icon-wrap {
    width: 64px;
    height: 64px;
  }

  .empty-icon {
    font-size: 32px;
  }

  .empty-title {
    font-size: 16px;
  }

  .empty-desc {
    font-size: 13px;
  }

  .btn-shop {
    font-size: 13px;
    padding: 10px 28px;
  }

  .security-badge {
    font-size: 11px;
  }

  .security-badge svg {
    width: 14px;
    height: 14px;
  }
}
</style>