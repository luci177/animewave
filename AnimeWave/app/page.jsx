"use client"
import { useEffect, useState } from "react"
import Link from "next/link"

export default function HomePage() {
  const [q, setQ] = useState("naruto")
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState([])

  async function search(query) {
    setLoading(true)
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`)
      const data = await res.json()
      setResults(data?.results || [])
    } catch (e) {
      console.error(e)
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { search(q) }, [])

  const onSubmit = (e) => {
    e.preventDefault()
    search(q)
  }

  return (
    <div>
      <form className="search" onSubmit={onSubmit}>
        <input placeholder="Search anime (e.g. One Piece)..." value={q} onChange={e => setQ(e.target.value)} />
      </form>

      <h2 className="section-title">Results</h2>
      {loading && <p className="muted">Loading…</p>}
      <div className="grid">
        {results.map((item) => (
          <Link key={item.id} href={`/anime/${encodeURIComponent(item.id)}`} className="card">
            <img src={item.image || item.img || item.cover || "/banner.webp"} alt={item.title?.romaji || item.title?.english || item.title || item.name || "Anime"} />
            <div className="meta">
              <div style={{fontWeight:700, marginBottom:6}}>{item.title?.romaji || item.title?.english || item.title || item.name}</div>
              <span className="badge">{item.releaseDate || item.released || item.status || "—"}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}