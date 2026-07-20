import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="not-found">
      <p className="not-found__code">404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Link className="button button--primary" to="/">Back to orders</Link>
    </section>
  )
}

export default NotFound
