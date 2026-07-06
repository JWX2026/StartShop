import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  // 对应原 loadUsers() 的返回值，初始为空数组
  const users = ref([])

  // 对应原 saveUsers(users)：覆盖更新用户列表
  function setUsers(userList) {
    users.value = userList
  }

  // 对应原 initDemoUsers()：初始化演示账号
  function initDemoUsers() {
    if (users.value.length === 0) {
      users.value = [
        {
          id: 1,
          username: 'demo',
          password: '123456',
          email: 'demo@mall.com',
          nickname: '演示用户',
        }
      ]
    }
  }

  // 额外补充实用方法：登录校验时根据用户名查找用户
  function findUserByUsername(username) {
    return users.value.find(u => u.username === username)
  }

  return { users, setUsers, initDemoUsers, findUserByUsername }
}, {
  persist: {
    key: 'mall-users',
    storage: localStorage,
  }
})