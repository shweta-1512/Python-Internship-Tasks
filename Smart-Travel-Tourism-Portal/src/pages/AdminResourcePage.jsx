import { useEffect, useMemo, useRef, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import AdminDataTable from '../components/AdminDataTable.jsx'
import { asAdminDate, formatAdminPrice, isOfferExpired, matchesAdminSearch, statusFor } from '../components/adminUtils.js'

const resourceConfig = {
  destinations: { eyebrow: 'CONTENT MANAGEMENT', title: 'Manage destinations', description: 'Curate the places that inspire the next journey.', singular: 'destination' },
  packages: { eyebrow: 'TRIP MANAGEMENT', title: 'Manage travel packages', description: 'Shape each itinerary, price and travel experience.', singular: 'package' },
  categories: { eyebrow: 'CONTENT ORGANIZATION', title: 'Manage categories', description: 'Organize destinations by region and packages by trip type.' },
  users: { eyebrow: 'PEOPLE', title: 'Manage users', description: 'Review sample portal users and update their account status.' },
  offers: { eyebrow: 'PROMOTIONS', title: 'Offers & promotions', description: 'Review discounts, validity dates and active promotion status.' },
}

const emptyForm = (resource) => resource === 'destinations'
  ? { name: '', country: '', region: '', location: '', estimatedPrice: '', image: '', description: '' }
  : { name: '', location: '', category: 'International', duration: '', price: '', image: '', description: '', highlights: '' }

function formFromRecord(resource, record) {
  if (!record) return emptyForm(resource)
  if (resource === 'destinations') return { name: record.name || '', country: record.country || '', region: record.region || '', location: record.location || '', estimatedPrice: record.estimatedPrice ?? '', image: record.image || '', description: record.description || '' }
  return { name: record.name || '', location: record.location || '', category: record.category || 'International', duration: record.duration || '', price: record.price ?? '', image: record.image || '', description: record.description || '', highlights: (record.highlights || []).join('\n') }
}

function AdminPageTitle({ config, count, action }) {
  return <div className="admin-page-heading"><div><p className="admin-eyebrow">{config.eyebrow}</p><h2>{config.title}</h2><p>{config.description}</p></div><div className="admin-heading-actions">{action}<span className="admin-record-count">{count} records</span></div></div>
}

function StatusButton({ status, expired = false, onClick }) {
  const shown = expired ? 'Expired' : status
  return <button className={`admin-status-pill ${shown.toLowerCase()}`} disabled={expired} onClick={onClick}>{shown}</button>
}

function RowActionMenu({ onEdit, onDelete }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    function closeOnOutsideClick(event) {
      if (!menuRef.current?.contains(event.target)) setOpen(false)
    }
    function closeOnEscape(event) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', closeOnOutsideClick)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  return <div className="admin-row-actions" ref={menuRef}>
    <button className="admin-row-menu-trigger" type="button" aria-label="Open row actions" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
      <span aria-hidden="true">⋮</span>
    </button>
    {open && <div className="admin-row-menu" role="menu">
      <button type="button" role="menuitem" onClick={() => { setOpen(false); onEdit() }}><span aria-hidden="true">✎</span> Edit</button>
      <button type="button" role="menuitem" className="delete-action" onClick={() => { setOpen(false); onDelete() }}><span aria-hidden="true">⌫</span> Delete</button>
    </div>}
  </div>
}

function newActivity(data, type, message) {
  return [{ id: `activity-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, type, message, time: 'Just now' }, ...data.activities].slice(0, 12)
}

function safeSlug(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export default function AdminResourcePage({ resource }) {
  const { adminData, updateAdminData, searchTerm } = useOutletContext()
  const config = resourceConfig[resource]
  const isManageable = resource === 'destinations' || resource === 'packages'
  const dataKey = resource
  const statusKey = resource === 'destinations' ? 'destinationStatus' : 'packageStatus'
  const [categoryName, setCategoryName] = useState('')
  const [categoryKind, setCategoryKind] = useState('Destination region')
  const [editorOpen, setEditorOpen] = useState(false)
  const [editingRecord, setEditingRecord] = useState(null)
  const [formValues, setFormValues] = useState(emptyForm(resource))
  const [formError, setFormError] = useState('')
  const records = useMemo(() => {
    if (resource === 'destinations') return adminData.destinations.filter((place) => matchesAdminSearch([place.name, place.country, place.region, place.location], searchTerm))
    if (resource === 'packages') return adminData.packages.filter((pkg) => matchesAdminSearch([pkg.name, pkg.location, pkg.duration, pkg.category], searchTerm))
    if (resource === 'categories') return adminData.categories.filter((category) => matchesAdminSearch([category.name, category.kind], searchTerm))
    if (resource === 'users') return adminData.users.filter((user) => matchesAdminSearch([user.name, user.email, user.status], searchTerm))
    return adminData.offers.filter((offer) => matchesAdminSearch([offer.title, offer.status, offer.discount, offer.validUntil], searchTerm))
  }, [resource, adminData, searchTerm])

  function toggleStatus(field, id, name, type) {
    if (field === 'offerStatus') {
      const offer = adminData.offers.find((item) => item.id === id)
      const nextOfferStatus = offer?.status === 'Active' ? 'Inactive' : 'Active'
      updateAdminData((data) => ({ ...data, offers: data.offers.map((item) => item.id === id ? { ...item, status: nextOfferStatus } : item), activities: newActivity(data, type, `${name} status changed to ${nextOfferStatus.toLowerCase()}`) }))
      return
    }
    const current = statusFor(adminData[field], id)
    const next = current === 'Active' ? 'Inactive' : 'Active'
    updateAdminData((data) => ({ ...data, [field]: { ...data[field], [String(id)]: next }, activities: newActivity(data, type, `${name} status changed to ${next.toLowerCase()}`) }))
  }

  function openCreate() {
    setEditingRecord(null)
    setFormValues(emptyForm(resource))
    setFormError('')
    setEditorOpen(true)
  }

  function openEdit(record) {
    setEditingRecord(record)
    setFormValues(formFromRecord(resource, record))
    setFormError('')
    setEditorOpen(true)
  }

  function updateForm(event) {
    const { name, value } = event.target
    setFormValues((current) => ({ ...current, [name]: value }))
  }

  function saveRecord(event) {
    event.preventDefault()
    const name = formValues.name.trim()
    const image = formValues.image.trim()
    if (!name || !image) {
      setFormError('Add a name and an image URL before saving.')
      return
    }

    let record
    let recordId
    if (resource === 'destinations') {
      recordId = editingRecord?.slug || safeSlug(name)
      const duplicate = adminData.destinations.some((place) => place.slug === recordId && place.slug !== editingRecord?.slug)
      if (duplicate) {
        setFormError('A destination with this name already exists. Choose a different name.')
        return
      }
      const estimatedPrice = Number(formValues.estimatedPrice)
      if (!Number.isFinite(estimatedPrice) || estimatedPrice < 0) {
        setFormError('Enter a valid estimated budget.')
        return
      }
      record = {
        ...editingRecord,
        slug: recordId,
        name,
        country: formValues.country.trim().toUpperCase(),
        region: formValues.region.trim(),
        location: formValues.location.trim(),
        estimatedPrice,
        description: formValues.description.trim(),
        longDescription: editingRecord?.longDescription || formValues.description.trim(),
        image,
        images: [image, ...(editingRecord?.images || []).filter((item) => item !== image).slice(1)],
        attractions: editingRecord?.attractions || [],
        bestTime: editingRecord?.bestTime || 'Season varies by destination.',
        travelInfo: editingRecord?.travelInfo || 'Check local travel guidance before departure.',
        budget: editingRecord?.budget || `Estimated from ₹${estimatedPrice.toLocaleString('en-IN')} per person.`,
      }
    } else {
      recordId = editingRecord?.id ?? `package-${Date.now()}`
      const price = Number(formValues.price)
      if (!Number.isFinite(price) || price < 0) {
        setFormError('Enter a valid package price.')
        return
      }
      record = {
        ...editingRecord,
        id: recordId,
        name,
        location: formValues.location.trim(),
        category: formValues.category.trim(),
        duration: formValues.duration.trim(),
        price,
        image,
        images: [image, ...(editingRecord?.images || []).filter((item) => item !== image).slice(1)],
        description: formValues.description.trim(),
        highlights: formValues.highlights.split('\n').map((line) => line.trim()).filter(Boolean),
      }
    }

    const isEditing = Boolean(editingRecord)
    const activityType = resource === 'destinations' ? 'destination' : 'package'
    const message = isEditing ? `${name} ${resource === 'destinations' ? 'destination' : 'package'} was updated` : `${name} was added to ${resource}`
    updateAdminData((data) => ({
      ...data,
      [dataKey]: isEditing ? data[dataKey].map((item) => (resource === 'destinations' ? item.slug === editingRecord.slug : item.id === editingRecord.id) ? record : item) : [...data[dataKey], record],
      activities: newActivity(data, activityType, message),
    }))
    setEditorOpen(false)
    setEditingRecord(null)
  }

  function deleteRecord(record) {
    const label = resource === 'destinations' ? 'destination' : 'package'
    if (!window.confirm(`Delete ${record.name} ${label}? This cannot be undone.`)) return
    const key = resource === 'destinations' ? record.slug : record.id
    updateAdminData((data) => {
      const nextStatus = { ...data[statusKey] }
      delete nextStatus[String(key)]
      return {
        ...data,
        [dataKey]: data[dataKey].filter((item) => (resource === 'destinations' ? item.slug !== record.slug : item.id !== record.id)),
        [statusKey]: nextStatus,
        activities: newActivity(data, resource === 'destinations' ? 'destination' : 'package', `${record.name} ${label} was deleted`),
      }
    })
  }

  function addCategory(event) {
    event.preventDefault()
    const name = categoryName.trim()
    if (!name || adminData.categories.some((category) => category.name.toLowerCase() === name.toLowerCase())) return
    const category = { id: `${categoryKind.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`, name, kind: categoryKind }
    updateAdminData((data) => ({ ...data, categories: [...data.categories, category], activities: newActivity(data, 'category', `${name} category was created`) }))
    setCategoryName('')
  }

  function deleteCategory(category) {
    if (!window.confirm(`Remove the ${category.name} category?`)) return
    updateAdminData((data) => ({ ...data, categories: data.categories.filter((item) => item.id !== category.id), activities: newActivity(data, 'category', `${category.name} category was deleted`) }))
  }

  let columns
  if (resource === 'destinations') columns = [
    { key: 'name', label: 'Destination', render: (place) => <div className="admin-name-cell"><img src={place.image} alt="" /><span><strong>{place.name}</strong><small>{place.location}</small></span></div> },
    { key: 'country', label: 'Country', render: (place) => place.country || '—' },
    { key: 'region', label: 'Category', render: (place) => place.region || '—' },
    { key: 'status', label: 'Status', render: (place) => { const status = statusFor(adminData.destinationStatus, place.slug); return <StatusButton status={status} onClick={() => toggleStatus('destinationStatus', place.slug, place.name, 'destination')} /> } },
    { key: 'actions', label: 'Actions', render: (place) => <RowActionMenu onEdit={() => openEdit(place)} onDelete={() => deleteRecord(place)} /> },
  ]
  if (resource === 'packages') columns = [
    { key: 'name', label: 'Package', render: (pkg) => <div className="admin-name-cell"><img src={pkg.image} alt="" /><span><strong>{pkg.name}</strong><small>{pkg.category}</small></span></div> },
    { key: 'location', label: 'Destination' },
    { key: 'duration', label: 'Duration' },
    { key: 'price', label: 'Price', render: (pkg) => formatAdminPrice(pkg.price) },
    { key: 'status', label: 'Availability', render: (pkg) => { const status = statusFor(adminData.packageStatus, pkg.id); return <StatusButton status={status} onClick={() => toggleStatus('packageStatus', pkg.id, pkg.name, 'package')} /> } },
    { key: 'actions', label: 'Actions', render: (pkg) => <RowActionMenu onEdit={() => openEdit(pkg)} onDelete={() => deleteRecord(pkg)} /> },
  ]
  if (resource === 'categories') columns = [
    { key: 'name', label: 'Category', render: (category) => <span className="admin-primary-cell">{category.name}</span> },
    { key: 'kind', label: 'Category type' },
    { key: 'count', label: 'Linked records', render: (category) => category.kind === 'Destination region' ? adminData.destinations.filter((place) => (place.region || '').toLowerCase() === category.name.toLowerCase()).length : adminData.packages.filter((pkg) => (pkg.category || '').toLowerCase() === category.name.toLowerCase()).length },
    { key: 'actions', label: 'Action', render: (category) => <button className="admin-delete-button" onClick={() => deleteCategory(category)}>Remove</button> },
  ]
  if (resource === 'users') columns = [
    { key: 'name', label: 'User', render: (user) => <span className="admin-primary-cell">{user.name}</span> },
    { key: 'email', label: 'Email address' },
    { key: 'registeredAt', label: 'Registration date', render: (user) => asAdminDate(user.registeredAt) },
    { key: 'status', label: 'Status', render: (user) => <StatusButton status={user.status} onClick={() => { const next = user.status === 'Active' ? 'Inactive' : 'Active'; updateAdminData((data) => ({ ...data, users: data.users.map((item) => item.id === user.id ? { ...item, status: next } : item), activities: newActivity(data, 'user', `${user.name} status changed to ${next.toLowerCase()}`) })) }} /> },
  ]
  if (resource === 'offers') columns = [
    { key: 'title', label: 'Offer', render: (offer) => <span className="admin-primary-cell">{offer.title}</span> },
    { key: 'discount', label: 'Discount', render: (offer) => `${offer.discount}%` },
    { key: 'validUntil', label: 'Valid until', render: (offer) => asAdminDate(offer.validUntil) },
    { key: 'status', label: 'Status', render: (offer) => { const expired = isOfferExpired(offer); return <StatusButton status={offer.status} expired={expired} onClick={() => toggleStatus('offerStatus', offer.id, offer.title, 'offer')} /> } },
  ]

  return <>
    <AdminPageTitle config={config} count={records.length} action={isManageable && <button className="admin-create-button" onClick={openCreate}><span>＋</span> Add {config.singular}</button>} />
    {editorOpen && isManageable && <div className="admin-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditorOpen(false) }}><section className="admin-editor-card" role="dialog" aria-modal="true" aria-labelledby="admin-editor-title"><div className="admin-editor-heading"><div><p className="admin-eyebrow">{editingRecord ? 'REFINE YOUR LISTING' : 'GROW YOUR COLLECTION'}</p><h3 id="admin-editor-title">{editingRecord ? 'Edit' : 'Add'} {config.singular}</h3><p>Changes are saved in this browser and reflected on the dashboard.</p></div><button type="button" className="admin-modal-close" aria-label="Close" onClick={() => setEditorOpen(false)}>×</button></div><form className="admin-editor-form" onSubmit={saveRecord}><div className="admin-editor-grid">
      <label> {resource === 'destinations' ? 'Destination name' : 'Package name'}<input name="name" value={formValues.name} onChange={updateForm} placeholder={resource === 'destinations' ? 'e.g. Kyoto' : 'e.g. Kyoto Discovery'} required autoFocus /></label>
      {resource === 'destinations' ? <>
        <label>Country<input name="country" value={formValues.country} onChange={updateForm} placeholder="e.g. JAPAN" required /></label>
        <label>Region / category<input name="region" value={formValues.region} onChange={updateForm} placeholder="e.g. Asia" required /></label>
        <label>Location<input name="location" value={formValues.location} onChange={updateForm} placeholder="e.g. Kyoto, Japan" required /></label>
        <label>Estimated budget (₹)<input name="estimatedPrice" type="number" min="0" step="1" value={formValues.estimatedPrice} onChange={updateForm} placeholder="45000" required /></label>
      </> : <>
        <label>Destination<input name="location" value={formValues.location} onChange={updateForm} placeholder="e.g. Kyoto, Japan" required /></label>
        <label>Package category<input name="category" value={formValues.category} onChange={updateForm} placeholder="e.g. International" required /></label>
        <label>Duration<input name="duration" value={formValues.duration} onChange={updateForm} placeholder="e.g. 5 Days · 4 Nights" required /></label>
        <label>Price per person (₹)<input name="price" type="number" min="0" step="1" value={formValues.price} onChange={updateForm} placeholder="35999" required /></label>
      </>}
      <label className="admin-editor-wide">Image URL<input name="image" type="url" value={formValues.image} onChange={updateForm} placeholder="https://images.example.com/place.jpg" required /></label>
      <label className="admin-editor-wide">Short description<textarea name="description" rows="3" value={formValues.description} onChange={updateForm} placeholder="A short introduction for travelers." required /></label>
      {resource === 'packages' && <label className="admin-editor-wide">Highlights <small>One highlight per line</small><textarea name="highlights" rows="3" value={formValues.highlights} onChange={updateForm} placeholder={'Temple walks\nLocal food tour\nScenic day trip'} /></label>}
      {formValues.image && <div className="admin-image-preview"><img src={formValues.image} alt="Preview of listing" onError={(event) => { event.currentTarget.style.visibility = 'hidden' }} /><span>Image preview</span></div>}
    </div>{formError && <p className="admin-editor-error" role="alert">{formError}</p>}<div className="admin-editor-actions"><button type="button" className="admin-cancel-button" onClick={() => setEditorOpen(false)}>Cancel</button><button type="submit" className="admin-create-button">{editingRecord ? 'Save changes' : `Add ${config.singular}`}</button></div></form></section></div>}
    {resource === 'categories' && <form className="admin-add-category" onSubmit={addCategory}><div><strong>Add a category</strong><small>New categories are stored in this browser.</small></div><input aria-label="Category name" placeholder="Category name" value={categoryName} onChange={(event) => setCategoryName(event.target.value)} required /><select aria-label="Category type" value={categoryKind} onChange={(event) => setCategoryKind(event.target.value)}><option>Destination region</option><option>Package type</option></select><button type="submit">＋ Add category</button></form>}
    <section className="admin-panel admin-resource-panel"><div className="admin-resource-toolbar"><div><strong>{config.title}</strong><span>Changes save automatically in this browser</span></div><div className="admin-resource-count">{records.length} shown</div></div><AdminDataTable columns={columns} rows={records} rowKey={(row) => row.slug ?? row.id} emptyMessage="No records match your search." /></section>
    {resource === 'offers' && <p className="admin-data-note">Offer status and validity are sample data. Expired offers are disabled and highlighted for review.</p>}
  </>
}
