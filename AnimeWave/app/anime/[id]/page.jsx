"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"

export default function AnimeDetails() {
  const params = useParams()
  const id = params.id
  const [info, setInfo] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function run() {
      setLoading(true)
      try {
        const res = await fetch(`/api/info?id=${encodeURIComponent(id)}`)
        const data = await res.json()
        setInfo(data)
      } finally {
        setLoading(false)
      }
    }
    if (id) run()
  }, [id])

  if (loading || !info) return <p className="muted">Loading…</p>

  const title = info.title?.romaji || info.title?.english || info.title || info.name
  return (
    <div>
      <div style={{display:"grid", gridTemplateColumns: "180px 1fr", gap: 16}}>
        <img src={info.image || info.img} alt={title} style={{width:180, height:260, objectFit:"cover", borderRadius:12, border: "1px solid #1f2937"}} />
        <div>
          <h1 style={{margin:"6px 0 8px"}}>{title}</h1>
          <p className="muted">{info.description?.replace(/<[^>]*>?/gm,'') || "No description."}</p>
          <div style={{display:"flex", gap:8, marginTop:8, flexWrap:"wrap"}}>
            {(info.genres||[]).map(g => <span key={g} className="badge">{g}</span>)}
          </div>
        </div>
      </div>

      <h2 className="section-title">Episodes</h2>
      <div className="list">
        {(info.episodes || []).map(ep => (
          <div key={ep.id || ep.episodeId || ep.number} className="item">
            <div>Episode {ep.number || ep.episodeNumber}</div>
            <Link href={`/watch/${encodeURIComponent(ep.id || ep.episodeId)}`}>Watch</Link>
          </div>
        ))}
      </div>
    </div>
  )
}