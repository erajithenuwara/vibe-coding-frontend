import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuth from '../context/useAuth'
import Message from '../components/Message'
import '../styles/Auth.css'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '' })
  const [error, setError] = useState('')
  const submit = (event) => {
    event.preventDefault()
    if (values.password.length < 6) return setError('Password must be at least 6 characters.')
    if (values.password !== values.confirmPassword) return setError('Passwords do not match.')
    try { register(values); navigate('/') } catch (submitError) { setError(submitError.message) }
  }
  const change = (event) => setValues({ ...values, [event.target.name]: event.target.value })
  return <section className="auth-page"><form className="auth-card" onSubmit={submit}><p className="eyebrow">Join the community</p><h1>Create account</h1>{error && <Message type="error">{error}</Message>}<label>Name<input name="name" required autoComplete="name" value={values.name} onChange={change} /></label><label>Email<input name="email" type="email" required autoComplete="email" value={values.email} onChange={change} /></label><label>Password<input name="password" type="password" required autoComplete="new-password" value={values.password} onChange={change} /></label><label>Confirm password<input name="confirmPassword" type="password" required autoComplete="new-password" value={values.confirmPassword} onChange={change} /></label><button className="wide" type="submit">Create Account</button><p>Already registered? <Link to="/login">Sign in</Link></p></form></section>
}
