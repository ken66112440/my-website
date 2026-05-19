import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup({ onSignup }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !confirmPassword) {
      setError("กรุณากรอกข้อมูลให้ครบถ้วน");
      return;
    }

    if (password !== confirmPassword) {
      setError("รหัสผ่านไม่ตรงกัน");
      return;
    }

    if (password.length < 6) {
      setError("รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
      return;
    }

    try {
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("userName", name);
    } catch (e) {}
    if (onSignup) onSignup();
    navigate("/lobby");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-netflix-black p-6">
      <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="hidden md:flex flex-col items-start justify-center px-8">
          <h1 className="text-4xl font-extrabold text-white mb-4">สมัครสมาชิกใหม่</h1>
          <p className="text-gray-300">เข้าร่วมและเพลิดเพลินไปกับหนังเรื่องโปรดของคุณ</p>
        </div>

        <div className="bg-netflix-slate rounded-2xl shadow p-8 border border-gray-800">
          <h3 className="text-2xl font-bold text-white mb-4">สร้างบัญชี</h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">ชื่อ</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-netflix-red text-white"
                placeholder="ชื่อของคุณ"
              />
            </div>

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

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">ยืนยันรหัสผ่าน</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-transparent border border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-netflix-red text-white"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}

            <div className="flex gap-3 pt-2">
              <button type="submit" className="flex-1 bg-netflix-red text-white px-6 py-2 rounded-full font-semibold hover:brightness-90 transition">สมัครสมาชิก</button>
              <button type="button" onClick={() => navigate("/login")} className="flex-1 px-6 py-2 rounded-full border border-gray-600 text-gray-300 hover:text-white transition">ยกเลิก</button>
            </div>
          </form>

          <div className="mt-4 text-center text-sm text-gray-400">
            มีบัญชีอยู่แล้ว? <button onClick={() => navigate("/login")} className="text-gray-200 hover:underline">เข้าสู่ระบบ</button>
          </div>
        </div>
      </div>
    </div>
  );
}
