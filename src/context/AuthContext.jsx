import { useState } from 'react'
import AuthContext from './authContextObject'

const ADMIN = { name: 'Store Admin', email: 'admin@ceyloncart.lk', password: 'admin123', role: 'admin' }
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read('ceyloncart-session', null))

  const login = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const accounts = [ADMIN, ...read('ceyloncart-users', [])]
    const account = accounts.find((item) => item.email === normalizedEmail && item.password === password)
    if (!account) throw new Error('Email or password is incorrect.')
    const session = { name: account.name, email: account.email, role: account.role || 'customer' }
    localStorage.setItem('ceyloncart-session', JSON.stringify(session))
    setUser(session)
    return session
  }

  const register = ({ name, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const accounts = read('ceyloncart-users', [])
    if (normalizedEmail === ADMIN.email || accounts.some((item) => item.email === normalizedEmail)) throw new Error('An account with this email already exists.')
    const account = { name: name.trim(), email: normalizedEmail, password, role: 'customer' }
    localStorage.setItem('ceyloncart-users', JSON.stringify([...accounts, account]))
    return login(account)
  }

  const logout = () => {
    localStorage.removeItem('ceyloncart-session')
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>
}
