import { Link } from 'react-router-dom'
export default function EmptyState({ title, message, actionLabel, to = '/' }) { return <section className="empty-state"><span aria-hidden="true">🛍️</span><h2>{title}</h2><p>{message}</p>{actionLabel && <Link className="button" to={to}>{actionLabel}</Link>}</section> }
