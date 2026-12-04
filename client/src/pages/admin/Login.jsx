import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const r = await api.post("/api/auth/login", form);
      localStorage.setItem("token", r.data.token);
      nav("/admin/messages");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const input =
    "w-full bg-white/10 border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-primary transition";

  return (
    <div className="min-h-screen flex items-center justify-center px-5">
      <form onSubmit={submit} className="glass p-8 w-full max-w-sm space-y-4">
        <h1 className="font-display text-3xl font-bold">Admin Login</h1>
        <input className={input} placeholder="Username" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
        <input className={input} type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button disabled={loading} className="btn-neon w-full text-xs">{loading ? "..." : "Login"}</button>
      </form>
    </div>
  );
}