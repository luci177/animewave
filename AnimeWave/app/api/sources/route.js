export const runtime = "nodejs";
import { NextResponse } from "next/server";
import { ANIME } from "@consumet/extensions";

const gogo = new ANIME.Gogoanime();

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const episodeId = searchParams.get("episodeId");
  if (!episodeId) return NextResponse.json({ error: "episodeId required" }, { status: 400 });
  try {
    const data = await gogo.fetchEpisodeSources(episodeId);
    const { sources = [], download } = data || {};
    const mapped = (sources || []).map(s => ({
      url: s.url,
      quality: s.quality || s.label,
      isM3U8: (s.isM3U8 === true) || (typeof s.quality === "string" && s.quality.includes("HLS")) || (s.url || "").endsWith(".m3u8")
    }));
    return NextResponse.json({ sources: mapped, download });
  } catch (e) {
    return NextResponse.json({ error: e?.message || "sources failed", sources: [] }, { status: 500 });
  }
}