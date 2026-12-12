import { useEffect, useState } from 'react'

const STORAGE_KEY = 'wibaza-orders'

function readOrders() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

export function useOrders() {
  const [orders, setOrders] = useState(readOrders)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders))
    } catch {
      // A loja continua funcionando mesmo se o navegador bloquear o storage.
    }
  }, [orders])

  function addOrder(order) {
    setOrders((current) => [order, ...current])
  }

  return { orders, addOrder }
}
