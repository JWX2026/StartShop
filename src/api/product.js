import request from '@/utils/request'

/**
 * 获取全部商品列表
 */
export const getProductList = (page,pageSize) => {
  return request({
    url: `products`,
    method: 'GET',
    params: {
      page,
      pageSize
    }
  })
}

/**
 * 获取单个商品详情
 * @param {number|string} id
 */
export const getProductDetail = (id) => {
  return request({
    url: `products/${id}`,
    method: 'GET',
  })
}
