import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { signInWithGoogle, signOutUser } from "../firebase";

export default function Header(){
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  return (
    <header className="bg-white shadow p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Link to="/" className="text-2xl font-bold text-indigo-600">Movielite</Link>
        <nav className="hidden md:flex gap-3">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/watchlist" className="hover:underline">Watchlist</Link>
        </nav>
      </div>
      <div className="flex items-center gap-3">
        <input placeholder="Search..." className="border rounded px-3 py-1 hidden sm:block" onKeyDown={(e)=>{if(e.key==="Enter") navigate(`/search?q=${e.target.value}`)}}/>
        {user ? (
          <div className="flex items-center gap-2">
            <img src={user.photoURL} alt="user" className="w-8 h-8 rounded-full"/>
            <button onClick={signOutUser} className="px-3 py-1 border rounded">Logout</button>
          </div>
        ) : (
          <button onClick={signInWithGoogle} className="px-3 py-1 bg-indigo-600 text-white rounded">Login with Google</button>
        )}
      </div>
    </header>
  );
}
