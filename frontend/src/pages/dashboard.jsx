import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [data, setData] = useState({ count: 0, data: [] });
  const [formData, setFormData] = useState({
    title: "",
    description: "",
  });

  const [doneTodos, setDoneTodos] = useState([]);

  const toggleDone = (id) => {
    setDoneTodos((prev) =>
      prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
    );
  };

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    const getTodos = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch("http://localhost:3000/api/seeall", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) throw new Error("Failed to Fetch");

        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error("Error fetching todos:", error);
      }
    };
    getTodos();
  }, []);

  const handleCreateTodo = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:3000/api/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to create Todo");

      const result = await response.json();

      setData((prev) => ({
        count: prev.count + 1,
        data: [result.data, ...prev.data],
      }));
      setFormData({ title: "", description: "" });
    } catch (error) {
      console.error("Error creating todo:", error);
    }
  };

  const handleEdit = async (todo) => {
    navigate(`/edit/${todo._id}`, { state: { todo } });
  };

  const handleDelete = async (todoId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`http://localhost:3000/api/todo/${todoId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) throw new Error("Failed to delete Todo");

      setData((prev) => ({
        count: prev.count - 1,
        data: prev.data.filter((todo) => todo._id !== todoId),
      }));
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">

      {/* Sidebar */}
      <aside className="w-60 bg-black hidden md:flex flex-col justify-between py-8 px-6 relative overflow-hidden shrink-0">
        <div className="absolute -top-10 -right-10 w-40 h-40 border border-white/10 rounded-full pointer-events-none" />
        <div className="absolute -bottom-12 -left-6 w-36 h-36 border border-white/[0.06] rounded-full pointer-events-none" />

        <div>
          <div className="flex items-center gap-2 mb-10">
            <div className="w-2 h-2 bg-white rounded-full" />
            <span className="text-white text-sm font-medium tracking-widest uppercase">MyApp</span>
          </div>

          <div className="w-full h-px bg-white/10 mb-6" />

          <nav className="space-y-1">
            <div className="flex items-center gap-2 px-3 py-2 bg-white/10 rounded-sm">
              <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
              </svg>
              <span className="text-white text-[11px] tracking-[0.1em] uppercase font-medium">Todos</span>
            </div>
          </nav>
        </div>

        <div>
          <div className="w-full h-px bg-white/10 mb-4" />
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 text-white/50 hover:text-white hover:bg-white/10 rounded-sm transition-all text-[11px] tracking-[0.1em] uppercase"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
            </svg>
            Logout
          </button>
          <div className="flex items-center gap-2 mt-6">
            <div className="w-4 h-px bg-white/20" />
            <span className="text-white/20 text-[9px] tracking-widest">B&W</span>
            <div className="w-4 h-px bg-white/20" />
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Navbar */}
        <header className="bg-white border-b border-black/10 px-6 py-3.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-1 h-5 bg-black rounded-full" />
            <h1 className="text-sm font-medium tracking-[0.08em] uppercase text-black">Todo Dashboard</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-black rounded-full" />
            <span className="text-[11px] tracking-widest uppercase text-gray-400">Welcome</span>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* Create Todo */}
          <div className="bg-white border border-black rounded-sm p-6 max-w-xl relative">
            <div className="absolute top-3 right-3 flex gap-1">
              <div className="w-1.5 h-1.5 border border-gray-200" />
              <div className="w-1.5 h-1.5 border border-gray-200" />
              <div className="w-1.5 h-1.5 bg-black" />
            </div>

            <p className="text-[10px] tracking-[0.15em] uppercase text-gray-400 mb-5">new entry</p>

            <form onSubmit={handleCreateTodo}>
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
                    placeholder="What needs to be done?"
                    value={formData.title}
                    onChange={handleChange}
                    className="flex-1 border-none outline-none text-sm text-black bg-transparent font-mono placeholder:text-gray-300"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-[10px] tracking-[0.12em] uppercase text-gray-400 font-medium mb-1.5">
                  Description
                </label>
                <textarea
                  name="description"
                  placeholder="Add some details..."
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  className="w-full border-b border-black pb-2 text-sm text-black bg-transparent font-mono placeholder:text-gray-300 outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-black text-white rounded-sm py-2.5 text-[11px] tracking-[0.15em] uppercase font-medium flex items-center justify-center gap-2 hover:bg-gray-800 active:scale-[0.98] transition-all"
              >
                <span>Create Todo</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </button>
            </form>
          </div>

          {/* Todo List */}
          <div className="bg-white border border-black rounded-sm p-6 max-w-xl relative">
            <div className="absolute top-3 right-3 flex gap-1">
              <div className="w-1.5 h-1.5 border border-gray-200" />
              <div className="w-1.5 h-1.5 border border-gray-200" />
              <div className="w-1.5 h-1.5 bg-black" />
            </div>

            <div className="flex items-center justify-between mb-5">
              <p className="text-[10px] tracking-[0.15em] uppercase text-gray-400">your todos</p>
              <span className="text-[10px] tracking-widest font-mono text-black border border-black px-2 py-0.5 rounded-sm">
                {data.count}
              </span>
            </div>

            {data.count === 0 ? (
              <div className="flex flex-col items-center py-8 gap-3">
                <div className="w-8 h-8 border border-dashed border-gray-300 rounded-sm flex items-center justify-center">
                  <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </div>
                <p className="text-[11px] tracking-widest uppercase text-gray-300">No todos yet</p>
              </div>
            ) : (
              // Replace your todo list map section with this

              <div className="space-y-3">
                {data.data.map((todo, index) => (
                  <div
                    key={todo._id}
                    className="border border-black/10 hover:border-black rounded-sm p-4 transition-all group"
                  >
                    <div className="flex items-start gap-3">

                      {/* Checkbox */}
                      <button
                        onClick={() => toggleDone(todo._id)}
                        className={`mt-0.5 w-4 h-4 shrink-0 border rounded-sm flex items-center justify-center transition-all ${doneTodos.includes(todo._id)
                          ? "bg-black border-black"
                          : "border-black/30 hover:border-black"
                          }`}
                      >
                        {doneTodos.includes(todo._id) && (
                          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                          </svg>
                        )}
                      </button>

                      {/* Index */}
                      <span className="text-[10px] font-mono text-gray-300 mt-0.5 shrink-0">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="flex-1 min-w-0">
                        <h3 className={`text-sm font-medium tracking-tight transition-all ${doneTodos.includes(todo._id)
                          ? "line-through text-gray-300"
                          : "text-black"
                          }`}>
                          {todo.title}
                        </h3>
                        {todo.description && (
                          <p className={`text-xs mt-1 font-mono leading-relaxed transition-all ${doneTodos.includes(todo._id)
                            ? "line-through text-gray-200"
                            : "text-gray-400"
                            }`}>
                            {todo.description}
                          </p>
                        )}

                        <div className="flex items-center gap-2 mt-3">
                          {/* Edit */}
                          <button
                            onClick={() => handleEdit(todo)}
                            disabled={doneTodos.includes(todo._id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 border border-black/20 hover:border-black rounded-sm text-[10px] tracking-[0.1em] uppercase text-gray-500 hover:text-black transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:border-black/20 disabled:hover:text-gray-500"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487z" />
                            </svg>
                            Edit
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => handleDelete(todo._id)}
                            className="flex items-center gap-1.5 px-3 py-1.5 border border-black/20 hover:border-black hover:bg-black rounded-sm text-[10px] tracking-[0.1em] uppercase text-gray-500 hover:text-white transition-all active:scale-95"
                          >
                            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                            </svg>
                            Delete
                          </button>
                        </div>
                      </div>

                      <div className="w-1.5 h-1.5 bg-black rounded-full mt-1.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  );
};

export default Dashboard;