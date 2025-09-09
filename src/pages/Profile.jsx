// src/pages/Profile.jsx
import React, { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { signOutUser } from "../firebase";

export default function Profile() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-xl font-semibold">You are not logged in</h2>
        <p className="text-gray-400">Login to see your profile and watchlist.</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4">
        <img src={user.photoURL} alt={user.displayName} className="w-20 h-20 rounded-full" />
        <div>
          <h2 className="text-2xl font-semibold">{user.displayName}</h2>
          <div className="text-gray-400">{user.email}</div>
          <div className="mt-4">
            <button
              onClick={signOutUser}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
