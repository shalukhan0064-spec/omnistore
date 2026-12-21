import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const [ids, setIds] = useLocalStorage('omni_wishlist', [])
  const toggleWish = (id) => setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  const isWished = (id) => ids.includes(id)
  return <WishlistContext.Provider value={{ ids, toggleWish, isWished }}>{children}</WishlistContext.Provider>
}
export const useWishlist = () => useContext(WishlistContext)