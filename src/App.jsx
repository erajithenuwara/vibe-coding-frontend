import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import RequireAdmin from './components/RequireAdmin'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Payment from './pages/Payment'
import OrderConfirmation from './pages/OrderConfirmation'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminOrders from './pages/AdminOrders'
import NotFound from './pages/NotFound'
import './styles/App.css'

export default function App() {
  return <div className="app-shell"><Navbar /><main className="page-container"><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products/:id" element={<ProductDetails />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/payment/:orderId" element={<Payment />} />
    <Route path="/orders/:orderId/confirmation" element={<OrderConfirmation />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
    <Route path="/admin/orders" element={<RequireAdmin><AdminOrders /></RequireAdmin>} />
    <Route path="*" element={<NotFound />} />
        <Route path="/new" element={<NotFound />} />
<Route path="/new2" element={<NotFound />} />
  </Routes></main><footer>© {new Date().getFullYear()} CeylonCart · Made in Sri Lanka</footer></div>
}
