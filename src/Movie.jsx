import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { findMovieById } from "./data/movies";
import Play from "./Play";

export default function Movie({ onLogout }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = findMovieById(id);
  const [playing, setPlaying] = useState(false);
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("watchlist") || "[]");
    } catch (e) {
      return [];
    }
  });

  if (!movie) {
    return (
      <div className="min-h-screen bg-netflix-black text-white flex items-center justify-center p-6">
        <div className="max-w-2xl w-full bg-netflix-slate rounded-3xl p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">ไม่พบหนังเรื่องนี้</h1>
          <button onClick={() => navigate("/lobby")} className="bg-netflix-red px-5 py-2 rounded-full">กลับไปหน้า Lobby</button>
        </div>
      </div>
    );
  }

  const isFav = watchlist.includes(movie.id);

  function toggleWatch() {
    setWatchlist((current) => {
      const next = current.includes(movie.id)
        ? current.filter((item) => item !== movie.id)
        : [...current, movie.id];
      try {
        localStorage.setItem("watchlist", JSON.stringify(next));
      } catch (e) {}
      return next;
    });
  }

  return (
    <div className="min-h-screen bg-netflix-black text-white p-6">
      <header className="max-w-7xl mx-auto flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-extrabold">{movie.title}</h1>
          <p className="text-sm text-gray-400">{movie.genre} • {movie.year} • {movie.duration}</p>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={() => navigate("/lobby")} className="text-sm text-gray-300 hover:text-white">กลับไป Lobby</button>
          <button onClick={onLogout} className="text-sm text-gray-300 hover:text-white">ออกจากระบบ</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[320px_auto] gap-8">
        <div className="bg-netflix-slate rounded-3xl overflow-hidden shadow-lg border border-gray-800">
          <img src={movie.poster} alt={movie.title} className="w-full h-[460px] object-cover" />
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold">เรื่องย่อ</h2>
            <p className="text-gray-300 leading-relaxed">{movie.desc}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => setPlaying(true)} className="bg-netflix-red px-6 py-3 rounded-full font-semibold hover:brightness-90 transition">ดูตัวอย่าง</button>
            <button onClick={toggleWatch} className="px-6 py-3 rounded-full border border-gray-600 text-gray-200 hover:border-white">
              {isFav ? "ลบออกจากรายการโปรด" : "เพิ่มไปยังรายการโปรด"}
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="bg-gray-900/70 rounded-3xl p-4">
              <p className="text-sm text-gray-400">คะแนน</p>
              <p className="text-xl font-bold">{movie.rating}</p>
            </div>
            <div className="bg-gray-900/70 rounded-3xl p-4">
              <p className="text-sm text-gray-400">แนว</p>
              <p className="text-xl font-bold">{movie.genre}</p>
            </div>
          </div>
        </div>
      </main>

      {playing && <Play movie={movie} onClose={() => setPlaying(false)} />}
    </div>
  );
}
