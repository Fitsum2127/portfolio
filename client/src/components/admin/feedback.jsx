import { useState, useCallback, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiAlertTriangle, FiCheckCircle, FiXCircle } from "react-icons/fi";

/* On-screen confirm box (replaces the browser alert) */
export function ConfirmDialog({
  open,
  title = "Delete this item?",
  text = "This cannot be undone.",
  confirmText = "Delete",
  loading = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="glass bg-bg w-full max-w-sm p-6 text-center"
          >
            <div className="w-14 h-14 mx-auto rounded-full bg-hot/20 text-hot flex items-center justify-center text-2xl">
              <FiAlertTriangle />
            </div>
            <h3 className="font-display text-xl font-bold mt-4">{title}</h3>
            <p className="text-white/60 text-sm mt-2">{text}</p>

            <div className="flex gap-3 mt-6">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onConfirm}
                disabled={loading}
                className="flex-1 py-2.5 rounded-lg bg-hot text-bg font-semibold text-sm hover:opacity-90 disabled:opacity-50 transition"
              >
                {loading ? "Deleting..." : confirmText}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Small notice in the corner: "Deleted successfully" */
export function useToast() {
  const [toast, setToast] = useState(null);
  const timer = useRef();

  const show = useCallback((text, type = "ok") => {
    clearTimeout(timer.current);
    setToast({ text, type, id: Date.now() });
    timer.current = setTimeout(() => setToast(null), 3000);
  }, []);

  return [toast, show];
}

export function Toast({ toast }) {
  return (
    <div className="fixed bottom-6 right-6 z-[110]">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20 }}
            className={`flex items-center gap-3 px-5 py-3 rounded-xl border shadow-2xl backdrop-blur-md text-sm ${
              toast.type === "ok"
                ? "bg-accent/15 border-accent/40 text-accent"
                : "bg-hot/15 border-hot/40 text-hot"
            }`}
          >
            {toast.type === "ok" ? <FiCheckCircle className="text-lg" /> : <FiXCircle className="text-lg" />}
            {toast.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}