import { NavLink } from 'react-router-dom'
import useCart from '../context/useCart'
import useAuth from '../context/useAuth'
import '../styles/Navbar.css'

export default function Navbar() {
  const { cartCount } = useCart()
  const { user, logout } = useAuth()
  return <header className="navbar"><nav className="nav-inner" aria-label="Main navigation">
    <NavLink className="brand" to="/"><span>CC</span>CeylonCart</NavLink>
    <div className="nav-links">
      <NavLink to="/">Products</NavLink>
      {user?.role === 'admin' && <NavLink to="/admin/orders">Orders</NavLink>}
      <NavLink to="/cart">Cart <b className="badge" aria-label={`${cartCount} cart items`}>{cartCount}</b></NavLink>
      {user ? <div className="account-menu"><span title={user.email}>Hi, {user.name.split(' ')[0]}</span><button type="button" className="nav-button" onClick={logout}>Logout</button></div> : <NavLink to="/login">Login</NavLink>}
    </div>
  </nav></header>
}
