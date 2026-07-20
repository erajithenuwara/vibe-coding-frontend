import { NavLink } from 'react-router-dom'
import useCart from '../context/useCart'
import '../styles/Navbar.css'
export default function Navbar() { const { cartCount } = useCart(); return <header className="navbar"><nav className="nav-inner" aria-label="Main navigation"><NavLink className="brand" to="/"><span>CC</span>CeylonCart</NavLink><div className="nav-links"><NavLink to="/">Products</NavLink><NavLink to="/cart">Cart <b className="badge" aria-label={`${cartCount} cart items`}>{cartCount}</b></NavLink></div></nav></header> }
