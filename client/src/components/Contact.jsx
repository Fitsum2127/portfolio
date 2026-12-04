import { useState } from "react";
import { motion } from "framer-motion";
import { FaPaperPlane } from "react-icons/fa";
import api from "../api";
import ContactIllustration from "./ContactIllustration";

const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState(""); // "", "sending", "ok", "error"

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await api.post("/api/contact", form);
      setForm(empty);
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  };

  const field =
  "w-full rounded-xl border border-white/10 bg-[#7c4dff]/25 px-5 py-4 text-white placeholder-white/60 outline-none transition focus:border-primary focus:bg-[#7c4dff]/35";

  return (
     <section id="contact" className="contact-bg relative overflow-hidden px-5 py-24 md:px-8">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#4b1d8f]/50 to-[#101050]/70 p-6 md:p-12 lg:grid-cols-2">
        {/* FORM */}
        <motion.form
          onSubmit={submit}
          className="relative order-2 lg:order-1"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-10 top-16 h-64 w-64 rounded-full bg-gradient-to-br from-hot/70 via-secondary/60 to-primary/40 blur-3xl"
            animate={{ x: [0, 40, -10, 0], y: [0, 30, 60, 0], scale: [1, 1.15, 0.95, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />

          <h2 className="relative mb-8 font-heading text-5xl font-black text-white md:text-6xl">Hire Me</h2>

          <div className="relative space-y-4">
            <input className={field} name="name" value={form.name} onChange={change} placeholder="Your Name" required />
            <input className={field} type="email" name="email" value={form.email} onChange={change} placeholder="Email" required />
            <input className={field} name="subject" value={form.subject} onChange={change} placeholder="Write subject" />
            <textarea
              className={`${field} h-40 resize-none`}
              name="message"
              value={form.message}
              onChange={change}
              placeholder="Write your message"
              required
            />

            <button type="submit" disabled={status === "sending"} className="btn-neon inline-flex items-center gap-3 disabled:opacity-60">
              {status === "sending" ? "Sending..." : "Submit"} <FaPaperPlane />
            </button>

            {status === "ok" && <p className="text-accent">Thank you! Your message was sent.</p>}
            {status === "error" && <p className="text-hot">Could not send. Please try again.</p>}
          </div>
        </motion.form>

        {/* ILLUSTRATION */}
        <motion.div
          className="order-1 flex justify-center lg:order-2"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <ContactIllustration />
        </motion.div>
      </div>
    </section>
  );
}