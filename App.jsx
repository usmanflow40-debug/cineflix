import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Browse from "./pages/Browse.jsx";
import MovieDetail from "./pages/MovieDetail.jsx";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/trending" element={<Browse key="t" title="Trending Movies" only={(m) => m.trending} />} />
        <Route path="/popular" element={<Browse key="p" title="Popular Movies" only={(m) => !m.trending} />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <footer className="border-t border-zinc-800 px-4 py-8 text-sm text-gray-500 md:px-12">
        CineFlix does not host or stream movie files. All movies shown are sample data. Some future links may earn us a commission.
      </footer>
    </div>
  );
}
