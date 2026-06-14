import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      navigate("/dashboard");
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (data.success) {
        localStorage.setItem("token", data.token);
        navigate("/dashboard");
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleRegisterRedirect = () => {
    navigate("/register");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="flex w-full max-w-2xl border border-black rounded-sm overflow-hidden shadow-none">

        {/* ── Left panel ── */}
        <div className="hidden sm:flex w-5/12 bg-black flex-col justify-between p-10 relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-48 h-48 border border-white/10 rounded-full" />
          <div className="absolute -top-5 -right-5 w-28 h-28 border border-white/[0.06] rounded-full" />
          <div className="absolute -bottom-14 -left-8 w-44 h-44 border border-white/[0.06] rounded-full" />

          <div>
            {/* Logo / brand dot */}
            <div className="flex items-center gap-2 mb-10">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span className="text-white/40 text-[10px] tracking-[0.15em] uppercase">System</span>
            </div>

            {/* Big heading */}
            <h1 className="text-5xl font-bold text-white leading-[1.05] tracking-tight">
              Sign<br />In.
            </h1>

            {/* Divider */}
            <div className="w-8 h-0.5 bg-white/30 my-5" />

            <p className="text-white/35 text-xs leading-relaxed">
              Access your<br />workspace securely.
            </p>
          </div>

          {/* Bottom label */}
          <div className="flex items-center gap-2">
            <div className="w-5 h-px bg-white/20" />
            <span className="text-white/20 text-[10px] tracking-widest">B&amp;W</span>
            <div className="w-5 h-px bg-white/20" />
          </div>
        </div>

        {/* ── Right panel ── */}
        <div className="flex-1 bg-white px-8 py-10 flex flex-col justify-center relative">
          {/* Corner dots */}
          <div className="absolute top-3 right-3 flex gap-1">
            <div className="w-1.5 h-1.5 border border-gray-200" />
            <div className="w-1.5 h-1.5 border border-gray-200" />
            <div className="w-1.5 h-1.5 bg-black" />
          </div>

          <p className="text-[10px] tracking-[0.15em] uppercase text-gray-400 mb-6">
            credentials
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-0">

            {/* Username */}
            <div className="mb-5">
              <label className="block text-[10px] tracking-[0.12em] uppercase text-gray-400 font-medium mb-1.5">
                Username
              </label>
              <div className="flex items-center border-b border-b-black pb-2 gap-2">
                <svg className="w-3.5 h-3.5 text-gray-300 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                </svg>
                <input
                  type="text"
                  name="username"
                  placeholder="your_username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  className="flex-1 border-none outline-none text-sm text-black bg-transparent font-mono placeholder:text-gray-300"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-8">
              <label className="block text-[10px] tracking-[0.12em] uppercase text-gray-400 font-medium mb-1.5">
                Password
              </label>
              <div className="flex items-center border-b border-b-black pb-2 gap-2">
                <svg className="w-3.5 h-3.5 text-gray-300 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <rect x="3" y="11" width="18" height="11" rx="2" />
                  <path d="M7 11V7a5 5 0 0110 0v4" />
                </svg>
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="flex-1 border-none outline-none text-sm text-black bg-transparent font-mono tracking-widest placeholder:text-gray-300"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-black text-white rounded-sm py-3 text-[11px] tracking-[0.15em] uppercase font-medium flex items-center justify-center gap-2 hover:bg-gray-800 active:scale-[0.98] transition-all"
            >
              <span>Login</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>

          {/* Register */}
          <p className="mt-6 text-xs text-gray-400 text-center">
            Not a user?{" "}
            <span
              onClick={handleRegisterRedirect}
              className="text-black font-medium pb-px cursor-pointer hover:opacity-50 transition-opacity"
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;