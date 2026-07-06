import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { loginApi, registerApi , updateUserApi } from '@/api/auth'
import {
  saveAuth,
  loadAuth,
  clearAuth,
  loadUsers,
  saveUsers,
  initDemoUsers,
} from '@/utils/auth'
import dayjs from 'dayjs'

export const useUserStore = defineStore('user', () => {
  const token = ref('')
  const userInfo = ref([])
 
  const isLoggedIn = computed(() => !!token.value)
  const username = computed(() => userInfo.value?.nickname || userInfo.value?.username || '')
  // 是否显示菜单
  const showUserMenu = ref(true)

  // 修改是否显示菜单
  function changeMenu(value){
    showUserMenu.value = value
  }
  
  
  function toggleUserMenu() {
    showUserMenu.value = !showUserMenu.value    
  }

  // 关闭用户菜单
  function closeUserMenu() {
    showUserMenu.value = false
  }

  function setSession(authData) {
    token.value = authData.token
    userInfo.value = authData.userInfo
    saveAuth(authData)
  }

  // function restoreSession() {
  //   initDemoUsers()
  //   const saved = loadAuth()
  //   if (saved?.token && saved?.user) {
  //     token.value = saved.token
  //     userInfo.value = saved.user
  //   }
  // }

  function logout() {
    // 退出登录删除本地token认证
    token.value = ''
    userInfo.value = null
    clearAuth()
    // isLoggedIn.value = false
  }

  // 本地 注册 和 登录 保险代码
  // function localLogin({ username: name, password }) {
  //   initDemoUsers()
  //   const users = loadUsers()
  //   const user = users.find((u) => u.username === name.trim())
  //   if (!user) {
  //     throw new Error('用户名不存在')
  //   }
  //   if (user.password !== password) {
  //     throw new Error('密码错误')
  //   }
  //   const authData = {
  //     token: `local_${user.id}_${Date.now()}`,
  //     user: {
  //       id: user.id,
  //       username: user.username,
  //       nickname: user.nickname || user.username,
  //       email: user.email,
  //     },
  //   }
  //   // 存到本地 localstroge
  //   setSession(authData)
  //   return authData
  // }

  // function localRegister({ username: name, password, email, nickname }) {
  //   initDemoUsers()
  //   const trimmedName = name.trim()
  //   const users = loadUsers()
  //   if (users.some((u) => u.username === trimmedName)) {
  //     throw new Error('用户名已被注册')
  //   }
  //   if (users.some((u) => u.email === email.trim())) {
  //     throw new Error('邮箱已被注册')
  //   }
  //   const newUser = {
  //     id: Date.now(),
  //     username: trimmedName,
  //     password,
  //     email: email.trim(),
  //     nickname: nickname?.trim() || trimmedName,
  //   }
  //   users.push(newUser)
  //   saveUsers(users)
  //   const authData = {
  //     token: `local_${newUser.id}_${Date.now()}`,
  //     user: {
  //       id: newUser.id,
  //       username: newUser.username,
  //       nickname: newUser.nickname,
  //       email: newUser.email,
  //     },
  //   }
  //   setSession(authData)
  //   return authData
  // }
  

  // 登录账号
  async function login(form) {
    // form 表单传输 username 和 password 两个参数过来
    try {
      // 访问后端登录接口
      const res = await loginApi({
        username: form.username.trim(),
        password: form.password,
      })
      console.log(res);
      if (res.code === 200) {
        userInfo.value = res.data.userInfo
        // 单独格式化生日字段
        if (userInfo.value.birthday) {
          userInfo.value.birthday = dayjs(userInfo.value.birthday).format('YYYY-MM-DD')
        }
      }
      const authData = {
        token: res.data.token ?? res.data?.token,
        userInfo: userInfo.value,
      }
      if (!authData.token || !authData.userInfo) {
        throw new Error('登录响应格式异常')
      }
      console.log(authData);

      // 将登录信息存到 pinia 和 localstroage
      setSession(authData)
      // return authData
    } catch {
      throw new Error('404服务器响应异常！请稍后尝试')
    }
  }
  

  // 注册账号
  async function register(form) {
    // from 表单传输 username, password, email, nilkname 四个参数过来
    try {
      const res = await registerApi({
        username: form.username.trim(),
        password: form.password,
        email: form.email.trim(),
        nickname: form.nickname?.trim() || form.username.trim(),
      })
      const authData = {
        token: res.token ?? res.data?.token,
        user: res.user ?? res.data?.user,
      }
      if (!authData.token || !authData.user) {
        throw new Error('注册响应格式异常')
      }
      setSession(authData)
      
      return authData
    } catch {
      throw new Error('404服务器响应异常！请稍后尝试')
    }
  }
  
  // 处理登出

  // 更新用户信息
  async function updateUserInfo(newInfo) {
    try{
      console.log(newInfo);
      const res = await updateUserApi(
        newInfo
      )
      console.log(res);
      if (res.code === 200) {
        const updated = {
        // 浅合并：保留原有用户信息的全部字段，用新数据覆盖同名属性，未传入的字段保持原值。
        ...userInfo.value,
        ...newInfo,
        }
        userInfo.value = updated
      saveAuth({
        token: token.value,
        userInfo: updated,
      })
      // ElMessage.success('更新成功')
      }

    } catch(error) {
      console.error('更新用户信息失败：', error)
      // ElMessage.error('网络异常，更新失败')  
    }

  }

  return {
    token,
    userInfo,
    isLoggedIn,
    username,
    showUserMenu,
    // restoreSession,
    login,
    register,
    logout,
    updateUserInfo,
    changeMenu,
    toggleUserMenu,
    closeUserMenu
    
  }
},{
    persist:{
      key:'mall-auth',
      stotage:localStorage
    }
  })
