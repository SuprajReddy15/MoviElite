import React from "react";
import { Link } from "react-router-dom";

const IMG = (p) =>
  p ? `https://image.tmdb.org/t/p/w342${p}` : "/placeholder.png";

export default function MovieCard({ item, onToggleWatchlist, isInWatchlist }) {
  const title = item.title || item.name;
  const type = item.media_type || (item.first_air_date ? "tv" : "movie");
  const inList = isInWatchlist ? isInWatchlist(item) : false;

  return (
    <div className="relative group rounded-lg overflow-hidden bg-gray-800 hover:scale-105 transition-transform">
      <Link to={`/movie/${type}/${item.id}`}>
        <img
          src={IMG(item.poster_path || item.poster)}
          alt={title}
          className="w-full h-72 object-cover"
        />
      </Link>

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

      <div className="p-2">
        <div className="font-semibold truncate">{title}</div>
        <div className="text-sm text-gray-400">
          {(item.release_date || item.first_air_date || "").slice(0, 4)}
        </div>
      </div>

      <button
        onClick={() =>
          onToggleWatchlist &&
          onToggleWatchlist({
            id: item.id,
            type,
            title,
            poster: item.poster_path || item.poster,
          })
        }
        className={`absolute top-2 right-2 px-2 py-1 rounded bg-black/60 text-white ${
          inList ? "ring-2 ring-indigo-400" : ""
        }`}
      >
        {inList ? "✓" : "+"}
      </button>
    </div>
  );
}
