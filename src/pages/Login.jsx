cls\import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import LoginForm from '../components/auth/LoginForm'
import useAuth from '../context/useAuth'
import '../styles/Auth.css'

const initialValues = { email: '', password: '' }

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [values, setValues] = useState(initialValues)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((currentValues) => ({ ...currentValues, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')

    try {
      const user = login(values)
      navigate(location.state?.from || (user.role === 'admin' ? '/admin/orders' : '/'))
    } catch (submitError) {
      setError(submitError.message)
    }
  }

  return (
    <section className="auth-page">
      <LoginForm
        values={values}
        error={error}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </section>
  )
}
