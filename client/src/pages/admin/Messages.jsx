import { useEffect, useState } from "react";
import api from "../../api";
import { ConfirmDialog, Toast, useToast } from "../../components/admin/feedback";

export default function Messages() {
  const [items, setItems] = useState([]);
  const [openId, setOpenId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, showToast] = useToast();

  const load = () => api.get("/api/admin/messages").then((r) => setItems(r.data));
  useEffect(() => {
    load();
  }, []);

  const toggle = async (m) => {
    setOpenId(openId === m.id ? null : m.id);
    if (!m.is_read) {
      await api.patch(`/api/admin/messages/${m.id}/read`);
      setItems((list) => list.map((x) => (x.id === m.id ? { ...x, is_read: 1 } : x)));
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/api/admin/messages/${deleteId}`);
      showToast("Message deleted.");
      load();
    } catch {
      showToast("Could not delete. Try again.", "err");
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  const unread = items.filter((m) => !m.is_read).length;

  return (
    <div>
      <h1 className="font-display text-3xl font-bold mb-6">
        Inbox {unread > 0 && <span className="ml-2 text-sm bg-hot text-bg rounded-full px-3 py-1 align-middle">{unread} new</span>}
      </h1>

      <div className="space-y-3">
        {items.map((m) => (
          <div key={m.id} className={`glass p-4 ${!m.is_read ? "border-primary/60" : ""}`}>
            <button onClick={() => toggle(m)} className="w-full text-left flex items-center gap-3">
              {!m.is_read && <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />}
              <div className="flex-1 min-w-0">
                <p className="font-semibold truncate">{m.name} <span className="text-white/40 font-normal text-sm">&lt;{m.email}&gt;</span></p>
                <p className="text-white/50 text-sm truncate">{m.subject || "(no subject)"}</p>
              </div>
              <span className="text-white/40 text-xs shrink-0">{new Date(m.created_at).toLocaleString()}</span>
            </button>

            {openId === m.id && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="whitespace-pre-wrap text-sm text-white/80">{m.message}</p>
                <div className="flex gap-3 mt-4">
                  <a
                    href={`mailto:${m.email}?subject=${encodeURIComponent("Re: " + (m.subject || ""))}`}
                    className="px-4 py-2 rounded-lg bg-primary text-bg text-sm font-semibold"
                  >
                    Reply by email
                  </a>
                  <button onClick={() => setDeleteId(m.id)} className="px-4 py-2 rounded-lg bg-hot/20 text-hot text-sm">Delete</button>
                </div>
              </div>
            )}
          </div>
        ))}
        {!items.length && <p className="text-white/40">No messages yet.</p>}
      </div>

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete this message?"
        text="This cannot be undone."
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteId(null)}
      />
      <Toast toast={toast} />
    </div>
  );
}