import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useCart from '../context/useCart'
import CheckoutForm from '../components/CheckoutForm'
import Message from '../components/Message'
import EmptyState from '../components/EmptyState'
import { createOrder } from '../services/orderService'
import { formatCurrency, getId } from '../utils/formatters'
import '../styles/Form.css'
const initial={name:'',email:'',phone:'',address:''}
export default function Checkout(){const{cartItems,cartTotal}=useCart(),navigate=useNavigate();const[values,setValues]=useState(initial),[errors,setErrors]=useState({}),[error,setError]=useState(''),[submitting,setSubmitting]=useState(false)
  if(!cartItems.length)return <EmptyState title="Your cart is empty" message="Add a product before checking out." actionLabel="Browse Products"/>
  const validate=()=>{const e={};if(!values.name.trim())e.name='Customer name is required.';if(!values.email.trim())e.email='Email is required.';else if(!/^\S+@\S+\.\S+$/.test(values.email))e.email='Enter a valid email.';const digits=values.phone.replace(/\D/g,'');if(!digits)e.phone='Phone is required.';else if(digits.length<9||digits.length>15)e.phone='Enter 9 to 15 digits.';if(!values.address.trim())e.address='Address is required.';return e}
  const submit=async(ev)=>{ev.preventDefault();const e=validate();setErrors(e);if(Object.keys(e).length)return;setSubmitting(true);setError('');try{const order=await createOrder({customer:values,items:cartItems.map(item=>({productId:getId(item),quantity:item.quantity}))});const id=getId(order)??order?.orderId;if(!id)throw new Error('The server did not return an order ID.');navigate(`/payment/${id}`)}catch(err){setError(err.message)}finally{setSubmitting(false)}}
  return <section><div className="page-title"><p className="eyebrow">Secure checkout</p><h1>Where should we send it?</h1></div>{error&&<Message type="error">{error}</Message>}<div className="checkout-layout"><CheckoutForm values={values} errors={errors} onChange={e=>setValues({...values,[e.target.name]:e.target.value})} onSubmit={submit} submitting={submitting}/><aside className="summary"><h2>Your order</h2>{cartItems.map(item=><div className="summary-row" key={getId(item)}><span>{item.name} × {item.quantity}</span><strong>{formatCurrency(item.price*item.quantity)}</strong></div>)}<div className="summary-row total"><span>Estimated total</span><strong>{formatCurrency(cartTotal)}</strong></div><Link to="/cart">← Back to cart</Link></aside></div></section>}
