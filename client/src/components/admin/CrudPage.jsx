import { useEffect, useState } from "react";
import api, { imgUrl } from "../../api";
import { ConfirmDialog, Toast, useToast } from "./feedback";

export default function CrudPage({ title, endpoint, fields, image = false }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({});
  const [file, setFile] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, showToast] = useToast();

  const url = `/api/admin/${endpoint}`;
  const load = () => api.get(url).then((r) => setItems(r.data));
  useEffect(() => {
    load();
  }, [endpoint]);

  const blank = () =>
    Object.fromEntries(
      fields.map((f) => [f.name, f.options ? f.options[0] : f.type === "number" ? 0 : ""])
    );

  const openForm = (item) => {
    setForm(item ? { ...item } : blank());
    setFile(null);
    setError("");
    setOpen(true);
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    const fd = new FormData();
    fields.forEach((f) => fd.append(f.name, form[f.name] ?? ""));
    if (file) fd.append("image", file);
    try {
      const editing = Boolean(form.id);
      if (editing) await api.put(`${url}/${form.id}`, fd);
      else await api.post(url, fd);
      setOpen(false);
      showToast(editing ? "Changes saved." : "Added successfully.");
      load();
    } catch (err) {
      setError(err.response?.data?.error || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`${url}/${deleteId}`);
      showToast("Deleted successfully.");
      load();
    } catch {
      showToast("Could not delete. Try again.", "err");
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  const input =
    "w-full bg-white/10 border border-white/10 rounded-lg px-4 py-2.5 text-sm outline-none focus:border-primary transition";

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-3xl font-bold">{title}</h1>
        <button onClick={() => openForm(null)} className="px-5 py-2 rounded-lg bg-primary text-bg font-semibold text-sm hover:opacity-90">
          + Add new
        </button>
      </div>

      <div className="space-y-3">
        {items.map((it) => (
          <div key={it.id} className="glass p-4 flex items-center gap-4">
            {image && (
              <div className="w-24 h-16 rounded-lg overflow-hidden bg-white/10 shrink-0">
                {it.image && <img src={imgUrl(it.image)} alt="" className="w-full h-full object-cover" />}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{it[fields[0].name]}</p>
              <p className="text-white/50 text-sm truncate">{it.description}</p>
              {it.link && <p className="text-primary text-xs truncate">{it.link}</p>}
            </div>
            <button onClick={() => openForm(it)} className="text-sm px-3 py-1.5 rounded-lg bg-white/10 hover:bg-primary/30">Edit</button>
            <button onClick={() => setDeleteId(it.id)} className="text-sm px-3 py-1.5 rounded-lg bg-hot/20 text-hot hover:bg-hot/40">Delete</button>
          </div>
        ))}
        {!items.length && <p className="text-white/40">Nothing here yet.</p>}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form onSubmit={save} className="glass bg-bg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto space-y-4">
            <h2 className="font-display text-2xl font-bold">{form.id ? "Edit" : "Add"} {title.toLowerCase()}</h2>

            {fields.map((f) => (
              <label key={f.name} className="block text-sm text-white/70">
                {f.label}
                {f.options ? (
                  <select className={input + " mt-1"} value={form[f.name]} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}>
                    {f.options.map((o) => (
                      <option key={o} value={o} className="bg-bg">{o}</option>
                    ))}
                  </select>
                ) : f.type === "textarea" ? (
                  <textarea rows="3" className={input + " mt-1"} value={form[f.name] ?? ""} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} required />
                ) : (
                  <input type={f.type || "text"} className={input + " mt-1"} value={form[f.name] ?? ""} onChange={(e) => setForm({ ...form, [f.name]: e.target.value })} required={f.name !== "link" && f.name !== "sort_order"} />
                )}
              </label>
            ))}

            {image && (
              <label className="block text-sm text-white/70">
                Screenshot image {form.id && "(leave empty to keep current)"}
                <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} className="block mt-1 text-sm" />
              </label>
            )}

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 rounded-lg bg-white/10 text-sm">Cancel</button>
              <button disabled={saving} className="px-5 py-2 rounded-lg bg-primary text-bg font-semibold text-sm disabled:opacity-50">
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete this item?"
        text="This cannot be undone."
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
      <Toast toast={toast} />
    </div>
  );
}