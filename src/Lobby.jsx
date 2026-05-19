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
    <div className="min-h-screen bg-netflix-black text-white p-6">
      <header className="max-w-7xl mx-auto flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-extrabold">แนะนำหนังสำหรับคุณ</h1>
          <p className="text-sm text-gray-400 mt-1">สวัสดี, {userName} 👋</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <input 
              value={search} 
              onChange={handleSearchChange}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleSearchSubmit(search);
                }
              }}
              onFocus={() => setShowHistory(!!search)}
              onBlur={() => setTimeout(() => setShowHistory(false), 150)}
              placeholder="ค้นหาหนัง" 
              className="px-3 py-1 rounded bg-gray-800 text-gray-200 w-48"
            />
            {showHistory && searchHistory.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-gray-800 border border-gray-700 rounded shadow-lg z-10 max-h-64 overflow-y-auto">
                {searchHistory.map((query, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleHistoryClick(query)}
                    className="px-3 py-2 hover:bg-gray-700 cursor-pointer flex items-center justify-between group"
                  >
                    <span className="text-sm text-gray-300">🔍 {query}</span>
                    <button
                      onClick={(e) => removeHistoryItem(query, e)}
                      className="opacity-0 group-hover:opacity-100 text-xs text-gray-400 hover:text-red-400 transition"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                {searchHistory.length > 0 && (
                  <div
                    onClick={() => {
                      clearSearchHistory();
                      setSearchHistory([]);
                      setShowHistory(false);
                    }}
                    className="px-3 py-2 border-t border-gray-700 text-xs text-gray-400 hover:text-red-400 cursor-pointer text-center"
                  >
                    ล้างประวัติทั้งหมด
                  </div>
                )}
              </div>
            )}
          </div>
          <button onClick={handleLogout} className="text-sm text-gray-300 hover:text-white">ออกจากระบบ</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        <div className="mb-6">
          <div className="flex space-x-3 overflow-x-auto py-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full font-medium ${category === cat ? 'bg-netflix-red text-white' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {filtered.map((m) => (
            <article key={m.id} className="bg-netflix-slate rounded-lg overflow-hidden shadow-lg border border-gray-800 relative">
              <button onClick={() => navigate(`/movie/${m.id}`)} className="w-full text-left">
                <img src={m.poster} alt={m.title} className="w-full h-64 object-cover" />
                <div className="p-3">
                  <h3 className="font-bold text-lg">{m.title}</h3>
                  <div className="text-sm text-gray-300">{m.year} • {m.duration} • ⭐ {m.rating}</div>
                </div>
              </button>
              <button onClick={() => toggleWatch(m.id)} className="absolute top-3 right-3 bg-black/50 p-2 rounded-full text-red-400">{watchlist.includes(m.id) ? '♥' : '♡'}</button>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}

