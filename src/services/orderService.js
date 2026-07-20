import orderApi from '../api/orderApi'

const request = async (config) => {
  try {
    const response = await orderApi(config)
    return response.data
  } catch (error) {
    const message = error.response?.data?.message || error.message || 'Something went wrong'
    throw new Error(message, { cause: error })
  }
}

export const getOrders = async () => request({ method: 'get', url: '/orders' })
export const getOrderById = async (id) => request({ method: 'get', url: `/orders/${id}` })
export const createOrder = async (data) => request({ method: 'post', url: '/orders', data })
export const updateOrder = async (id, data) => request({ method: 'put', url: `/orders/${id}`, data })
export const deleteOrder = async (id) => request({ method: 'delete', url: `/orders/${id}` })
