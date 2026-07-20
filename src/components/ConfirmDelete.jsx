import { useEffect } from 'react'

function ConfirmDelete({ order, isDeleting, onConfirm, onCancel }) {
  useEffect(() => {
    const closeOnEscape = (event) => event.key === 'Escape' && !isDeleting && onCancel()
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isDeleting, onCancel])

  if (!order) return null

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && !isDeleting && onCancel()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="delete-title">
        <div className="modal__icon" aria-hidden="true">!</div>
        <h2 id="delete-title">Delete this order?</h2>
        <p>The order for <strong>{order.customerName}</strong> will be permanently removed.</p>
        <div className="modal__actions">
          <button className="button button--secondary" type="button" onClick={onCancel} disabled={isDeleting}>Cancel</button>
          <button className="button button--danger-solid" type="button" onClick={onConfirm} disabled={isDeleting}>
            {isDeleting ? 'Deleting…' : 'Delete order'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDelete
