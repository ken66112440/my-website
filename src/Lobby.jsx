import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { sampleMovies } from "./data/movies";
import { getUserName, logoutUser, getSearchHistory, addSearchHistory, removeSearchHistory, clearSearchHistory } from "./utils/storage";

export default function Lobby({ onLogout }) {
  const navigate = useNavigate();
  const [movies] = useState(sampleMovies);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [searchHistory, setSearchHistory] = useState(() => getSearchHistory());
  const [showHistory, setShowHistory] = useState(false);
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("watchlist") || "[]");
    } catch (e) {
      return [];
    }
  });
  const [userName] = useState(() => getUserName());

  useEffect(() => {
    try {
      localStorage.setItem("watchlist", JSON.stringify(watchlist));
    } catch (e) {}
  }, [watchlist]);

  const categories = ["All", ...Array.from(new Set(movies.map((m) => m.genre)) )];

  const bySearch = (arr) => arr.filter((m) => m.title.toLowerCase().includes(search.toLowerCase()));
  const filtered = category === "All" ? bySearch(movies) : bySearch(movies.filter((m) => m.genre === category));

  function handleSearchChange(e) {
    const value = e.target.value;
    setSearch(value);
    setShowHistory(!!value);
  }

  function handleSearchSubmit(query) {
    if (!query.trim()) return;
    addSearchHistory(query);
    setSearchHistory(getSearchHistory());
    setSearch(query);
    setShowHistory(false);
  }

  function handleHistoryClick(query) {
    handleSearchSubmit(query);
  }

  function removeHistoryItem(query, e) {
    e.stopPropagation();
    removeSearchHistory(query);
    setSearchHistory(getSearchHistory());
  }

  function toggleWatch(id) {
    setWatchlist((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      return next;
    });
  }

  function handleLogout() {
    logoutUser();
    if (onLogout) onLogout();
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-lobby-gradient text-white pb-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-4rem] top-24 h-52 w-52 rounded-full bg-pink-500/20 blur-3xl animate-float-slow"></div>
        <div className="absolute right-0 top-32 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl animate-float-slow animation-delay-3000"></div>
        <div className="absolute left-1/2 bottom-0 h-40 w-40 rounded-full bg-violet-500/15 blur-3xl animate-float-slow animation-delay-2000"></div>
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <header className="mb-10 rounded-[2rem] border border-white/10 bg-black/30 p-8 backdrop-blur-xl shadow-2xl shadow-black/40">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-pink-300">คัดสรรสำหรับคุณ</p>
              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">รวมหนังเด็ด ดูง่าย เลือกได้ทันใจ</h1>
              <p className="mt-4 max-w-2xl text-gray-300 leading-relaxed">ค้นหาหนังที่ชอบ ฟิลเตอร์ตามแนว และบันทึกรายชื่อโปรด เพื่อประสบการณ์ดูหนังออนไลน์ที่สะดวกกว่าเดิม</p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white/5 p-4 text-center border border-white/10">
                <p className="text-sm text-gray-400">ดูล่าสุด</p>
                <p className="mt-2 text-2xl font-semibold text-white">8 เรื่อง</p>
              </div>
              <div className="rounded-3xl bg-white/5 p-4 text-center border border-white/10">
                <p className="text-sm text-gray-400">แนวหนัง</p>
                <p className="mt-2 text-2xl font-semibold text-white">{categories.length}</p>
              </div>
              <div className="rounded-3xl bg-white/5 p-4 text-center border border-white/10">
                <p className="text-sm text-gray-400">โปรด</p>
                <p className="mt-2 text-2xl font-semibold text-white">{watchlist.length}</p>
              </div>
            </div>
          </div>
        </header>

        <section className="mb-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="card-fade rounded-[2rem] border border-white/10 p-6 shadow-lg shadow-black/20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold">ค้นหาหนัง</h2>
                <p className="mt-2 text-sm text-gray-400">พิมพ์ชื่อเรื่องแล้วกด Enter เพื่อค้นหาแบบรวดเร็ว</p>
              </div>
              <button
                onClick={() => handleSearchSubmit(search)}
                className="mt-3 inline-flex items-center justify-center rounded-full bg-netflix-red px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 sm:mt-0"
              >
                ค้นหา
              </button>
            </div>
            <div className="mt-6 relative">
              <input
                value={search}
                onChange={handleSearchChange}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearchSubmit(search);
                }}
                onFocus={() => setShowHistory(!!search)}
                onBlur={() => setTimeout(() => setShowHistory(false), 150)}
                placeholder="ค้นหาชื่อหนัง เช่น Stranger Things"
                className="w-full rounded-3xl border border-white/10 bg-black/40 px-5 py-4 text-white placeholder:text-gray-500 focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400/20"
              />
              {showHistory && searchHistory.length > 0 && (
                <div className="absolute inset-x-0 top-full mt-3 rounded-3xl border border-white/10 bg-black/90 p-2 shadow-2xl shadow-black/40">
                  {searchHistory.map((query, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleHistoryClick(query)}
                      className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm text-gray-200 transition hover:bg-white/5"
                    >
                      <span>🔍 {query}</span>
                      <span
                        onClick={(e) => removeHistoryItem(query, e)}
                        className="text-xs text-gray-400 hover:text-red-400"
                      >✕</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      clearSearchHistory();
                      setSearchHistory([]);
                      setShowHistory(false);
                    }}
                    className="mt-2 w-full rounded-2xl bg-white/5 px-4 py-3 text-center text-xs uppercase tracking-[0.2em] text-gray-400 transition hover:bg-white/10"
                  >
                    ล้างประวัติทั้งหมด
                  </button>
                </div>
              )}
            </div>
          </div>

          <aside className="card-fade rounded-[2rem] border border-white/10 p-6 shadow-lg shadow-black/20">
            <p className="text-sm uppercase tracking-[0.24em] text-gray-400">แนะนำวันนี้</p>
            <h3 className="mt-3 text-xl font-semibold text-white">แนวที่คนดูเยอะ</h3>
            <div className="mt-5 space-y-3">
              {categories.slice(1, 5).map((cat) => (
                <div key={cat} className="flex items-center justify-between rounded-3xl bg-white/5 px-4 py-3">
                  <span className="text-sm text-gray-200">{cat}</span>
                  <span className="rounded-full bg-netflix-red/10 px-3 py-1 text-xs text-netflix-red">Top</span>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((m) => (
            <article key={m.id} className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-black/40 shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-1 hover:shadow-pink-500/20 movie-card-glow">
              <button
                type="button"
                onClick={() => navigate(`/movie/${m.id}`)}
                className="block h-full w-full text-left"
              >
                <div className="relative overflow-hidden">
                  <img src={m.poster} alt={m.title} className="h-64 w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 transition duration-500 group-hover:opacity-100"></div>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-gray-300">{m.genre}</span>
                    <span className="text-sm text-gray-300">⭐ {m.rating}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-white">{m.title}</h3>
                  <p className="mt-2 text-sm text-gray-400">{m.year} • {m.duration}</p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => toggleWatch(m.id)}
                className="absolute right-4 top-4 rounded-full bg-black/70 p-3 text-lg text-red-400 transition hover:bg-white/10"
              >
                {watchlist.includes(m.id) ? '♥' : '♡'}
              </button>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}

