import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const IMG = (p) =>
  p ? `https://image.tmdb.org/t/p/w500${p}` : "/placeholder.png";

export default function MovieDetail() {
  const { type, id } = useParams(); // get type + id from URL
  const [details, setDetails] = useState(null);
  const [trailer, setTrailer] = useState(null);

  useEffect(() => {
    async function fetchDetails() {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/${type}/${id}?api_key=${API_KEY}&language=en-US`
        );
        const data = await res.json();
        setDetails(data);

        // fetch videos (trailers)
        const resVid = await fetch(
          `https://api.themoviedb.org/3/${type}/${id}/videos?api_key=${API_KEY}&language=en-US`
        );
        const vidData = await resVid.json();
        const ytTrailer = vidData.results.find(
          (v) => v.type === "Trailer" && v.site === "YouTube"
        );
        setTrailer(ytTrailer ? ytTrailer.key : null);
      } catch (err) {
        console.error("Error fetching movie details:", err);
      }
    }

    fetchDetails();
  }, [id, type]);

  if (!details) return <div className="text-center p-6">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      {/* Backdrop */}
      <div className="relative w-full h-[400px] mb-6 rounded-xl overflow-hidden">
        {details.backdrop_path ? (
          <img
            src={IMG(details.backdrop_path)}
            alt={details.title || details.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="bg-gray-800 w-full h-full flex items-center justify-center">
            No Image Available
          </div>
        )}
      </div>

      {/* Title */}
      <h1 className="text-3xl font-bold mb-3">
        {details.title || details.name}
      </h1>
      <p className="text-gray-300 mb-6">{details.overview}</p>

      {/* Trailer */}
      {trailer ? (
        <div className="aspect-video w-full mb-6 rounded-xl overflow-hidden">
          <iframe
            src={`https://www.youtube.com/embed/${trailer}`}
            title="Trailer"
            className="w-full h-full"
            allowFullScreen
          ></iframe>
        </div>
      ) : (
        <p className="text-gray-400">No trailer available.</p>
      )}

      {/* Extra Info */}
      <div className="text-sm text-gray-400">
        Release Date: {details.release_date || details.first_air_date} <br />
        Rating: ⭐ {details.vote_average?.toFixed(1)}
      </div>
    </div>
  );
}
