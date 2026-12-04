export const asAdminDate = (value) => new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
export const formatAdminPrice = (value) => `₹${Number(value || 0).toLocaleString('en-IN')}`
export const statusFor = (map, id, fallback = 'Active') => (map || {})[String(id)] || fallback
export const isOfferExpired = (offer) => offer.validUntil < new Date().toISOString().slice(0, 10)
export const matchesAdminSearch = (values, query) => !query || values.some((value) => String(value ?? '').toLowerCase().includes(query.toLowerCase()))
