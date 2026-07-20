import { Link } from 'react-router-dom'
import useCart from '../context/useCart'
import CartItem from '../components/CartItem'
import EmptyState from '../components/EmptyState'
import { formatCurrency } from '../utils/formatters'
import '../styles/Cart.css'
export default function Cart(){const{cartItems,cartTotal}=useCart();if(!cartItems.length)return <EmptyState title="Your cart is empty" message="Explore our collection and add something made locally." actionLabel="Browse Products"/>;return <section><div className="page-title"><p className="eyebrow">Your selection</p><h1>Shopping cart</h1></div><div className="cart-layout"><div className="cart-list">{cartItems.map(item=><CartItem key={item._id??item.id} item={item}/>)}</div><aside className="summary"><h2>Order summary</h2><div className="summary-row"><span>Estimated total</span><strong>{formatCurrency(cartTotal)}</strong></div><p>Final prices are confirmed by the server when your order is created.</p><Link className="button wide" to="/checkout">Proceed to Checkout</Link><Link className="button secondary wide" to="/">Continue Shopping</Link></aside></div></section>}
