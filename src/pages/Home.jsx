import React, { useEffect, useRef, useState } from "react";
import { fetchTrending, fetchPopular, fetchTopRated } from "../api/tmdb";
import MovieCard from "../components/MovieCard";
import { getWatchlist, toggleWatchlist, isInWatchlist } from "../contexts/Watchlist";

function Row({ title, items, onToggle }) {
  const railRef = useRef(null);

  const scroll = (dir = 1) => {
    const rail = railRef.current;
    if (!rail) return;
    const px = Math.round(rail.clientWidth * 0.8) * dir;
    rail.scrollBy({ left: px, behavior: "smooth" });
  };

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xl font-semibold">{title}</h3>
        <div className="flex gap-2">
          <button onClick={() => scroll(-1)} aria-label="Prev" className="px-3 py-1 bg-gray-800 rounded">‹</button>
          <button onClick={() => scroll(1)} aria-label="Next" className="px-3 py-1 bg-gray-800 rounded">›</button>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        {items.map(item => (
          <div key={item.id} className="min-w-[160px] snap-start">
            <MovieCard item={item} onToggleWatchlist={onToggle} isInWatchlist={isInWatchlist} />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [watchlistItems, setWatchlistItems] = useState(getWatchlist());

  useEffect(() => {
    fetchTrending().then(setTrending).catch(()=>{});
    fetchPopular().then(setPopular).catch(()=>{});
    fetchTopRated().then(setTopRated).catch(()=>{});
  }, []);

  useEffect(() => setWatchlistItems(getWatchlist()), []);

  const handleToggle = (item) => {
    toggleWatchlist(item);
    setWatchlistItems(getWatchlist());
  };

  const hero = trending[0];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero */}
      {hero && (
        <section className="relative rounded-lg overflow-hidden mb-10">
          <div
            className="h-72 md:h-96 bg-cover bg-center rounded-lg relative"
            style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${hero.backdrop_path})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-me-midnight/30 to-transparent"></div>

            <div className="relative p-6 md:p-12 max-w-3xl">
              <h1 className="text-2xl md:text-5xl font-extrabold tracking-tight">{hero.title || hero.name}</h1>
              <p className="mt-3 text-gray-200 max-w-xl">{(hero.overview || "").slice(0, 220)}...</p>

              <div className="mt-6 flex gap-3">
                <button className="flex items-center gap-2 px-5 py-2 rounded bg-white text-black font-semibold hover:scale-105 transition">
                  ▶ Play
                </button>

                <button onClick={() => handleToggle({ id: hero.id, type: hero.media_type || 'movie', title: hero.title || hero.name, poster: hero.poster_path })}
                  className="px-4 py-2 rounded bg-gradient-to-r from-me-indigo to-me-rose text-white hover:brightness-95">
                  + Watchlist
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Rows (single carousels) */}
      <Row title="Trending Now" items={trending} onToggle={handleToggle} />
      <Row title="Popular" items={popular} onToggle={handleToggle} />
      <Row title="Top Rated" items={topRated} onToggle={handleToggle} />
    </div>
  );
}
