export default function Message({ type = 'info', children }) { return <div className={`message ${type}`} role={type === 'error' ? 'alert' : 'status'}>{children}</div> }
