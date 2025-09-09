// src/pages/WatchlistPage.jsx
import React, { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { getWatchlist, toggleWatchlist, isInWatchlist } from "../contexts/Watchlist";

export default function WatchlistPage() {
  const [list, setList] = useState(getWatchlist());

  useEffect(() => {
    setList(getWatchlist());
    // simple window focus sync so if other tab updated localStorage it refreshes
    const onFocus = () => setList(getWatchlist());
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  const handleToggle = (item) => {
    toggleWatchlist(item);
    setList(getWatchlist());
  };

  if (list.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-semibold mb-2">Your watchlist is empty</h2>
        <p className="text-gray-400">Add movies to your watchlist from any page.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-4">My Watchlist</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {list.map((item) => (
          <MovieCard
            key={`${item.type}-${item.id}`}
            item={item}
            onToggleWatchlist={() => handleToggle(item)}
            isInWatchlist={() => isInWatchlist(item)}
          />
        ))}
      </div>
    </div>
  );
}
