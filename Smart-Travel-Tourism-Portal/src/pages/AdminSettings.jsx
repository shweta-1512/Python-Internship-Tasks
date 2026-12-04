import { useOutletContext } from 'react-router-dom'
import destinations from '../data/destinations.json'
import packages from '../data/packages.json'

export default function AdminSettings() {
  const { admin, adminData } = useOutletContext()
  return <>
    <div className="admin-page-heading"><div><p className="admin-eyebrow">WORKSPACE</p><h2>Settings</h2><p>Admin session and local demo data details.</p></div></div>
    <section className="admin-settings-grid">
      <article className="admin-panel admin-settings-card"><span className="admin-settings-icon">♙</span><div><p className="admin-eyebrow">ADMIN PROFILE</p><h3>{admin.name}</h3><p>{admin.email}</p><span className="admin-status-pill static active">Session active</span></div></article>
      <article className="admin-panel admin-settings-card"><span className="admin-settings-icon">▦</span><div><p className="admin-eyebrow">LOCAL DATA</p><h3>Browser storage</h3><p>{destinations.length} destinations · {packages.length} packages · {adminData.users.length} sample users</p><span className="admin-data-storage">Saved only in this browser</span></div></article>
    </section>
    <section className="admin-panel admin-settings-note"><h3>About this admin demo</h3><p>Dashboard summaries use the project’s local destination and package JSON. User and offer examples, status changes and category edits are stored in localStorage. There is no API or database connected.</p><p>For learning purposes only: browser-side demo login does not provide real access security.</p></section>
  </>
}
