import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useLocalStorage('omni_user', null)
  const [addresses, setAddresses] = useLocalStorage('omni_addresses', [])

  const login = ({ name, mobile }) =>
    setUser((prev) => ({ altMobile: '', ...(prev && prev.mobile === mobile ? prev : {}), name, mobile }))
  const logout = () => setUser(null)
  const updateProfile = (changes) => setUser((prev) => ({ ...prev, ...changes }))

  const addAddress = (addr) => setAddresses((prev) => [...prev, { ...addr, id: Date.now() }])
  const removeAddress = (id) => setAddresses((prev) => prev.filter((a) => a.id !== id))

  return (
    <AuthContext.Provider value={{ user, login, logout, updateProfile, addresses, addAddress, removeAddress }}>
      {children}
    </AuthContext.Provider>
  )
}
export const useAuth = () => useContext(AuthContext)
