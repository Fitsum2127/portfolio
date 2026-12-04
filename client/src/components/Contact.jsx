import { useState } from "react";
import { motion } from "framer-motion";
import { FiSend } from "react-icons/fi";
import api from "../api";
import SectionTitle from "./SectionTitle";
import ContactIllustration from "./ContactIllustration";

const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      await api.post("/api/contact", form);
      setStatus({ type: "ok", text: "Message sent. Thank you, I will reply soon!" });
      setForm(empty);
    } catch (err) {
      setStatus({ type: "err", text: err.response?.data?.error || "Could not send. Try again." });
    } finally {
      setLoading(false);
    }
  };

  const input =
    "w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm text-white placeholder-white/60 outline-none backdrop-blur-sm focus:border-primary focus:bg-white/15 focus:shadow-[0_0_18px_rgb(var(--primary)/0.45)] transition";

  return (
    <section id="contact" className="py-28 px-5">
      <SectionTitle title="This is my Contact" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative max-w-6xl mx-auto rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-8 md:p-14 overflow-hidden"
      >
        {/* glowing orb behind the form */}
        <motion.div
          className="absolute left-[3%] top-[22%] w-80 h-80 rounded-full bg-gradient-to-br from-hot via-secondary to-primary blur-2xl opacity-70 pointer-events-none"
          animate={{ scale: [1, 1.12, 1], x: [0, 24, 0], y: [0, -16, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative grid md:grid-cols-2 gap-12 items-center">
          <form onSubmit={submit} className="space-y-4 max-w-md w-full">
            <h3 className="font-heading text-4xl md:text-5xl mb-6">Hire Me</h3>
            <input className={input} name="name" placeholder="Your Name" value={form.name} onChange={change} required />
            <input className={input} type="email" name="email" placeholder="Email" value={form.email} onChange={change} required />
            <input className={input} name="subject" placeholder="Write subject" value={form.subject} onChange={change} />
            <textarea className={input} rows="5" name="message" placeholder="Write your message" value={form.message} onChange={change} required />

            <button
              disabled={loading}
              className="inline-flex items-center gap-3 px-8 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-hot to-secondary shadow-[0_0_22px_rgb(var(--hot)/0.6)] hover:shadow-[0_0_38px_rgb(var(--hot))] hover:-translate-y-0.5 transition disabled:opacity-50"
            >
              {loading ? "Sending..." : "Submit"} <FiSend />
            </button>

            {status.text && (
              <p className={status.type === "ok" ? "text-accent text-sm" : "text-red-400 text-sm"}>{status.text}</p>
            )}
          </form>

          <div className="flex justify-center">
            <ContactIllustration />
          </div>
        </div>
      </motion.div>
    </section>
  );
}