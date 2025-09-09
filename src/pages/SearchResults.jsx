// src/pages/SearchResults.jsx
import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { searchMovies } from "../api/tmdb";
import MovieCard from "../components/MovieCard";
import { toggleWatchlist, isInWatchlist } from "../contexts/Watchlist";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

export default function SearchResults() {
  const q = useQuery().get("q") || "";
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!q) {
      setResults([]);
      return;
    }
    searchMovies(q).then(setResults).catch(() => setResults([]));
  }, [q]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-4">Search results for “{q}”</h2>

      {results.length === 0 ? (
        <div className="text-gray-400">No results found.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {results.map((r) => (
            <MovieCard
              key={`${r.media_type || "movie"}-${r.id}`}
              item={r}
              onToggleWatchlist={(it) => toggleWatchlist({
                id: it.id,
                type: it.media_type || (it.first_air_date ? "tv" : "movie"),
                title: it.title || it.name,
                poster: it.poster_path || it.poster,
              })}
              isInWatchlist={(itm) => isInWatchlist({
                id: itm.id,
                type: itm.media_type || (itm.first_air_date ? "tv" : "movie"),
              })}
            />
          ))}
        </div>
      )}
    </div>
  );
}
