import { NavLink, Outlet, Navigate, useNavigate } from "react-router-dom";

const links = [
  ["Inbox", "/admin/messages"],
  ["Projects", "/admin/projects"],
  ["Skills", "/admin/skills"],
  ["Services", "/admin/services"],
  ["Settings", "/admin/settings"],
];

export default function AdminLayout() {
  const nav = useNavigate();
  if (!localStorage.getItem("token")) return <Navigate to="/admin/login" replace />;

  const logout = () => {
    localStorage.removeItem("token");
    nav("/admin/login");
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <aside className="md:w-60 bg-bg/80 backdrop-blur border-b md:border-b-0 md:border-r border-white/10 p-5 flex md:flex-col gap-3 overflow-x-auto">
        <h2 className="hidden md:block font-display text-2xl font-bold mb-4">
          Admin<span className="text-primary">.</span>
        </h2>
        {links.map(([label, to]) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `px-4 py-2 rounded-lg text-sm whitespace-nowrap transition ${
                isActive ? "bg-primary/20 text-primary" : "text-white/70 hover:bg-white/10"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
        <div className="md:mt-auto flex md:flex-col gap-3">
          <a href="/" target="_blank" className="px-4 py-2 text-sm text-white/60 hover:text-primary whitespace-nowrap">View site ↗</a>
          <button onClick={logout} className="px-4 py-2 text-sm text-left text-hot hover:bg-white/10 rounded-lg">Logout</button>
        </div>
      </aside>

      <main className="flex-1 p-5 md:p-10 overflow-x-hidden">
        <Outlet />
      </main>
    </div>
  );
}