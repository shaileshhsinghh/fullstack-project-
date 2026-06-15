import { useState } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";

const EditTodo = () => {
  const { state } = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: state?.todo?.title || "",
    description: state?.todo?.description || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`http://localhost:3000/api/todo/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to update todo");

      navigate("/dashboard");
    } catch (error) {
      console.error("Error updating todo:", error);
    }
  };

  const handleCancel = () => {
    navigate("/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <div className="flex w-full max-w-2xl border border-black rounded-sm overflow-hidden">

        {/* Left panel */}
        <div className="hidden sm:flex w-5/12 bg-black flex-col justify-between p-10 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-48 h-48 border border-white/10 rounded-full" />
          <div className="absolute -top-5 -right-5 w-28 h-28 border border-white/[0.06] rounded-full" />
          <div className="absolute -bottom-14 -left-8 w-44 h-44 border border-white/[0.06] rounded-full" />

          <div>
            <div className="flex items-center gap-2 mb-10">
              <div className="w-2 h-2 bg-white rounded-full" />
              <span className="text-white/40 text-[10px] tracking-[0.15em] uppercase">System</span>
            </div>

            <h1 className="text-5xl font-bold text-white leading-[1.05] tracking-tight">
              Edit<br />Todo.
            </h1>

            <div className="w-8 h-0.5 bg-white/30 my-5" />

            {/* Show original values */}
            <div className="space-y-3">
              <div>
                <p className="text-white/25 text-[9px] tracking-[0.15em] uppercase mb-1">Original title</p>
                <p className="text-white/50 text-xs font-mono leading-relaxed">{state?.todo?.title}</p>
              </div>
              <div>
                <p className="text-white/25 text-[9px] tracking-[0.15em] uppercase mb-1">Original description</p>
                <p className="text-white/50 text-xs font-mono leading-relaxed">{state?.todo?.description}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-5 h-px bg-white/20" />
            <span className="text-white/20 text-[10px] tracking-widest">B&amp;W</span>
            <div className="w-5 h-px bg-white/20" />
          </div>
        </div>

        {/* Right panel */}
        <div className="flex-1 bg-white px-8 py-10 flex flex-col justify-center relative">
          {/* Corner dots */}
          <div className="absolute top-3 right-3 flex gap-1">
            <div className="w-1.5 h-1.5 border border-gray-200" />
            <div className="w-1.5 h-1.5 border border-gray-200" />
            <div className="w-1.5 h-1.5 bg-black" />
          </div>

          <p className="text-[10px] tracking-[0.15em] uppercase text-gray-400 mb-6">
            update entry
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col">

            {/* Title */}
            <div className="mb-5">
              <label className="block text-[10px] tracking-[0.12em] uppercase text-gray-400 font-medium mb-1.5">
                Title
              </label>
              <div className="flex items-center border-b border-black pb-2 gap-2">
                <svg className="w-3.5 h-3.5 text-gray-300 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
                </svg>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="flex-1 border-none outline-none text-sm text-black bg-transparent font-mono placeholder:text-gray-300"
                />
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <label className="block text-[10px] tracking-[0.12em] uppercase text-gray-400 font-medium mb-1.5">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className="w-full border-b border-black pb-2 text-sm text-black bg-transparent font-mono placeholder:text-gray-300 outline-none resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleCancel}
                className="flex-1 border border-black/20 hover:border-black text-black rounded-sm py-2.5 text-[11px] tracking-[0.15em] uppercase font-medium flex items-center justify-center gap-2 hover:bg-gray-50 active:scale-[0.98] transition-all"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
                </svg>
                Cancel
              </button>

              <button
                type="submit"
                className="flex-1 bg-black text-white border border-black rounded-sm py-2.5 text-[11px] tracking-[0.15em] uppercase font-medium flex items-center justify-center gap-2 hover:bg-gray-800 active:scale-[0.98] transition-all"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditTodo;