import { createContext, useContext } from 'react'
import useLocalStorage from '../hooks/useLocalStorage.js'

const OrdersContext = createContext(null)

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useLocalStorage('omni_orders', [])
  const addOrder = (order) => setOrders((prev) => [order, ...prev])
  return <OrdersContext.Provider value={{ orders, addOrder }}>{children}</OrdersContext.Provider>
}
export const useOrders = () => useContext(OrdersContext)