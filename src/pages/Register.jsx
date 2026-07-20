import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RegisterForm from '../components/auth/RegisterForm'
import useAuth from '../context/useAuth'
import '../styles/Auth.css'

const initialValues = { name: '', email: '', password: '', confirmPassword: '' }

function validateRegistration(values) {
  if (values.password.length < 6) return 'Password must be at least 6 characters.'
  if (values.password !== values.confirmPassword) return 'Passwords do not match.'
  return ''
}

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [values, setValues] = useState(initialValues)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((currentValues) => ({ ...currentValues, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const validationError = validateRegistration(values)
    if (validationError) {
      setError(validationError)
      return
    }

    setError('')
    try {
      register(values)
      navigate('/')
    } catch (submitError) {
      setError(submitError.message)
    }
  }

  return (
    <section className="auth-page">
      <RegisterForm
        values={values}
        error={error}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
    </section>
  )
}
