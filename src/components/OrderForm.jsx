import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Form.css'

const emptyOrder = { customerName: '', email: '', phone: '', address: '', totalAmount: '', status: 'Pending' }

function OrderForm({ initialValues, onSubmit, isSubmitting, submitLabel = 'Save order' }) {
  const [form, setForm] = useState(() => initialValues
    ? { ...emptyOrder, ...initialValues, totalAmount: initialValues.totalAmount ?? '' }
    : emptyOrder)
  const [errors, setErrors] = useState({})

  const handleChange = ({ target: { name, value } }) => {
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.customerName.trim()) next.customerName = 'Customer name is required.'
    if (!form.email.trim()) next.email = 'Email is required.'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.phone.trim()) next.phone = 'Phone is required.'
    if (!form.address.trim()) next.address = 'Address is required.'
    if (form.totalAmount === '') next.totalAmount = 'Total amount is required.'
    else if (Number(form.totalAmount) < 0) next.totalAmount = 'Amount cannot be negative.'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length) return setErrors(nextErrors)
    onSubmit({ ...form, totalAmount: Number(form.totalAmount) })
  }

  return (
    <form className="order-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <label className="field">Customer name *
          <input name="customerName" value={form.customerName} onChange={handleChange} placeholder="e.g. Jane Doe" aria-invalid={Boolean(errors.customerName)} />
          {errors.customerName && <span className="field__error">{errors.customerName}</span>}
        </label>
        <label className="field">Email *
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="jane@example.com" aria-invalid={Boolean(errors.email)} />
          {errors.email && <span className="field__error">{errors.email}</span>}
        </label>
        <label className="field">Phone *
          <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+1 555 123 4567" aria-invalid={Boolean(errors.phone)} />
          {errors.phone && <span className="field__error">{errors.phone}</span>}
        </label>
        <label className="field">Total amount *
          <input type="number" min="0" step="0.01" name="totalAmount" value={form.totalAmount} onChange={handleChange} placeholder="0.00" aria-invalid={Boolean(errors.totalAmount)} />
          {errors.totalAmount && <span className="field__error">{errors.totalAmount}</span>}
        </label>
        <label className="field field--wide">Address *
          <textarea name="address" value={form.address} onChange={handleChange} rows="3" placeholder="Street, city, country" aria-invalid={Boolean(errors.address)} />
          {errors.address && <span className="field__error">{errors.address}</span>}
        </label>
        <label className="field field--wide">Order status
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Pending</option><option>Processing</option><option>Delivered</option><option>Cancelled</option>
          </select>
        </label>
      </div>
      <div className="form-actions">
        <Link className="button button--secondary" to="/">Cancel</Link>
        <button className="button button--primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving…' : submitLabel}</button>
      </div>
    </form>
  )
}

export default OrderForm
