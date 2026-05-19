import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { findMovieById } from "./data/movies";
import Play from "./Play";

export default function Movie({ onLogout }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = findMovieById(id);
  const [playing, setPlaying] = useState(false);
  const [selectedEpisode, setSelectedEpisode] = useState(() => movie?.episodes?.[0] || null);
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
  const activeEpisode = selectedEpisode || movie.episodes?.[0] || null;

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

  const playTarget = {
    ...movie,
    title: activeEpisode ? `${movie.title} — ${activeEpisode.title}` : movie.title,
    duration: activeEpisode ? activeEpisode.duration : movie.duration,
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-movie-gradient text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-4rem] top-10 h-48 w-48 rounded-full bg-pink-500/20 blur-3xl animate-float-slow"></div>
        <div className="absolute right-[-2rem] top-24 h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl animate-float-slow animation-delay-3000"></div>
        <div className="absolute left-1/2 bottom-0 h-52 w-52 rounded-full bg-violet-500/20 blur-3xl animate-float-slow animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="mb-8 rounded-[2rem] border border-white/10 bg-black/25 p-6 backdrop-blur-xl shadow-2xl shadow-black/30">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-pink-300">Now Streaming</p>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{movie.title}</h1>
              <p className="mt-4 text-gray-300 leading-relaxed">{movie.desc}</p>
            </div>
            <div className="grid grid-cols-3 gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white/5 p-4 text-center border border-white/10">
                <p className="text-sm text-gray-400">คะแนน</p>
                <p className="mt-2 text-2xl font-semibold text-white">{movie.rating}</p>
              </div>
              <div className="rounded-3xl bg-white/5 p-4 text-center border border-white/10">
                <p className="text-sm text-gray-400">ปี</p>
                <p className="mt-2 text-2xl font-semibold text-white">{movie.year}</p>
              </div>
              <div className="rounded-3xl bg-white/5 p-4 text-center border border-white/10">
                <p className="text-sm text-gray-400">ประเภท</p>
                <p className="mt-2 text-2xl font-semibold text-white">{movie.genre}</p>
              </div>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/lobby")}
              className="rounded-full bg-white/10 px-5 py-3 text-sm text-white transition hover:bg-white/20"
            >
              กลับไป Lobby
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="rounded-full bg-netflix-red px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110"
            >
              ออกจากระบบ
            </button>
          </div>
        </header>

        <main className="grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="rounded-[2rem] bg-black/40 border border-white/10 shadow-2xl shadow-black/30 overflow-hidden">
            <div className="relative overflow-hidden">
              <img src={movie.poster} alt={movie.title} className="h-[520px] w-full object-cover transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-gray-300">Collection</div>
              </div>
            </div>
          </aside>

          <section className="space-y-6">
            <div className="rounded-[2rem] bg-black/30 border border-white/10 p-6 shadow-lg shadow-black/20">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-3xl font-semibold text-white">รายละเอียดหนัง</h2>
                  <p className="mt-2 text-sm text-gray-400">เลือกดูตอน และดูตัวอย่างได้ทันที</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-gray-300">{movie.duration}</span>
                  <span className="rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.24em] text-gray-300">{movie.episodes?.length ?? 0} ตอน</span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/5 p-4 border border-white/10">
                  <p className="text-sm text-gray-400">เรื่องย่อ</p>
                  <p className="mt-2 text-gray-200 leading-relaxed">{movie.desc}</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-4 border border-white/10">
                  <p className="text-sm text-gray-400">รายละเอียดเพิ่มเติม</p>
                  <div className="mt-4 space-y-3 text-sm text-gray-200">
                    <div><span className="font-semibold text-white">Genre:</span> {movie.genre}</div>
                    <div><span className="font-semibold text-white">Year:</span> {movie.year}</div>
                    <div><span className="font-semibold text-white">Rating:</span> {movie.rating}</div>
                  </div>
                </div>
              </div>
            </div>

            {movie.episodes && movie.episodes.length > 0 && (
              <div className="rounded-[2rem] bg-black/30 border border-white/10 p-6 shadow-lg shadow-black/20">
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.2em] text-pink-300">เลือกตอน</p>
                    <h3 className="text-2xl font-semibold text-white">{movie.episodes.length} ตอนล่าสุด</h3>
                  </div>
                  <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-gray-200">{activeEpisode?.duration}</span>
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  {movie.episodes.map((episode) => (
                    <button
                      key={episode.id}
                      type="button"
                      onClick={() => setSelectedEpisode(episode)}
                      className={`rounded-3xl border px-5 py-4 text-left transition ${
                        activeEpisode?.id === episode.id
                          ? 'border-netflix-red bg-netflix-red/10 text-white shadow-lg shadow-netflix-red/20'
                          : 'border-white/10 bg-white/5 text-gray-200 hover:border-white/20 hover:bg-white/10'
                      }`}
                    >
                      <div className="text-sm font-semibold">{episode.title}</div>
                      <div className="mt-2 text-sm text-gray-400">{episode.desc}</div>
                      <div className="mt-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs text-gray-300">{episode.duration}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setPlaying(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-netflix-red px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-netflix-red/25 transition hover:brightness-105"
              >
                {activeEpisode ? `ดูตอนนี้: ${activeEpisode.title}` : 'ดูตัวอย่าง'}
              </button>
              <button
                onClick={toggleWatch}
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 py-3 text-sm font-semibold text-gray-200 transition hover:border-white/20 hover:bg-white/10"
              >
                {isFav ? 'ลบออกจากโปรด' : 'เพิ่มไปยังโปรด'}
              </button>
            </div>
          </section>
        </main>
      </div>

      {playing && <Play movie={playTarget} onClose={() => setPlaying(false)} />}
    </div>
  );}
