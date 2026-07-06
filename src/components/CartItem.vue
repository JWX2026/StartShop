<script setup>
import { computed, onMounted } from 'vue'
import { formatPrice } from '@/utils/format'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  index: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['toggle-check', 'increase', 'decrease', 'remove'])

const subtotal = computed(() => formatPrice(props.item.price * props.item.num))

// function show (){
//   console.log(item);
  
// }
</script>

<template>
  <div class="cart-item" :style="{ '--item-index': index }">
    <label class="check-col">
      <input
        type="checkbox"
        :checked="item.checked"
        @change="emit('toggle-check', item.id)"
      />
    </label>

    <div class="img-col">
      <RouterLink :to="`/product/${item.id}`">
        <!-- <button @click="show">666</button> -->
        <img :src="item.images" :alt="item.name" class="product-img" />
      </RouterLink>
    </div>

    <div class="info-col">
      <RouterLink :to="`/product/${item.id}`" class="product-name">{{ item.name }}</RouterLink>
      <p class="product-price">¥{{ formatPrice(item.price) }}</p>
    </div>

    <div class="qty-col">
      <button
        class="qty-btn"
        :disabled="item.num <= 1"
        @click="emit('decrease', item.id)"
      >
        −
      </button>
      <span class="qty-num">{{ item.num }}</span>
      <button class="qty-btn" @click="emit('increase', item.id)">+</button>
    </div>

    <div class="subtotal-col">
      <span class="subtotal">¥{{ subtotal }}</span>
    </div>

    <div class="action-col">
      <button class="remove-btn" @click="emit('remove', item.id)">删除</button>
    </div>
  </div>
</template>

<style scoped>
.cart-item {
  display: grid;
  grid-template-columns: 40px 80px 1fr 120px 100px 60px;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: var(--color-white);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.cart-item:hover {
  transform: translateX(4px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.check-col {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.product-img {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  background: var(--color-bg);
  transition: transform 0.3s ease;
}

.cart-item:hover .product-img {
  transform: scale(1.05);
}

.product-name {
  display: block;
  font-size: 15px;
  font-weight: 500;
  margin-bottom: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.2s;
}

.product-name:hover {
  color: var(--color-primary);
}

.product-price {
  color: var(--color-text-secondary);
  font-size: 13px;
}

.qty-col {
  display: flex;
  align-items: center;
  gap: 0;
  border: 1px solid var(--color-border);
  border-radius: 4px;
  overflow: hidden;
  width: fit-content;
}

.qty-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  font-size: 16px;
  color: var(--color-text);
  transition: background 0.2s, transform 0.15s;
}

.qty-btn:active:not(:disabled) {
  transform: scale(0.9);
}

.qty-btn:hover:not(:disabled) {
  background: var(--color-border);
}

.qty-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.qty-num {
  width: 40px;
  text-align: center;
  font-size: 14px;
  border-left: 1px solid var(--color-border);
  border-right: 1px solid var(--color-border);
  line-height: 32px;
}

.subtotal {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-primary);
}

.remove-btn {
  color: var(--color-text-muted);
  font-size: 13px;
  transition: color 0.2s;
}

.remove-btn:hover {
  color: var(--color-primary);
}

@media (max-width: 768px) {
  .cart-item {
    grid-template-columns: 32px 64px 1fr;
    grid-template-rows: auto auto;
  }

  .qty-col,
  .subtotal-col,
  .action-col {
    grid-column: 3;
  }

  .qty-col {
    justify-self: start;
  }

  .subtotal-col {
    justify-self: end;
    grid-row: 1;
  }

  .action-col {
    justify-self: end;
    grid-row: 2;
  }
}
</style>
