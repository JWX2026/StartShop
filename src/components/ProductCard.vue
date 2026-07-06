<script setup>
import { ref } from 'vue'
import { formatPrice } from '@/utils/format'

defineProps({
  product: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['add-to-cart'])

const added = ref(false)
const imgLoaded = ref(false)
const isLiked = ref(false)

function handleAdd(event) {
  event.preventDefault()
  event.stopPropagation()
  emit('add-to-cart')
  added.value = true
  if (navigator.vibrate) navigator.vibrate(10)
  setTimeout(() => {
    added.value = false
  }, 1800)
}

function toggleLike(event) {
  event.preventDefault()
  event.stopPropagation()
  isLiked.value = !isLiked.value
}

// 随机的热度和评价
const rating = ref((Math.random() * 2 + 3).toFixed(1))
const reviewCount = ref(Math.floor(Math.random() * 800) + 50)
</script>

<template>
  <article class="product-card">
    <RouterLink :to="`/product/${product.id}`" class="card-link">
      <!-- 图片 -->
      <div class="image-wrap">
        <div v-if="!imgLoaded" class="image-skeleton" />
        <img
          :src="product.images[0]"
          :alt="product.name"
          class="product-image"
          :class="{ loaded: imgLoaded }"
          loading="lazy"
          @load="imgLoaded = true"
        />

        <!-- 标签 -->
        <div v-if="product.tags?.length" class="tags">
          <span v-for="tag in product.tags.slice(0, 2)" :key="tag" class="tag">
            {{ tag }}
          </span>
        </div>

        <!-- 收藏 -->
        <button class="favorite" :class="{ liked: isLiked }" @click.prevent="toggleLike">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>

        <!-- 悬停遮罩 -->
        <div class="overlay">
          <span class="view-btn">查看详情 →</span>
        </div>
      </div>

      <!-- 信息 -->
      <div class="info">
        <div class="name-row">
          <h3 class="name">{{ product.name }}</h3>

        </div>

        <div class="price-row">
          <span class="price">{{ formatPrice(product.price) }}</span>
          <span v-if="product.originalPrice" class="price-old">
            ¥{{ formatPrice(product.originalPrice) }}
          </span>
          <span v-if="product.originalPrice" class="discount">
            {{ Math.round((1 - product.price / product.originalPrice) * 100) }}%
          </span>
        </div>

        <div class="meta" style="position: relative;">
          <div>
            <span v-if="product.sales" class="sales">已售 {{ product.sales }}</span>
            <!-- <span class="reviews">{{ reviewCount }} 评价</span> -->
          </div>
          <div class="rating-mini" style="position: absolute;right: 0;">
            <span class="star">★</span>
            <span>{{ rating }}</span>
        </div>
        </div>
      </div>
    </RouterLink>

    <!-- 底部按钮 -->
    <!-- <div class="actions">
      <button class="btn-cart" :class="{ added }" @click="handleAdd">
        <span class="cart-content">
          <Transition name="flip" mode="out-in">
            <span v-if="added" key="ok" class="cart-label">
              <span class="check">✓</span> 已加入
            </span>
            <span v-else key="add" class="cart-label">
              <span class="cart-icon">🛒</span> 加入购物车
            </span>
          </Transition>
        </span>
      </button>
    </div> -->
  </article>
</template>

<style scoped>
/* ===== 卡片 ===== */
.product-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #ffffff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 16px rgba(0, 0, 0, 0.04);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
              box-shadow 0.4s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.07), 0 2px 8px rgba(0, 0, 0, 0.04);
}

.card-link {
  display: block;
  text-decoration: none;
  flex: 1;
}

/* ===== 图片 ===== */
.image-wrap {
  position: relative;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background: #f4f5f7;
}

.image-skeleton {
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, #eceef0 30%, #f6f7f9 50%, #eceef0 70%);
  background-size: 200% 100%;
  animation: shimmer 1.6s ease-in-out infinite;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transform: scale(1.02);
  transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.product-image.loaded {
  opacity: 1;
  transform: scale(1);
}

.product-card:hover .product-image.loaded {
  transform: scale(1.03);
}

/* ===== 标签 ===== */
.tags {
  position: absolute;
  top: 12px;
  left: 12px;
  display: flex;
  gap: 6px;
  z-index: 2;
}

.tag {
  padding: 2px 12px;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  color: #fff;
  font-size: 11px;
  font-weight: 500;
  border-radius: 4px;
  letter-spacing: 0.3px;
}

/* ===== 收藏 ===== */
.favorite {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 2;
  width: 34px;
  height: 34px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.favorite svg {
  width: 17px;
  height: 17px;
  stroke: #9aa3b2;
  fill: transparent;
  transition: all 0.3s ease;
}

.favorite:hover {
  background: #ffffff;
  transform: scale(1.06);
}

.favorite:hover svg {
  stroke: #e1251b;
}

.favorite.liked {
  background: #fef3f2;
}

.favorite.liked svg {
  stroke: #e1251b;
  fill: #e1251b;
  animation: pop 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes pop {
  0% { transform: scale(1); }
  40% { transform: scale(1.25); }
  100% { transform: scale(1); }
}

/* ===== 悬停遮罩 ===== */
.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.35s ease;
}

.product-card:hover .overlay {
  opacity: 1;
}

.view-btn {
  padding: 6px 20px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(8px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.3px;
  transform: translateY(8px);
  opacity: 0;
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
              opacity 0.35s ease;
}

.product-card:hover .view-btn {
  transform: translateY(0);
  opacity: 1;
}

/* ===== 信息 ===== */
.info {
  padding: 14px 16px 10px;
}

.name-row {
  /* display: flex;
  justify-content: space-between; */
  /* align-items: baseline; */
  gap: 10px;
  margin-bottom: 6px;
}

.name {
  height: 40px;
  text-align: left;
  font-size: 15px;
  font-weight: 500;
  color: #1a1f2b;
  margin: 0;
  /* overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap; */
  white-space: normal; /* 浏览器默认值就是自动换行，可显式声明 */
  word-break: break-all; /* 可选：长单词/长数字也能强制换行，避免溢出 */
  flex: 1;
  transition: color 0.25s ease;
}

.product-card:hover .name {
  color: #e1251b;
}

.rating-mini {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 13px;
  font-weight: 500;
  color: #1a1f2b;
  flex-shrink: 0;
}

.rating-mini .star {
  color: #f59e0b;
  font-size: 14px;
}

/* ===== 价格 ===== */
.price-row {
  display: flex;
  align-items: baseline;
  gap: 8px 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.price {
  font-size: 20px;
  font-weight: 700;
  color: #e1251b;
  letter-spacing: -0.3px;
}

.price::before {
  content: '¥';
  font-size: 14px;
  font-weight: 600;
  margin-right: 1px;
}

.price-old {
  font-size: 13px;
  color: #b5bcc8;
  text-decoration: line-through;
}

.discount {
  font-size: 12px;
  font-weight: 600;
  color: #e1251b;
  background: #fef3f2;
  padding: 0 8px;
  border-radius: 4px;
  line-height: 20px;
}

/* ===== 元数据 ===== */
.meta {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 12px;
  color: #9aa3b2;
}

.meta .sales {
  color: #6b7a8f;
}

/* ===== 底部按钮 ===== */
.actions {
  padding: 0 16px 14px;
  margin-top: auto;
}

.btn-cart {
  width: 100%;
  padding: 10px 0;
  border: none;
  border-radius: 10px;
  background: #f1f4f9;
  color: #1a1f2b;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.btn-cart:hover {
  background: #e8ecf2;
}

.btn-cart.added {
  background: #e8f5e9;
  color: #2e7d32;
}

.cart-content {
  display: flex;
  justify-content: center;
  align-items: center;
}

.cart-label {
  display: flex;
  align-items: center;
  gap: 6px;
}

.cart-icon {
  font-size: 16px;
}

.check {
  font-size: 16px;
  font-weight: 700;
}

/* ===== 切换动画 ===== */
.flip-enter-active,
.flip-leave-active {
  transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.flip-enter-from {
  opacity: 0;
  transform: translateY(6px) scale(0.95);
}

.flip-leave-to {
  opacity: 0;
  transform: translateY(-6px) scale(0.95);
}

/* ===== 动画 ===== */
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

/* ===== 响应式 ===== */
@media (max-width: 768px) {
  .info {
    padding: 12px 14px 8px;
  }
  .price {
    font-size: 18px;
  }
  .name {
    font-size: 14px;
  }
  .btn-cart {
    font-size: 13px;
    padding: 9px 0;
  }
}

@media (max-width: 480px) {
  .product-card {
    border-radius: 12px;
  }
  .info {
    padding: 10px 12px 6px;
  }
  .price {
    font-size: 17px;
  }
  .name {
    font-size: 13px;
  }
  .btn-cart {
    font-size: 12px;
    padding: 8px 0;
    border-radius: 8px;
  }
  .favorite {
    width: 30px;
    height: 30px;
    top: 8px;
    right: 8px;
  }
  .favorite svg {
    width: 15px;
    height: 15px;
  }
  .tag {
    font-size: 10px;
    padding: 1px 10px;
  }
  .discount {
    font-size: 11px;
    line-height: 18px;
  }
}
</style>