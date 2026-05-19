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
    <div className="min-h-screen flex items-center justify-center bg-netflix-black p-6">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="hidden md:flex flex-col items-start justify-center px-8">
          <h1 className="text-4xl font-extrabold text-white mb-4">ล็อกอินเพื่อดูหนัง</h1>
          <p className="text-gray-300">เข้าถึงหนังใหม่ รีวิว และรายการโปรดของคุณได้ทันที</p>
        </div>

        <div className="bg-netflix-slate rounded-2xl shadow p-8 border border-gray-800">
          <h3 className="text-2xl font-bold text-white mb-4">เข้าสู่ระบบ</h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">อีเมล</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-netflix-red text-white"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">รหัสผ่าน</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-netflix-red text-white"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}

            <div className="flex items-center justify-between">
              <button type="submit" className="bg-netflix-red text-white px-6 py-2 rounded-full font-semibold hover:brightness-90 transition">เข้าสู่ระบบ</button>
              <button type="button" onClick={() => navigate("/signup")} className="text-sm text-gray-200 hover:underline">สมัครสมาชิก</button>
            </div>
          </form>

          <div className="mt-6 text-xs text-gray-400">
            
          </div>
        </div>
      </div>
    </div>
  );
}

