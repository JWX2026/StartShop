import request from '@/utils/request'

export const loginApi = (data) => {
  return request({
    url: 'users/login',
    method: 'POST',
    data,
  })
}

export const registerApi = (data) => {
  return request({
    url: 'users/register',
    method: 'POST',
    data,
  })
}

export const getUserInfoApi = () => {
  return request({
    url: 'auth/me',
    method: 'GET',
  })
}

export const updateUserApi = () => {
  return request({
    url:'users/put',
    method:'put',
    headers: {
      // 最核心：携带登录凭证，标准格式为 Bearer + 空格 + token
      'Authorization': `Bearer ${localStorage.getItem('token')}`,
      // JSON 格式请求体，axios 默认会自动添加，一般可以省略
      'Content-Type': 'application/json'
    }
  })
}
