import apiClient from '../api/apiClient'

const message = (error, fallback) => error.response?.data?.message || error.message || fallback
const unwrap = (response) => response.data?.data ?? response.data

export async function createOrder(data) {
  try { return unwrap(await apiClient.post('/orders', data)) }
  catch (error) { throw new Error(message(error, 'Could not create the order.'), { cause: error }) }
}
export async function getOrderById(id) {
  try { return unwrap(await apiClient.get(`/orders/${id}`)) }
  catch (error) { throw new Error(message(error, 'Could not load the order.'), { cause: error }) }
}
export async function getOrders() {
  try { return unwrap(await apiClient.get('/orders')) }
  catch (error) { throw new Error(message(error, 'Could not load orders.'), { cause: error }) }
}
export async function processPayment(id, paymentData) {
  try { return unwrap(await apiClient.post(`/orders/${id}/payment`, paymentData)) }
  catch (error) { throw new Error(message(error, 'Payment was declined. Please retry.'), { cause: error }) }
}
