export const runtime = "nodejs";
import { NextResponse } from "next/server";
import { ANIME } from "@consumet/extensions";

const gogo = new ANIME.Gogoanime();

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "id required" }, { status: 400 });
  try {
    const info = await gogo.fetchAnimeInfo(id);
    const normalized = {
      id: info.id,
      title: info.title,
      image: info.image,
      description: info.description,
      genres: info.genres,
      totalEpisodes: info.totalEpisodes,
      episodes: (info.episodes || []).map(ep => ({
        id: ep.id || ep.episodeId,
        number: ep.number || ep.episodeNumber,
        title: ep.title,
        url: ep.url
      }))
    };
    return NextResponse.json(normalized);
  } catch (e) {
    return NextResponse.json({ error: e?.message || "info failed" }, { status: 500 });
  }
}