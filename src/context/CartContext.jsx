import { useState } from 'react'
import CartContext from './cartContextObject'

const productId = (item) => item._id ?? item.id

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ceyloncart-cart')) || [] } catch { return [] }
  })
  const save = (updater) => setCartItems((current) => {
    const next = typeof updater === 'function' ? updater(current) : updater
    localStorage.setItem('ceyloncart-cart', JSON.stringify(next)); return next
  })
  const addToCart = (product) => save((items) => {
    const id = productId(product), existing = items.find((item) => productId(item) === id)
    return existing ? items.map((item) => productId(item) === id ? { ...item, quantity: item.quantity + 1 } : item) : [...items, { ...product, quantity: 1 }]
  })
  const removeFromCart = (id) => save((items) => items.filter((item) => productId(item) !== id))
  const increaseQuantity = (id) => save((items) => items.map((item) => productId(item) === id ? { ...item, quantity: item.quantity + 1 } : item))
  const decreaseQuantity = (id) => save((items) => items.flatMap((item) => productId(item) !== id ? [item] : item.quantity > 1 ? [{ ...item, quantity: item.quantity - 1 }] : []))
  const clearCart = () => save([])
  const value = { cartItems, addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart,
    cartCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    cartTotal: cartItems.reduce((sum, item) => sum + Number(item.price || 0) * item.quantity, 0),
  }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
