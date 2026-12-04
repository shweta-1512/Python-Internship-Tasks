import { Link, useOutletContext } from 'react-router-dom'
import AdminSummaryCard from '../components/AdminSummaryCard.jsx'
import AdminDataTable from '../components/AdminDataTable.jsx'
import { asAdminDate, formatAdminPrice, isOfferExpired, matchesAdminSearch, statusFor } from '../components/adminUtils.js'

function PageHeading({ eyebrow, title, description }) {
  return <div className="admin-page-heading"><div><p className="admin-eyebrow">{eyebrow}</p><h2>{title}</h2><p>{description}</p></div></div>
}

function SectionHeading({ title, detail, to, linkLabel = 'View all' }) {
  return <div className="admin-section-heading"><div><h3>{title}</h3>{detail && <p>{detail}</p>}</div>{to && <Link to={to}>{linkLabel} <span>↗</span></Link>}</div>
}

export default function AdminDashboard() {
  const { adminData, updateAdminData, searchTerm } = useOutletContext()
  const destinations = adminData.destinations
  const packages = adminData.packages
  const activeOffers = adminData.offers.filter((offer) => offer.status === 'Active' && !isOfferExpired(offer))
  const activePackages = packages.filter((pkg) => statusFor(adminData.packageStatus, pkg.id) === 'Active')
  const categoryCounts = adminData.categories.map((category) => ({
    ...category,
    count: category.kind === 'Destination region'
      ? destinations.filter((place) => (place.region || '').toLowerCase() === category.name.toLowerCase()).length
      : packages.filter((pkg) => (pkg.category || '').toLowerCase() === category.name.toLowerCase()).length,
  }))
  const maxCategory = Math.max(1, ...categoryCounts.map((item) => item.count))
  const packageStatusCounts = ['Active', 'Inactive'].map((status) => ({ status, count: packages.filter((pkg) => statusFor(adminData.packageStatus, pkg.id) === status).length }))
  const maxPackageStatus = Math.max(1, ...packageStatusCounts.map((item) => item.count))
  const recentDestinations = [...destinations].reverse().filter((place) => matchesAdminSearch([place.name, place.country, place.region], searchTerm)).slice(0, 5)
  const recentPackages = [...packages].reverse().filter((pkg) => matchesAdminSearch([pkg.name, pkg.location, pkg.category], searchTerm)).slice(0, 4)
  const recentUsers = [...adminData.users].sort((a, b) => b.registeredAt.localeCompare(a.registeredAt)).filter((user) => matchesAdminSearch([user.name, user.email], searchTerm)).slice(0, 4)
  const recentOffers = [...adminData.offers].sort((a, b) => b.validUntil.localeCompare(a.validUntil)).filter((offer) => matchesAdminSearch([offer.title, offer.status], searchTerm)).slice(0, 4)

  function toggleDestination(place) {
    const current = statusFor(adminData.destinationStatus, place.slug)
    const next = current === 'Active' ? 'Inactive' : 'Active'
    updateAdminData((data) => ({ ...data, destinationStatus: { ...data.destinationStatus, [place.slug]: next }, activities: [{ id: `activity-${Date.now()}`, type: 'destination', message: `${place.name} status changed to ${next.toLowerCase()}`, time: 'Just now' }, ...data.activities].slice(0, 12) }))
  }

  function togglePackage(pkg) {
    const current = statusFor(adminData.packageStatus, pkg.id)
    const next = current === 'Active' ? 'Inactive' : 'Active'
    updateAdminData((data) => ({ ...data, packageStatus: { ...data.packageStatus, [pkg.id]: next }, activities: [{ id: `activity-${Date.now()}`, type: 'package', message: `${pkg.name} status changed to ${next.toLowerCase()}`, time: 'Just now' }, ...data.activities].slice(0, 12) }))
  }

  const destinationColumns = [
    { key: 'name', label: 'Destination', render: (place) => <span className="admin-primary-cell">{place.name}</span> },
    { key: 'country', label: 'Country' },
    { key: 'region', label: 'Category' },
    { key: 'status', label: 'Status', render: (place) => <button className={`admin-status-pill ${statusFor(adminData.destinationStatus, place.slug).toLowerCase()}`} onClick={() => toggleDestination(place)}>{statusFor(adminData.destinationStatus, place.slug)}</button> },
  ]
  const packageColumns = [
    { key: 'name', label: 'Package', render: (pkg) => <span className="admin-primary-cell">{pkg.name}</span> },
    { key: 'location', label: 'Destination' },
    { key: 'duration', label: 'Duration' },
    { key: 'price', label: 'Price', render: (pkg) => formatAdminPrice(pkg.price) },
    { key: 'status', label: 'Availability', render: (pkg) => <button className={`admin-status-pill ${statusFor(adminData.packageStatus, pkg.id).toLowerCase()}`} onClick={() => togglePackage(pkg)}>{statusFor(adminData.packageStatus, pkg.id)}</button> },
  ]
  const userColumns = [
    { key: 'name', label: 'User', render: (user) => <span className="admin-primary-cell">{user.name}</span> },
    { key: 'email', label: 'Email' },
    { key: 'registeredAt', label: 'Registered', render: (user) => asAdminDate(user.registeredAt) },
    { key: 'status', label: 'Status', render: (user) => <span className={`admin-status-pill static ${user.status.toLowerCase()}`}>{user.status}</span> },
  ]

  return <>
    <PageHeading eyebrow="OVERVIEW" title="Good morning, Admin" description="Here’s what’s happening across your travel portal today." />
    {searchTerm && <p className="admin-search-feedback">Showing dashboard items matching <strong>“{searchTerm}”</strong></p>}
    <section className="admin-summary-grid" aria-label="Dashboard totals">
      <AdminSummaryCard label="Total Destinations" value={destinations.length} icon="⌖" tone="coral" note="Across your travel collection" />
      <AdminSummaryCard label="Travel Packages" value={packages.length} icon="▣" tone="blue" note="Curated trip ideas" />
      <AdminSummaryCard label="Categories" value={adminData.categories.length} icon="◈" tone="violet" note="Regions and trip types" />
      <AdminSummaryCard label="Registered Users" value={adminData.users.length} icon="♙" tone="green" note="Sample local user records" />
      <AdminSummaryCard label="Active Packages" value={activePackages.length} icon="↗" tone="amber" note="Available to travelers" />
      <AdminSummaryCard label="Active Offers" value={activeOffers.length} icon="✳" tone="pink" note="Currently within validity" />
    </section>

    <section className="admin-chart-grid">
      <article className="admin-panel">
        <SectionHeading title="Destinations by category" detail="Local destinations grouped by region" to="/admin/categories" />
        <div className="admin-bar-chart">{categoryCounts.filter((item) => item.kind === 'Destination region').map((item, index) => <div className="admin-bar-row" key={item.id}><div className="admin-bar-label"><span>{item.name}</span><strong>{item.count}</strong></div><div className="admin-bar-track"><span className={`admin-bar-fill chart-${index % 4}`} style={{ width: `${Math.max(item.count ? 8 : 0, (item.count / maxCategory) * 100)}%` }} /></div></div>)}</div>
        <div className="admin-chart-footnote"><span className="admin-legend-dot" /> Destination count</div>
      </article>
      <article className="admin-panel">
        <SectionHeading title="Package availability" detail="Current active and inactive listings" to="/admin/packages" />
        <div className="admin-bar-chart">{packageStatusCounts.map((item, index) => <div className="admin-bar-row" key={item.status}><div className="admin-bar-label"><span>{item.status} packages</span><strong>{item.count}</strong></div><div className="admin-bar-track"><span className={`admin-bar-fill ${index ? 'chart-muted' : 'chart-active'}`} style={{ width: `${Math.max(item.count ? 8 : 0, (item.count / maxPackageStatus) * 100)}%` }} /></div></div>)}</div>
        <div className="admin-chart-footnote"><span className="admin-legend-dot active-dot" /> Active <span className="admin-legend-dot muted-dot" /> Inactive</div>
      </article>
    </section>

    <section className="admin-panel admin-overview-panel"><SectionHeading title="Recently added destinations" detail="Latest places in your collection" to="/admin/destinations" /><AdminDataTable columns={destinationColumns} rows={recentDestinations} rowKey={(place) => place.slug} /></section>
    <section className="admin-panel admin-overview-panel"><SectionHeading title="Travel package overview" detail="Availability and trip details at a glance" to="/admin/packages" /><AdminDataTable columns={packageColumns} rows={recentPackages} rowKey={(pkg) => pkg.id} /></section>

    <section className="admin-dashboard-lower">
      <article className="admin-panel"><SectionHeading title="Recently registered users" to="/admin/users" /><AdminDataTable columns={userColumns} rows={recentUsers} rowKey={(user) => user.id} /></article>
      <article className="admin-panel"><SectionHeading title="Offers & promotions" detail="Expired offers are highlighted" to="/admin/offers" /><div className="admin-offer-list">{recentOffers.length ? recentOffers.map((offer) => { const expired = isOfferExpired(offer); return <div className={`admin-offer-row${expired || offer.status === 'Inactive' ? ' expired' : ''}`} key={offer.id}><span className="admin-offer-icon">✳</span><span className="admin-offer-info"><strong>{offer.title}</strong><small>{offer.discount}% off · Valid until {asAdminDate(offer.validUntil)}</small></span><span className={`admin-status-pill static ${expired || offer.status === 'Inactive' ? 'inactive' : 'active'}`}>{expired ? 'Expired' : offer.status}</span></div> }) : <p className="admin-table-empty">No matching offers.</p>}</div></article>
    </section>

    <section className="admin-panel admin-activity-panel"><SectionHeading title="Recent activity" detail="Latest changes in the admin workspace" /><div className="admin-activity-list">{adminData.activities.filter((activity) => matchesAdminSearch([activity.message, activity.type], searchTerm)).slice(0, 6).map((activity) => <div className="admin-activity-item" key={activity.id}><span className={`admin-activity-icon ${activity.type}`}>{({ destination: '⌖', package: '▣', category: '◈', user: '♙', offer: '✳' })[activity.type] || '•'}</span><span className="admin-activity-message">{activity.message}<small>{activity.time}</small></span></div>)}</div></section>
  </>
}
