// Shared loading / error / empty feedback so every page reports status the same way.
export default function StatusMessage({ loading, error, empty, emptyText = 'Nothing here yet.' }) {
  if (loading) return <p className="status" role="status">Loading…</p>
  if (error) return <p className="status error" role="alert">Something went wrong: {error}. Check your connection and try again.</p>
  if (empty) return <p className="status">{emptyText}</p>
  return null
}
