import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { signInWithGoogle, signOutUser } from "../firebase";
import Logo from "./Logo";

export default function Navbar() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="bg-gradient-to-b from-me-midnight/95 to-transparent sticky top-0 z-50 border-b border-gray-800">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <Logo className="flex items-center" />
        </Link>

        <div className="flex-1 px-4 hidden md:flex items-center">
          <div className="flex gap-6 font-medium text-sm text-gray-200">
            <Link to="/" className="hover:text-me-rose transition">Home</Link>
            <Link to="/watchlist" className="hover:text-me-rose transition">Watchlist</Link>
            <Link to="/profile" className="hover:text-me-rose transition">Profile</Link>
            <Link to="/genres" className="hover:text-me-rose transition">Genres</Link>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input
            aria-label="Search movies"
            placeholder="Search movies, shows..."
            className="hidden sm:block bg-gray-800 text-gray-200 placeholder-gray-400 px-3 py-2 rounded-md text-sm focus:ring-2 focus:ring-offset-0 focus:ring-me-indigo"
            onKeyDown={(e) => {
              if (e.key === "Enter") navigate(`/search?q=${e.target.value}`);
            }}
          />
          {user ? (
            <div className="flex items-center gap-3">
              <img src={user.photoURL} alt={user.displayName} className="w-9 h-9 rounded-full border border-gray-700" />
              <button onClick={signOutUser} className="px-3 py-1 text-sm rounded bg-gray-800 border border-gray-700 hover:bg-gray-700">
                Logout
              </button>
            </div>
          ) : (
            <button onClick={signInWithGoogle} className="text-sm px-3 py-1 rounded bg-gradient-to-r from-me-indigo to-me-rose text-white shadow-sm hover:brightness-95">
              Sign in
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
