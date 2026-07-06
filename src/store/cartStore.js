import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { formatPrice, saveCart, loadCart } from '@/utils/format'
import { getProductList, getProductDetail } from '@/api/product'
// import { products as localProducts } from '@/data/products'

export const useCartStore = defineStore('cart', () => {
  const cartList = ref(loadCart())
  const goodsList = ref([])
  const loading = ref(false)
  const searchKeyword = ref('')
  const activeCategory = ref('all')
  const goimgList = ref([
    {'id':1,imgUrl:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1000&h=400&fit=crop'},
    {'id':2,imgUrl:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000&h=400&fit=crop'},
    {'id':3,imgUrl:'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1000&h=400&fit=crop'},
    {'id':4,imgUrl:'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1000&h=400&fit=crop'},
    {'id':5,imgUrl:'https://images.unsplash.com/photo-1557821552-17105176677c?w=1000&h=400&fit=crop'},
    {'id':6,imgUrl:'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1000&h=400&fit=crop'},
  ])


  function persist() {
    saveCart(cartList.value)
  }

  const cartTotalCount = computed(() =>
    cartList.value.reduce((sum, item) => sum + item.num, 0)
  )

  const isAllChecked = computed(
    () => cartList.value.length > 0 && cartList.value.every((item) => item.checked)
  )

  const selectedList = computed(() => cartList.value.filter((item) => item.checked))

  const totalPrice = computed(() => {
    const total = selectedList.value.reduce(
      (sum, item) => sum + item.price * item.num,
      0
    )
    return formatPrice(total)
  })

  const selectedCount = computed(() =>
    selectedList.value.reduce((sum, item) => sum + item.num, 0)
  )

  const filteredGoods = computed(() => {
    const kw = searchKeyword.value.trim().toLowerCase()
    return goodsList.value.filter((p) => {
      const matchCategory =
        activeCategory.value === 'all' || p.category === activeCategory.value
      const matchKeyword =
        !kw ||
        p.name.toLowerCase().includes(kw) ||
        (p.description && p.description.toLowerCase().includes(kw)) ||
        (p.tags && p.tags.some((t) => t.toLowerCase().includes(kw)))
      return matchCategory && matchKeyword
    })
  })

  function addToCart(product, quantity = 1) {
    const existing = cartList.value.find((item) => item.id === product.id)
    if (existing) {
      existing.num += quantity
    } else {
      cartList.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        images: product.images[0],
        num: quantity,
        checked: true,
      })
    }
    persist()
  }

  function toggleChecked(id) {
    const item = cartList.value.find((entry) => entry.id === id)
    if (item) {
      item.checked = !item.checked
      persist()
    }
  }

  function toggleAllChecked(checked) {
    cartList.value.forEach((item) => {
      item.checked = checked
    })
    persist()
  }

  function increaseQuantity(id) {
    const item = cartList.value.find((entry) => entry.id === id)
    if (item) {
      item.num += 1
      persist()
    }
  }

  function decreaseQuantity(id) {
    const item = cartList.value.find((entry) => entry.id === id)
    if (item && item.num > 1) {
      item.num -= 1
      persist()
    }
  }

  function removeItem(id) {
    cartList.value = cartList.value.filter((item) => item.id !== id)
    persist()
  }

  function clearSelected() {
    cartList.value = cartList.value.filter((item) => !item.checked)
    persist()
  }

  function setSearchKeyword(keyword) {
    searchKeyword.value = keyword
  }

  function setActiveCategory(category) {
    activeCategory.value = category
  }

  async function fetchProducts(page,pageSize) {
    // 获取商品
    // if (goodsList.value.length > 0) return
    loading.value = true
    console.log("fetchProducts里面的页数"+page);
    
    try {
      const data = await getProductList(page,pageSize)
      console.log(page,pageSize);
      
      console.log("接口返回："+data);
      goodsList.value = data.data.list ?? data
    } catch {
    } finally {
      loading.value = false
    }
  }

  async function fetchProductDetail(id) {
    // 获取商品详情
    try {
      const data = await getProductDetail(id)
      return data.data ?? data
    } catch {
      // return getLocalProduct(id)
    }
  }

  return {
    goimgList,
    cartList,
    goodsList,
    loading,
    searchKeyword,
    activeCategory,
    filteredGoods,
    cartTotalCount,
    isAllChecked,
    totalPrice,
    selectedCount,
    addToCart,
    toggleChecked,
    toggleAllChecked,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearSelected,
    setSearchKeyword,
    setActiveCategory,
    fetchProducts,
    fetchProductDetail,
  }
})
