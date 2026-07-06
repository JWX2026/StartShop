const CART_STORAGE_KEY = 'shopping-cart-data'


// 统一处理为「保留两位小数」的格式，是电商、商城项目里最常用的金额展示
export function formatPrice(price) {
  // toFixed(2) 作用是将数字保留指定的小数位数，并以字符串形式返回
  return Number(price).toFixed(2)
}


export function saveCart(data) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(data))
  } catch {
    // ignore quota / private mode errors
  }
}

export function loadCart() {
  try {
    // 将购物车信息存储到本地localStorage
    const raw = localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}
