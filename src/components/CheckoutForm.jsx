const fields = [
  { name: 'name', label: 'Customer Name', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'phone', label: 'Phone', type: 'tel' },
]

export default function CheckoutForm({ values, errors, onChange, onSubmit, submitting }) {
  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <h2>Delivery details</h2>
      {fields.map(({ name, label, type }) => (
        <label key={name}>
          {label}
          <input
            name={name}
            type={type}
            value={values[name]}
            onChange={onChange}
            aria-invalid={Boolean(errors[name])}
          />
          {errors[name] && <small className="field-error">{errors[name]}</small>}
        </label>
      ))}
      <label>
        Address
        <textarea
          name="address"
          rows="4"
          value={values.address}
          onChange={onChange}
          aria-invalid={Boolean(errors.address)}
        />
        {errors.address && <small className="field-error">{errors.address}</small>}
      </label>
      <button className="wide" disabled={submitting}>
        {submitting ? 'Creating order…' : 'Continue to Payment'}
      </button>
    </form>
  )
}
