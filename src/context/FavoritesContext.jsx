import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import catalog from '../data/products.json'
import { readJson, writeJson } from '../utils/storage.js'

const STORAGE_KEY = 'aura-favorites'
const FavoritesContext = createContext(null)

function readStoredIds() {
  const parsed = readJson(STORAGE_KEY, [])
  return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : []
}

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(readStoredIds)

  useEffect(() => {
    writeJson(STORAGE_KEY, ids)
  }, [ids])

  const value = useMemo(() => {
    const idSet = new Set(ids)
    const items = ids
      .map((id) => catalog.products.find((product) => product.id === id))
      .filter(Boolean)

    return {
      items,
      count: items.length,
      has: (id) => idSet.has(id),
      toggle: (product) => {
        if (!product?.id) return false
        const exists = idSet.has(product.id)
        setIds((current) =>
          exists ? current.filter((id) => id !== product.id) : [...current, product.id],
        )
        return !exists
      },
      remove: (id) => {
        setIds((current) => current.filter((item) => item !== id))
      },
    }
  }, [ids])

  return (
    <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider')
  }
  return context
}
