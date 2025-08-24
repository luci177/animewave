export const runtime = "nodejs";
import { NextResponse } from "next/server";
import { ANIME } from "@consumet/extensions";

const gogo = new ANIME.Gogoanime();

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  if (!q) return NextResponse.json({ results: [] });
  try {
    const results = await gogo.search(q);
    // normalize a bit
    const items = (results || []).map(r => ({
      id: r.id || r.animeId || r.slug,
      title: r.title || r.name,
      image: r.image || r.img,
      releaseDate: r.releaseDate || r.released,
      url: r.url || r.animeUrl
    }));
    return NextResponse.json({ results: items });
  } catch (e) {
    return NextResponse.json({ error: e?.message || "search failed", results: [] }, { status: 500 });
  }
}