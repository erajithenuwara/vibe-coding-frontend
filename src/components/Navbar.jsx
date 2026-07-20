import { Link, NavLink } from 'react-router-dom'
import '../styles/Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link className="navbar__brand" to="/" aria-label="OrderFlow home">
          <span className="navbar__logo">OF</span>
          <span>OrderFlow</span>
        </Link>
        <nav aria-label="Main navigation">
          <NavLink className={({ isActive }) => `navbar__link${isActive ? ' active' : ''}`} to="/" end>Orders</NavLink>
          <NavLink className="button button--primary navbar__add" to="/orders/add">+ Add order</NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
