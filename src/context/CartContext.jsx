import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import catalog from '../data/products.json'
import { readJson, writeJson } from '../utils/storage.js'

const STORAGE_KEY = 'aura-cart'
const CartContext = createContext(null)

function readStoredLines() {
  const parsed = readJson(STORAGE_KEY, [])
  if (!Array.isArray(parsed)) return []
  return parsed
    .filter((line) => line && typeof line.id === 'string' && Number(line.qty) > 0)
    .map((line) => ({ id: line.id, qty: Math.min(12, Math.floor(Number(line.qty))) }))
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState(readStoredLines)

  useEffect(() => {
    writeJson(STORAGE_KEY, lines)
  }, [lines])

  const value = useMemo(() => {
    const items = lines
      .map((line) => {
        const product = catalog.products.find((entry) => entry.id === line.id)
        if (!product) return null
        return {
          id: product.id,
          qty: line.qty,
          name: product.name,
          price: product.price,
          image: product.image,
          volume: product.volume,
          slug: product.slug,
          category: product.category,
        }
      })
      .filter(Boolean)

    const count = items.reduce((sum, item) => sum + item.qty, 0)
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0)

    return {
      items,
      count,
      subtotal,
      add: (product, qty = 1) => {
        if (!product?.id) return
        setLines((current) => {
          const existing = current.find((line) => line.id === product.id)
          if (existing) {
            return current.map((line) =>
              line.id === product.id
                ? { ...line, qty: Math.min(12, line.qty + qty) }
                : line,
            )
          }
          return [...current, { id: product.id, qty }]
        })
      },
      setQty: (id, qty) => {
        const next = Math.floor(Number(qty))
        setLines((current) => {
          if (next <= 0) return current.filter((line) => line.id !== id)
          return current.map((line) =>
            line.id === id ? { ...line, qty: Math.min(12, next) } : line,
          )
        })
      },
      remove: (id) => {
        setLines((current) => current.filter((line) => line.id !== id))
      },
      clear: () => setLines([]),
    }
  }, [lines])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}
