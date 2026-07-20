export const formatCurrency = (value) => new Intl.NumberFormat('en-LK', { style: 'currency', currency: 'LKR', minimumFractionDigits: 2 }).format(Number(value || 0))
export const formatDate = (value) => value ? new Intl.DateTimeFormat('en-LK', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(value)) : '—'
export const getId = (value) => value?._id ?? value?.id
export const imageUrl = (value) => value?.imageUrl ?? value?.image ?? value?.images?.[0]
export const orderTotal = (order) => order?.total ?? order?.totalAmount ?? order?.finalTotal ?? 0
export const orderCustomer = (order) => order?.customer ?? { name: order?.customerName, email: order?.email, phone: order?.phone, address: order?.address }
