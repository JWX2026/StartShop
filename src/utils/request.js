import axios from 'axios'
import { getToken, clearAuth } from '@/utils/auth'

const service = axios.create({
  baseURL: 'http://localhost:5050',
  timeout: 10000,
})

let isRedirecting = false

service.interceptors.request.use(
  (config) => {
    // 公开接口白名单，不需要鉴权
    const whiteList = ['/login', '/register']
    const token = getToken()
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }
    if (!whiteList.includes(config.url) && token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

service.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      clearAuth()
      if (!window.location.pathname.includes('/login')) {
        window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`
      }
      // 延迟重置标志，避免短时间重复触发
      setTimeout(() => { isRedirecting = false }, 1000)
    }
    console.error('接口请求失败：', error.message)
    return Promise.reject(error)
  }
)

export default service
