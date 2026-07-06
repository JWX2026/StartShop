const AUTH_KEY = 'mall-auth'
const USERS_KEY = 'mall-users'

export function saveAuth(data) {
  try {
    // 将登录信息存到 localStorage
    localStorage.setItem(AUTH_KEY, JSON.stringify(data))
    localStorage.setItem('Authorization',data.token)
  } catch {
    // ignore
  }
}

export function loadAuth() {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function clearAuth() {
  try {
    localStorage.removeItem('mall-auth')
    localStorage.removeItem('Authorization')
  } catch {
    // ignore
  }
}

export function getToken() {
  return loadAuth()?.token ?? ''
}

export function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  } catch {
    // ignore
  }
}

export function initDemoUsers() {
  const users = loadUsers()
  if (users.length === 0) {
    saveUsers([
      {
        id: 1,
        username: 'demo',
        password: '123456',
        email: 'demo@mall.com',
        nickname: '演示用户',
      },
    ])
  }
}
