import { Link } from 'react-router-dom'
import Message from '../Message'

export default function LoginForm({ values, error, onChange, onSubmit }) {
  return (
    <form className="auth-card" onSubmit={onSubmit}>
      <p className="eyebrow">Welcome back</p>
      <h1>Sign in</h1>
      {error && <Message type="error">{error}</Message>}
      <label>
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          value={values.email}
          onChange={onChange}
        />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          value={values.password}
          onChange={onChange}
        />
      </label>
      <button className="wide" type="submit">Sign In</button>
      <p>New to CeylonCart? <Link to="/register">Create an account</Link></p>
      <div className="demo-account">
        <strong>Admin demo</strong>
        <span>admin@ceyloncart.lk / admin123</span>
      </div>
    </form>
  )
}
