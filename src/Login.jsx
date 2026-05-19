import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("กรุณากรอกอีเมลและรหัสผ่าน");
      return;
    }
    try {
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("userName", email.split("@")[0] || "User");
    } catch (e) {}
    if (onLogin) onLogin();
    navigate("/lobby");
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-login-gradient p-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-10 top-16 h-56 w-56 rounded-full bg-pink-500/25 blur-3xl animate-float-slow"></div>
        <div className="absolute right-0 top-24 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl animate-float-slow animation-delay-2000"></div>
        <div className="absolute left-1/2 bottom-10 h-44 w-44 rounded-full bg-violet-500/20 blur-3xl animate-float-slow animation-delay-4000"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="hidden md:flex flex-col justify-center px-8 space-y-6">
          <div className="text-white/90 max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-pink-300">Movie App</span>
            <h1 className="mt-6 text-5xl font-extrabold text-white tracking-tight text-neon">ล็อกอินเพื่อดูหนัง</h1>
            <p className="mt-4 text-gray-300 leading-relaxed">เข้าถึงหนังใหม่ รีวิว และรายการโปรดของคุณได้ทันที พร้อมประสบการณ์ที่ลื่นไหลและบรรยากาศเข้มข้นกว่าเดิม</p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-300">
            <div className="rounded-3xl bg-white/5 p-4 border border-white/10 shadow-sm">
              <p className="font-semibold text-white">แนะนำหนัง</p>
              <p className="mt-2 text-gray-400">เลือกได้ตามอารมณ์ของคุณ</p>
            </div>
            <div className="rounded-3xl bg-white/5 p-4 border border-white/10 shadow-sm">
              <p className="font-semibold text-white">ความปลอดภัย</p>
              <p className="mt-2 text-gray-400">ระบบล็อกอินพร้อมจัดเก็บข้อมูลอย่างปลอดภัย</p>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-[2rem] shadow-2xl shadow-black/50 p-8 border border-white/10 transition duration-500 hover:-translate-y-1 hover:shadow-pink-500/30">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white">เข้าสู่ระบบ</h3>
              <p className="text-sm text-gray-400">ลงชื่อเข้าใช้เพื่อเข้าถึงคอนเทนต์ของคุณ</p>
            </div>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white text-opacity-80">Secure</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">อีเมล</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">รหัสผ่าน</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="submit" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-netflix-red text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-netflix-red/20 hover:brightness-105 transition duration-200">
                เข้าสู่ระบบ
              </button>
              <button type="button" onClick={() => navigate("/signup")} className="w-full sm:w-auto text-sm text-gray-200 hover:text-white underline-offset-4 hover:underline">
                สมัครสมาชิก
              </button>
            </div>
          </form>

          <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 text-xs text-gray-400">
            <p className="font-medium text-white mb-2">เคล็ดลับ</p>
            <p>ใช้รหัสผ่านที่แข็งแรงและอย่าแชร์บัญชีของคุณกับผู้อื่น</p>
          </div>
        </div>
      </div>
    </div>
  );
}

