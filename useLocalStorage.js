import { useState, useEffect } from 'react'

export function useLocalStorage(key, initial) {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initial
    } catch { return initial }
  })
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(data))
  }, [key, data])
  return [data, setData]
}
