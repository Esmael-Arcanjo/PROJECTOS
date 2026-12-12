import { useEffect, useMemo, useState } from 'react'

const STORAGE_KEY = 'wibaza-cart'

function readCart(products) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {}

    const validIds = new Set(products.map((product) => String(product.id)))
    return Object.fromEntries(
      Object.entries(saved).filter(
        ([id, quantity]) =>
          validIds.has(id) && Number.isInteger(quantity) && quantity > 0,
      ),
    )
  } catch {
    return {}
  }
}

export function useCart(products) {
  const [cart, setCart] = useState(() => readCart(products))

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch {
      // A loja continua funcionando mesmo se o navegador bloquear o storage.
    }
  }, [cart])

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

  function clearCart() {
    setCart({})
  }

  return {
    cartCount,
    cartItems,
    total,
    addToCart,
    changeQuantity,
    clearCart,
  }
}
