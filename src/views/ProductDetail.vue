<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/store/cartStore'
import { formatPrice } from '@/utils/format'
import ProductCard from '@/components/ProductCard.vue'
import { gridTransitionHooks } from '@/composables/useMotion'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const product = ref(null)
const loading = ref(true)
const quantity = ref(1)
const addedTip = ref(false)
const mainImageLoaded = ref(false)
const activeImageIndex = ref(0)

// 模拟多图（如果产品只有一张图，则复制几张作为演示）
const productImages = computed(() => {
  if (!product.value) return []
  const base = product.value.img
  // 如果产品有 images 数组则使用，否则用单图生成占位
  if (product.value.images?.length) return product.value.images
  return [base, base, base, base].map((url, i) => 
    url + (url.includes('?') ? '&' : '?') + 't=' + i
  )
})

const relatedProducts = computed(() =>
  cartStore.goodsList
    .filter((p) => p.id !== product.value?.id && p.category === product.value?.category)
    .slice(0, 4)
)

async function loadProduct() {
  loading.value = true
  product.value = null
  quantity.value = 1
  activeImageIndex.value = 0
  mainImageLoaded.value = false
  const data = await cartStore.fetchProductDetail(route.params.id)
  product.value = data[0]
  loading.value = false
  if (!data) {
    router.replace('/')
  }
}

onMounted(async () => {
  await cartStore.fetchProducts()
  loadProduct()
})

watch(
  () => route.params.id,
  () => {
    if (route.name === 'ProductDetail') loadProduct()
  }
)

function handleAddToCart() {
  if (!product.value) return
  cartStore.addToCart(product.value, quantity.value)
  // 将商品信息传到购物车
  console.log(product.value);
  
  addedTip.value = true
  setTimeout(() => {
    addedTip.value = false
  }, 2000)
}

function changeQty(delta) {
  const next = quantity.value + delta
  if (next >= 1 && next <= (product.value?.stock ?? 99)) {
    quantity.value = next
  }
}

function setActiveImage(index) {
  activeImageIndex.value = index
  mainImageLoaded.value = false
}
</script>

<template>
  <div class="page-container">
    <!-- ===== 加载状态 ===== -->
    <div v-if="loading" class="loading-state">
      <div class="loading-ring">
        <div class="ring"></div>
        <div class="ring ring-2"></div>
      </div>
      <p class="loading-text">加载商品详情...</p>
    </div>

    <!-- ===== 商品详情 ===== -->
    <template v-else-if="product">
      <!-- 面包屑 -->
      <nav class="breadcrumb">
        <RouterLink to="/" class="bread-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          首页
        </RouterLink>
        <span class="bread-sep">/</span>
        <span class="bread-current">{{ product.name }}</span>
      </nav>

      <!-- 主内容 -->
      <div class="detail-layout">
        <!-- ===== 左侧：图片 ===== -->
        <div class="gallery-section">
          <div class="main-image-wrap">
            <div v-if="!mainImageLoaded" class="image-skeleton" />
            <img
              :src="productImages[activeImageIndex]"
              :alt="product.name"
              class="main-image"
              :class="{ loaded: mainImageLoaded }"
              @load="mainImageLoaded = true"
            />
            <!-- 悬停放大提示 -->
            <div class="zoom-hint">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="11" y1="8" x2="11" y2="14" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </div>
            <!-- 标签 -->
            <div v-if="product.tags?.length" class="gallery-tags">
              <span v-for="tag in product.tags.slice(0, 2)" :key="tag" class="gallery-tag">
                {{ tag }}
              </span>
            </div>
          </div>

          <!-- 缩略图 -->
          <div v-if="productImages.length > 1" class="thumbnails">
            <button
              v-for="(img, index) in productImages"
              :key="index"
              class="thumb-btn"
              :class="{ active: activeImageIndex === index }"
              @click="setActiveImage(index)"
            >
              <img :src="img" :alt="`${product.name} - ${index + 1}`" />
            </button>
          </div>
        </div>

        <!-- ===== 右侧：信息 ===== -->
        <div class="info-section">
          <!-- 标签行 -->
          <div v-if="product.tags?.length" class="info-tags">
            <span v-for="tag in product.tags" :key="tag" class="info-tag">
              {{ tag }}
            </span>
          </div>

          <!-- 标题 -->
          <h1 class="product-title">{{ product.name }}</h1>

          <!-- 评分（模拟） -->
          <div class="rating-row">
            <div class="stars">
              <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= 4 }">★</span>
            </div>
            <span class="rating-score">4.8</span>
            <span class="rating-count">(1,283 评价)</span>
            <span class="rating-divider">|</span>
            <span class="sales-count">已售 {{ product.sales || 0 }} 件</span>
          </div>

          <!-- 价格 -->
          <div class="price-box">
            <div class="price-main">
              <span class="price-label">限时特惠</span>
              <span class="price-current">¥{{ formatPrice(product.price) }}</span>
              <span v-if="product.originalPrice" class="price-original">
                ¥{{ formatPrice(product.originalPrice) }}
              </span>
              <span v-if="product.originalPrice" class="price-discount">
                {{ Math.round((1 - product.price / product.originalPrice) * 100) }}% OFF
              </span>
            </div>
            <div class="price-meta">
              <span>库存：{{ product.stock ?? '充足' }}</span>
              <span>|</span>
              <span>免运费</span>
            </div>
          </div>

          <!-- 商品描述 -->
          <p class="product-desc">{{ product.description || '暂无商品描述' }}</p>

          <!-- 规格选择（UI演示） -->
          <div class="spec-section">
            <div class="spec-group">
              <span class="spec-label">颜色</span>
              <div class="spec-options">
                <button class="spec-btn active">经典黑</button>
                <button class="spec-btn">月光白</button>
                <button class="spec-btn">星空蓝</button>
              </div>
            </div>
            <div class="spec-group">
              <span class="spec-label">版本</span>
              <div class="spec-options">
                <button class="spec-btn active">标准版</button>
                <button class="spec-btn">Pro</button>
                <button class="spec-btn">Max</button>
              </div>
            </div>
          </div>

          <!-- 数量 + 操作 -->
          <div class="action-row">
            <div class="qty-control">
              <button class="qty-btn" :disabled="quantity <= 1" @click="changeQty(-1)">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
              <span class="qty-num">{{ quantity }}</span>
              <button
                class="qty-btn"
                :disabled="quantity >= (product.stock ?? 99)"
                @click="changeQty(1)"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </div>

            <button class="btn-add-cart" @click="handleAddToCart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              加入购物车
            </button>

            <RouterLink to="/cart" class="btn-view-cart">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              查看购物车
            </RouterLink>
          </div>

          <!-- 加入成功提示 -->
          <Transition name="slide-up">
            <div v-if="addedTip" class="added-tip">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              已成功加入购物车
            </div>
          </Transition>

          <!-- 服务保障 -->
          <div class="guarantees">
            <div class="guarantee-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              正品保障
            </div>
            <div class="guarantee-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
              七天退换
            </div>
            <div class="guarantee-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              极速发货
            </div>
          </div>
        </div>
      </div>

      <!-- ===== 相关推荐 ===== -->
      <section v-if="relatedProducts.length" class="related-section">
        <div class="related-header">
          <h2 class="related-title">你可能还喜欢</h2>
          <RouterLink to="/" class="related-more">查看更多 →</RouterLink>
        </div>
        <TransitionGroup
          name="grid-item"
          tag="div"
          class="related-grid"
          appear
          v-bind="gridTransitionHooks"
        >
          <div
            v-for="(item, index) in relatedProducts"
            :key="item.id"
            class="grid-item"
            :data-index="index"
          >
            <ProductCard :product="item" @add-to-cart="cartStore.addToCart(item)" />
          </div>
        </TransitionGroup>
      </section>
    </template>
  </div>
</template>

<style scoped>
/* ========== 页面容器 ========== */
.page-container {
  max-width: 1160px;
  margin: 0 auto;
  padding: 20px 16px 40px;
}

/* ========== 加载状态 ========== */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 500px;
}

.loading-ring {
  position: relative;
  width: 56px;
  height: 56px;
}

.loading-ring .ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 3px solid transparent;
  border-top-color: #e1251b;
  animation: spin 0.9s cubic-bezier(0.5, 0, 0.5, 1) infinite;
}

.loading-ring .ring-2 {
  border-top-color: #ff6b35;
  animation-duration: 1.2s;
  animation-delay: 0.2s;
  inset: 6px;
  border-width: 2px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.loading-text {
  margin-top: 20px;
  font-size: 15px;
  color: #94a3b8;
  font-weight: 500;
}

/* ========== 面包屑 ========== */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #94a3b8;
  margin-bottom: 24px;
  padding: 10px 0;
}

.bread-link {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #64748b;
  text-decoration: none;
  transition: color 0.2s ease;
}

.bread-link svg {
  width: 16px;
  height: 16px;
  stroke: #94a3b8;
}

.bread-link:hover {
  color: #e1251b;
}

.bread-link:hover svg {
  stroke: #e1251b;
}

.bread-sep {
  color: #cbd5e1;
}

.bread-current {
  color: #0f172a;
  font-weight: 500;
}

/* ========== 主布局 ========== */
.detail-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 48px;
  background: #ffffff;
  border-radius: 20px;
  padding: 36px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 8px 32px rgba(0, 0, 0, 0.06);
  margin-bottom: 48px;
}

/* ========== 左侧：图片 ========== */
.gallery-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.main-image-wrap {
  position: relative;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border-radius: 14px;
  background: #f4f5f7;
}

.image-skeleton {
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, #eceef0 30%, #f6f7f9 50%, #eceef0 70%);
  background-size: 200% 100%;
  animation: shimmer 1.6s ease-in-out infinite;
}

@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.main-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transform: scale(1.02);
  transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
              transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.main-image.loaded {
  opacity: 1;
  transform: scale(1);
}

.main-image-wrap:hover .main-image.loaded {
  transform: scale(1.04);
}

/* 放大提示 */
.zoom-hint {
  position: absolute;
  bottom: 14px;
  right: 14px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: scale(0.8);
  transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.main-image-wrap:hover .zoom-hint {
  opacity: 1;
  transform: scale(1);
}

.zoom-hint svg {
  width: 18px;
  height: 18px;
  stroke: #1a1f2b;
}

/* 图片标签 */
.gallery-tags {
  position: absolute;
  top: 14px;
  left: 14px;
  display: flex;
  gap: 6px;
  z-index: 2;
}

.gallery-tag {
  padding: 3px 14px;
  background: rgba(0, 0, 0, 0.45);
  backdrop-filter: blur(4px);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  border-radius: 4px;
  letter-spacing: 0.3px;
}

/* 缩略图 */
.thumbnails {
  display: flex;
  gap: 10px;
}

.thumb-btn {
  width: 64px;
  height: 64px;
  border: 2px solid transparent;
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.25s ease;
  flex-shrink: 0;
  background: #f4f5f7;
}

.thumb-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumb-btn:hover {
  border-color: #cbd5e1;
}

.thumb-btn.active {
  border-color: #e1251b;
  box-shadow: 0 0 0 3px rgba(225, 37, 27, 0.12);
}

/* ========== 右侧：信息 ========== */
.info-section {
  display: flex;
  flex-direction: column;
}

.info-tags {
  display: flex;
  gap: 6px;
  margin-bottom: 12px;
}

.info-tag {
  padding: 3px 14px;
  background: #fef3f2;
  color: #e1251b;
  font-size: 12px;
  font-weight: 500;
  border-radius: 4px;
}

.product-title {
  font-size: 26px;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 14px;
  line-height: 1.35;
}

/* 评分 */
.rating-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #64748b;
  margin-bottom: 18px;
}

.stars {
  display: flex;
  gap: 2px;
  font-size: 16px;
  color: #e2e8f0;
}

.star.filled {
  color: #f59e0b;
}

.rating-score {
  font-weight: 600;
  color: #0f172a;
}

.rating-count {
  color: #94a3b8;
}

.rating-divider {
  color: #e2e8f0;
}

.sales-count {
  color: #94a3b8;
}

/* ===== 价格盒子 ===== */
.price-box {
  background: linear-gradient(135deg, #faf5f4 0%, #fef3f2 100%);
  border-radius: 14px;
  padding: 18px 22px;
  margin-bottom: 18px;
  border: 1px solid rgba(225, 37, 27, 0.06);
}

.price-main {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
}

.price-label {
  font-size: 12px;
  font-weight: 600;
  color: #e1251b;
  background: #fff;
  padding: 0 10px;
  border-radius: 3px;
  line-height: 22px;
  border: 1px solid rgba(225, 37, 27, 0.12);
}

.price-current {
  font-size: 34px;
  font-weight: 800;
  color: #e1251b;
  letter-spacing: -0.5px;
}

.price-current::before {
  content: '¥';
  font-size: 18px;
  font-weight: 600;
  margin-right: 2px;
}

.price-original {
  font-size: 16px;
  color: #b5bcc8;
  text-decoration: line-through;
}

.price-discount {
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, #e1251b, #ff6b35);
  padding: 0 12px;
  border-radius: 4px;
  line-height: 24px;
}

.price-meta {
  display: flex;
  gap: 12px;
  margin-top: 8px;
  font-size: 13px;
  color: #94a3b8;
}

/* ===== 商品描述 ===== */
.product-desc {
  font-size: 15px;
  line-height: 1.7;
  color: #475569;
  margin: 0 0 20px;
  padding: 16px 0;
  border-top: 1px solid #f1f5f9;
  border-bottom: 1px solid #f1f5f9;
}

/* ===== 规格选择 ===== */
.spec-section {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 22px;
}

.spec-group {
  display: flex;
  align-items: center;
  gap: 16px;
}

.spec-label {
  font-size: 14px;
  font-weight: 500;
  color: #64748b;
  min-width: 44px;
}

.spec-options {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.spec-btn {
  padding: 6px 18px;
  border: 1.5px solid #e2e8f0;
  border-radius: 8px;
  background: #fff;
  font-size: 13px;
  font-weight: 500;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s ease;
}

.spec-btn:hover {
  border-color: #cbd5e1;
  background: #f8fafc;
}

.spec-btn.active {
  border-color: #e1251b;
  background: #fef3f2;
  color: #e1251b;
}

/* ===== 操作行 ===== */
.action-row {
  display: flex;
  align-items: center;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}

.qty-control {
  display: flex;
  align-items: center;
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
  flex-shrink: 0;
}

.qty-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: #fff;
  font-size: 18px;
  color: #0f172a;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-btn svg {
  width: 16px;
  height: 16px;
  stroke: #0f172a;
}

.qty-btn:hover:not(:disabled) {
  background: #f1f5f9;
}

.qty-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.qty-num {
  width: 48px;
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  color: #0f172a;
  border-left: 1.5px solid #e2e8f0;
  border-right: 1.5px solid #e2e8f0;
  line-height: 40px;
  user-select: none;
}

.btn-add-cart {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 24px;
  height: 44px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #e1251b, #ff6b35);
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 0 4px 20px rgba(225, 37, 27, 0.25);
}

.btn-add-cart svg {
  width: 20px;
  height: 20px;
  stroke: #fff;
}

.btn-add-cart:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(225, 37, 27, 0.35);
}

.btn-add-cart:active {
  transform: scale(0.96);
}

.btn-view-cart {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 20px;
  height: 44px;
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  background: #fff;
  color: #64748b;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  transition: all 0.25s ease;
}

.btn-view-cart svg {
  width: 18px;
  height: 18px;
  stroke: #64748b;
}

.btn-view-cart:hover {
  border-color: #e1251b;
  color: #e1251b;
  background: #fef3f2;
}

.btn-view-cart:hover svg {
  stroke: #e1251b;
}

/* ===== 加入成功提示 ===== */
.added-tip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  background: #f0fdf4;
  border-radius: 10px;
  color: #15803d;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid #bbf7d0;
}

.added-tip svg {
  width: 20px;
  height: 20px;
  stroke: #15803d;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.slide-up-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.slide-up-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

/* ===== 服务保障 ===== */
.guarantees {
  display: flex;
  gap: 24px;
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px solid #f1f5f9;
}

.guarantee-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #94a3b8;
}

.guarantee-item svg {
  width: 18px;
  height: 18px;
  stroke: #94a3b8;
}

/* ========== 相关推荐 ========== */
.related-section {
  margin-top: 8px;
}

.related-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.related-title {
  font-size: 20px;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.related-title::before {
  content: '';
  display: inline-block;
  width: 4px;
  height: 20px;
  background: linear-gradient(135deg, #e1251b, #ff6b35);
  border-radius: 2px;
  margin-right: 12px;
  vertical-align: middle;
}

.related-more {
  font-size: 14px;
  color: #94a3b8;
  text-decoration: none;
  transition: color 0.2s ease;
}

.related-more:hover {
  color: #e1251b;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
}

.grid-item {
  animation: fadeUp 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.grid-item[data-index="0"] {
  animation-delay: 0.05s;
}
.grid-item[data-index="1"] {
  animation-delay: 0.1s;
}
.grid-item[data-index="2"] {
  animation-delay: 0.15s;
}
.grid-item[data-index="3"] {
  animation-delay: 0.2s;
}

@keyframes fadeUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ========== 响应式 ========== */
@media (max-width: 992px) {
  .detail-layout {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 24px;
  }

  .gallery-section {
    max-width: 500px;
    margin: 0 auto;
  }
}

@media (max-width: 768px) {
  .page-container {
    padding: 12px 12px 30px;
  }

  .detail-layout {
    padding: 16px;
    border-radius: 16px;
    gap: 24px;
  }

  .product-title {
    font-size: 20px;
  }

  .price-current {
    font-size: 28px;
  }

  .price-box {
    padding: 14px 16px;
  }

  .action-row {
    flex-direction: column;
    width: 100%;
  }

  .qty-control {
    width: 100%;
  }

  .qty-btn {
    flex: 1;
  }

  .qty-num {
    flex: 2;
  }

  .btn-add-cart {
    width: 100%;
    flex: none;
  }

  .btn-view-cart {
    width: 100%;
    flex: none;
  }

  .spec-group {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .guarantees {
    flex-wrap: wrap;
    gap: 12px;
  }

  .related-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }

  .thumb-btn {
    width: 48px;
    height: 48px;
  }
}

@media (max-width: 480px) {
  .related-grid {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .price-current {
    font-size: 24px;
  }

  .price-label {
    font-size: 11px;
    line-height: 20px;
  }

  .price-discount {
    font-size: 11px;
    line-height: 20px;
    padding: 0 8px;
  }

  .rating-row {
    font-size: 12px;
    flex-wrap: wrap;
  }

  .stars {
    font-size: 14px;
  }

  .product-title {
    font-size: 18px;
  }

  .product-desc {
    font-size: 14px;
    padding: 12px 0;
  }

  .spec-btn {
    font-size: 12px;
    padding: 4px 14px;
  }

  .guarantee-item {
    font-size: 12px;
  }

  .guarantee-item svg {
    width: 16px;
    height: 16px;
  }
}
</style>