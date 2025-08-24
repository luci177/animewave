"use client"
import { useEffect, useRef, useState } from "react"
import { useParams } from "next/navigation"
import Hls from "hls.js"

export default function WatchPage() {
  const params = useParams()
  const episodeId = params.episodeId
  const [sources, setSources] = useState([])
  const [error, setError] = useState(null)
  const videoRef = useRef(null)

  useEffect(() => {
    async function run() {
      try {
        const res = await fetch(`/api/sources?episodeId=${encodeURIComponent(episodeId)}`)
        const data = await res.json()
        setSources(data?.sources || [])
      } catch (e) {
        setError("Failed to load sources")
      }
    }
    if (episodeId) run()
  }, [episodeId])

  useEffect(() => {
    const src = sources.find(s => s.quality === 'default')?.url || sources.find(s => s.isM3U8)?.url || sources[0]?.url
    if (!src || !videoRef.current) return
    const video = videoRef.current
    if (Hls.isSupported() && src.endsWith(".m3u8")) {
      const hls = new Hls()
      hls.loadSource(src)
      hls.attachMedia(video)
      return () => hls.destroy()
    } else {
      video.src = src
    }
  }, [sources])

  if (error) return <p className="muted">{error}</p>

  return (
    <div>
      <div className="video">
        <video ref={videoRef} controls playsInline style={{width:"100%", height:"100%"}} />
      </div>
      <div style={{marginTop:12, display:"flex", gap:8, flexWrap:"wrap"}}>
        {sources.map((s, i) => (
          <button key={i} className="button" onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            if (Hls.isSupported() && (s.isM3U8 || (typeof s.quality==='string' && s.quality.includes('HLS')) || s.url.endsWith(".m3u8"))) {
              const hls = new Hls();
              hls.loadSource(s.url);
              hls.attachMedia(video);
            } else {
              video.src = s.url;
            }
            video.play();
          }}>{s.quality || s.label || `Source ${i+1}`}</button>
        ))}
      </div>
    </div>
  )
}