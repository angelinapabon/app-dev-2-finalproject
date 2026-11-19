import { Link } from 'react-router-dom'

// NotFoundPage: shown for any URL that matches no route (path="*").
export default function NotFoundPage() {
  return (
    <section className="hero">
      <h1>Page not found</h1>
      <p>That page doesn't exist. Head back home or browse games.</p>
      <Link className="btn" to="/">Go home</Link>
    </section>
  )
}
