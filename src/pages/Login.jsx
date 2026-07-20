import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '../context/useAuth'
import Message from '../components/Message'
import '../styles/Auth.css'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [values, setValues] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const submit = (event) => {
    event.preventDefault()
    setError('')
    try {
      const user = login(values)
      navigate(location.state?.from || (user.role === 'admin' ? '/admin/orders' : '/'))
    } catch (submitError) { setError(submitError.message) }
  }
  return <section className="auth-page"><form className="auth-card" onSubmit={submit}><p className="eyebrow">Welcome back</p><h1>Sign in</h1>{error && <Message type="error">{error}</Message>}<label>Email<input type="email" required autoComplete="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} /></label><label>Password<input type="password" required autoComplete="current-password" value={values.password} onChange={(event) => setValues({ ...values, password: event.target.value })} /></label><button className="wide" type="submit">Sign In</button><p>New to CeylonCart? <Link to="/register">Create an account</Link></p><div className="demo-account"><strong>Admin demo</strong><span>admin@ceyloncart.lk / admin123</span></div></form></section>
}
