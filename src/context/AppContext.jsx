import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [userName, setUserName] = useState('Marina Ruiz')
  const [businessName, setBusinessName] = useState('Caféteca')
  const [plan, setPlan] = useState('Pro')
  const [email, setEmail] = useState('marina@cafeteca.com')

  return (
    <AppContext.Provider
      value={{ userName, setUserName, businessName, setBusinessName, plan, setPlan, email, setEmail }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within an AppProvider')
  return ctx
}
