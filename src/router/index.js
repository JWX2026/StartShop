import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import Cart from '@/views/Cart.vue'
import ProductDetail from '@/views/ProductDetail.vue'
import Login from '@/views/Login.vue'
import Register from '@/views/Register.vue'
import { useUserStore } from '@/store/userStore'
import { ElMessage } from 'element-plus'
import Orders from '@/views/Orders.vue'
import Profile from '@/views/Profile.vue'
import EditProfile from '@/views/EditProfile.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home,
    },
    {
      path: '/product/:id',
      name: 'ProductDetail',
      component: ProductDetail,
      meta: { requiresAuth: true },
    },
    {
      path: '/cart',
      name: 'Cart',
      component: Cart,
      // 核心：标记该路由需要登录鉴权
      meta: { requiresAuth: true, title: 'shopcart' }
    },
    {
      path: '/login',
      name: 'Login',
      component: Login,
    },
    {
      path: '/register',
      name: 'Register',
      component: Register,
    },
    {
      path:'/profile',
      name:'/profile',
      component:Profile
    },
    {
      path:'/orders',
      name:'/orders',
      component:Orders
    },{
      path:'/EditProfile',
      name:'EditProfile',
      component:EditProfile
    }
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to, from, next) => {
  // 在守卫内部实例化 store, 保证 Pinia 已完成持久化数据恢复
  const userStore = useUserStore()    
  
  // 判断 目标页面 是否需要登录
  if (to.meta.requiresAuth) {   //需要登录：检验是否已登录
    if (userStore.isLoggedIn) {
      next()   //已登录，直接放行
    } else {
        // next({
        //   name: 'Login',
        //   query: { redirect: to.fullPath }
        // })
        ElMessage.error({
          showClose: true,
          message: '未登录！请先前往登录！',
        })
        setTimeout(() => {
          next({
            name: 'Login',
            query: { redirect: to.fullPath }
          })
        }, 400)
    }
  } else {
    next()  //不需要登录的页面，直接放行
  }
})



export default router
