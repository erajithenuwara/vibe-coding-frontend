import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Payment from './pages/Payment'
import OrderConfirmation from './pages/OrderConfirmation'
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
    <Route path="*" element={<NotFound />} />
  </Routes></main><footer>© {new Date().getFullYear()} CeylonCart · Made in Sri Lanka</footer></div>
}
