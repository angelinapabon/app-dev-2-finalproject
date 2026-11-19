import { useState } from 'react'

// SearchBar: controlled input (local state); calls onSearch(text) on submit.
export default function SearchBar({ initial = '', onSearch }) {
  const [text, setText] = useState(initial)
  return (
    <form
      className="searchbar"
      onSubmit={(e) => {
        e.preventDefault()
        onSearch(text.trim())
      }}
    >
      <label htmlFor="q" className="sr-only">Search games</label>
      <input id="q" type="search" placeholder="Search games" value={text} onChange={(e) => setText(e.target.value)} />
      <button className="btn" type="submit">Search</button>
    </form>
  )
}
