export default function AdminSummaryCard({ label, value, icon, tone, note }) {
  return <article className={`admin-summary-card ${tone}`}><div className="admin-summary-top"><span>{label}</span><span className="admin-summary-icon">{icon}</span></div><strong>{value}</strong><small>{note}</small></article>
}
