import { useMemo, useState } from 'react'

export function useCart(products) {
  const [cart, setCart] = useState({})

  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0)

  const cartItems = useMemo(
    () =>
      products
        .filter((product) => cart[product.id])
        .map((product) => ({
          ...product,
          quantity: cart[product.id],
        })),
    [cart, products],
  )

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )

  function addToCart(product) {
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] || 0) + 1,
    }))
  }

  function changeQuantity(id, amount) {
    setCart((current) => {
      const next = { ...current }
      const quantity = (next[id] || 0) + amount

      if (quantity <= 0) delete next[id]
      else next[id] = quantity

      return next
    })
  }

  return { cartCount, cartItems, total, addToCart, changeQuantity }
}
