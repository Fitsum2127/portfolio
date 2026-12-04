import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/admin/Login";
import AdminLayout from "./pages/admin/AdminLayout";
import Messages from "./pages/admin/Messages";
import Settings from "./pages/admin/Settings";
import CrudPage from "./components/admin/CrudPage";
import { useEffect } from "react";
import api from "./api";
import { applySiteMeta } from "./siteMeta";
const projectFields = [
  { name: "title", label: "Title" },
  { name: "description", label: "Description", type: "textarea" },
  { name: "link", label: "Deployed link (https://...)" },
  { name: "sort_order", label: "Order (1, 2, 3...)", type: "number" },
];
const skillFields = [
  { name: "name", label: "Name" },
  { name: "icon", label: "Icon", options: ["html", "css", "js", "react", "node", "express", "mysql", "tailwind"] },
  { name: "description", label: "Description", type: "textarea" },
  { name: "sort_order", label: "Order", type: "number" },
];
const serviceFields = [
  { name: "title", label: "Title" },
  { name: "icon", label: "Icon", options: ["web", "design", "speed", "mobile", "app", "seo"] },
  { name: "description", label: "Description", type: "textarea" },
  { name: "sort_order", label: "Order", type: "number" },
];

export default function App() {
   useEffect(() => {
    api.get("/api/portfolio").then((r) => applySiteMeta(r.data.settings)).catch(() => {});
  }, []);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="messages" replace />} />
        <Route path="messages" element={<Messages />} />
        <Route path="projects" element={<CrudPage key="p" title="Projects" endpoint="projects" fields={projectFields} image />} />
        <Route path="skills" element={<CrudPage key="s" title="Skills" endpoint="skills" fields={skillFields} />} />
        <Route path="services" element={<CrudPage key="v" title="Services" endpoint="services" fields={serviceFields} />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}