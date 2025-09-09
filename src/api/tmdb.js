// src/api/tmdb.js
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE = "https://api.themoviedb.org/3";

async function fetchFrom(path, params = {}) {
  const url = new URL(`${BASE}${path}`);
  url.searchParams.set("api_key", API_KEY);
  Object.entries(params).forEach(([k, v]) => v !== undefined && url.searchParams.set(k, v));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error("TMDB fetch failed: " + res.statusText);
  return res.json();
}

export async function fetchTrending() {
  const json = await fetchFrom("/trending/all/day", { page: 1 });
  return json.results || [];
}

export async function fetchPopular() {
  const json = await fetchFrom("/movie/popular", { page: 1 });
  return json.results || [];
}

export async function fetchTopRated() {
  const json = await fetchFrom("/movie/top_rated", { page: 1 });
  return json.results || [];
}

export async function fetchMovieDetails(type = "movie", id) {
  // type: movie | tv
  if (!id) return null;
  return fetchFrom(`/${type}/${id}`, { append_to_response: "videos,credits" });
}

export async function searchMovies(query) {
  if (!query) return [];
  const json = await fetchFrom("/search/multi", { query, page: 1, include_adult: false });
  return json.results || [];
}
