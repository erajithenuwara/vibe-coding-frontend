import { Link } from 'react-router-dom'
import Message from '../Message'

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
  {
    name: 'confirmPassword',
    label: 'Confirm password',
    type: 'password',
    autoComplete: 'new-password',
  },
]

export default function RegisterForm({ values, error, onChange, onSubmit }) {
  return (
    <form className="auth-card" onSubmit={onSubmit}>
      <p className="eyebrow">Join the community</p>
      <h1>Create account</h1>
      {error && <Message type="error">{error}</Message>}

      {fields.map(({ name, label, type, autoComplete }) => (
        <label key={name}>
          {label}
          <input
            name={name}
            type={type}
            required
            autoComplete={autoComplete}
            value={values[name]}
            onChange={onChange}
          />
        </label>
      ))}

      <button className="wide" type="submit">Create Account</button>
      <p>Already registered? <Link to="/login">Sign in</Link></p>
    </form>
  )
}
