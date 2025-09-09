# MovieLite

A modern, Netflix-style movie discovery app built with React, Vite, and Tailwind CSS. Features TMDB API integration for movie data and Firebase authentication with Google Sign-in.

## Features

- 🎬 Browse trending, popular, and top-rated movies
- 🔍 Search movies and TV shows
- 📱 Responsive design with mobile-first approach
- 🔐 Google authentication via Firebase
- ❤️ Personal watchlist functionality
- 🎥 Movie details with trailers
- 🌙 Dark theme (Netflix-inspired)

## Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS 3.4.14
- **Authentication**: Firebase Auth
- **API**: The Movie Database (TMDB)
- **Video Player**: React Player
- **Icons**: Lucide React
- **Routing**: React Router DOM

## Quick Start

### Prerequisites

- Node.js 16+ and npm
- TMDB API key
- Firebase project with Google Sign-in enabled

### Installation

1. **Create the project**:
\`\`\`bash
npm create vite@latest movielite -- --template react
cd movielite
\`\`\`

2. **Install dependencies**:
\`\`\`bash
npm install
npm install axios react-router-dom firebase react-player lucide-react framer-motion
npm install -D tailwindcss@3.4.14 postcss autoprefixer
\`\`\`

3. **Initialize Tailwind**:
\`\`\`bash
npx tailwindcss init -p
\`\`\`

4. **Environment setup**:
   - Copy `.env.example` to `.env.local`
   - Add your TMDB API key and Firebase config
   - **NEVER commit `.env.local` to Git**

5. **Firebase setup**:
   - Enable Google Sign-in in Firebase Console → Authentication → Sign-in method
   - Add `localhost:5173` to authorized domains

### Development

\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:5173`

### Build

\`\`\`bash
npm run build
npm run preview
\`\`\`

## Environment Variables

Create `.env.local` in the project root:

\`\`\`env
VITE_TMDB_API_KEY=your_tmdb_api_key
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
\`\`\`

## Deployment to Vercel

1. **Push to GitHub**:
\`\`\`bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/movielite.git
git push -u origin main
\`\`\`

2. **Deploy on Vercel**:
   - Connect your GitHub repository at [vercel.com](https://vercel.com)
   - Add environment variables in Vercel Dashboard → Settings → Environment Variables
   - Deploy automatically on every push

3. **Update Firebase**:
   - Add your Vercel domain to Firebase authorized domains
   - Update redirect URLs if needed

## Project Structure

\`\`\`
movielite/
├── public/
│   ├── logo.svg
│   ├── placeholder.png
│   ├── preview.png
│   └── favicon.png
├── src/
│   ├── api/
│   │   └── tmdb.js          # TMDB API functions
│   ├── components/
│   │   ├── Navbar.jsx       # Navigation with search
│   │   ├── Footer.jsx       # Footer with social links
│   │   ├── MovieCard.jsx    # Reusable movie card
│   │   └── ProtectedRoute.jsx
│   ├── contexts/
│   │   ├── AuthContext.jsx  # Firebase auth context
│   │   └── watchlist.js     # Watchlist localStorage logic
│   ├── pages/
│   │   ├── Home.jsx         # Hero + movie rows
│   │   ├── MovieDetail.jsx  # Movie details + trailer
│   │   ├── SearchResults.jsx
│   │   └── Watchlist.jsx    # User's saved movies
│   ├── firebase.js          # Firebase configuration
│   ├── App.jsx             # Main app with routing
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles + Tailwind
├── .env.local              # Environment variables (DO NOT COMMIT)
├── .env.example            # Environment template
└── README.md
\`\`\`

## Watchlist Migration to Firestore

Currently uses localStorage. To migrate to Firestore:

1. **Enable Firestore** in Firebase Console
2. **Replace watchlist functions** in `src/contexts/watchlist.js` with Firestore versions (see comments in file)
3. **Update components** to handle async operations
4. **Add loading states** for better UX

## Security Notes

- ⚠️ **Never commit `.env.local`** - contains sensitive API keys
- 🔒 Use only legal content and respect TMDB terms of service
- 🛡️ Firebase security rules should be configured for production

## API Credits

This product uses the TMDB API but is not endorsed or certified by TMDB.

## License

MIT License - feel free to use for personal and commercial projects.

---

Built with ❤️ by [Supraj Reddy](https://github.com/SuprajReddy15)
