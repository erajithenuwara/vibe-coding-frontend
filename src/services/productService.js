import apiClient from '../api/apiClient'

const unwrap = (response) => response.data?.data ?? response.data
const message = (error, fallback) => error.response?.data?.message || error.message || fallback

export async function getProducts() {
  try { return unwrap(await apiClient.get('/products')) }
  catch (error) { throw new Error(message(error, 'Could not load products.'), { cause: error }) }
}
export async function getProductById(id) {
  try { return unwrap(await apiClient.get(`/products/${id}`)) }
  catch (error) { throw new Error(message(error, 'Could not load this product.'), { cause: error }) }
}
