import { useState } from "react";
import { useNavigate } from "react-router-dom";

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    fullname: "",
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        navigate("/login");
      }
    } catch (error) {
      console.error("Registration failed: ", error);
    }
  };

  const handleLoginRedirect = () => {
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="flex w-full max-w-2xl border border-black rounded-sm overflow-hidden">

        {/* ── Left panel ── */}
        <div className="hidden sm:flex w-5/12 bg-black flex-col justify-between p-10 relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-48 h-48 border border-white/10 rounded-full" />
          <div className="absolute -top-5 -right-5 w-28 h-28 border border-white/[0.06] rounded-full" />
          <div className="absolute -bottom-14 -left-8 w-44 h-44 border border-white/[0.06] rounded-full" />

          <div>
            {/* Brand dot */}
            <div className="flex items-center gap-2 mb-10">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span className="text-white/40 text-[10px] tracking-[0.15em] uppercase">System</span>
            </div>

            {/* Big heading */}
            <h1 className="text-5xl font-bold text-white leading-[1.05] tracking-tight">
              Join<br />Us.
            </h1>

            {/* Divider */}
            <div className="w-8 h-0.5 bg-white/30 my-5" />

            <p className="text-white/35 text-xs leading-relaxed">
              Create your account<br />and get started.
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
            new account
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col">

            {/* Full Name */}
            <div className="mb-5">
              <label className="block text-[10px] tracking-[0.12em] uppercase text-gray-400 font-medium mb-1.5">
                Full Name
              </label>
              <div className="flex items-center border-b border-black pb-2 gap-2">
                <svg className="w-3.5 h-3.5 text-gray-300 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
                <input
                  type="text"
                  name="fullname"
                  placeholder="John Doe"
                  value={formData.fullname}
                  onChange={handleChange}
                  required
                  className="flex-1 border-none outline-none text-sm text-black bg-transparent font-mono placeholder:text-gray-300"
                />
              </div>
            </div>

            {/* Username */}
            <div className="mb-5">
              <label className="block text-[10px] tracking-[0.12em] uppercase text-gray-400 font-medium mb-1.5">
                Username
              </label>
              <div className="flex items-center border-b border-black pb-2 gap-2">
                <svg className="w-3.5 h-3.5 text-gray-300 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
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
              <div className="flex items-center border-b border-black pb-2 gap-2">
                <svg className="w-3.5 h-3.5 text-gray-300 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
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
              <span>Register</span>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zM4 19.235v-.11a6.375 6.375 0 0112.75 0v.109A12.318 12.318 0 0110.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
              </svg>
            </button>
          </form>

          {/* Login redirect */}
          <p className="mt-6 text-xs text-gray-400 text-center">
            Already a user?{" "}
            <span
              onClick={handleLoginRedirect}
              className="text-black font-medium pb-px cursor-pointer hover:opacity-50 transition-opacity"
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterForm;