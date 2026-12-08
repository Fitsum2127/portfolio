import { useState } from "react";
import { motion } from "framer-motion";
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
    "w-full rounded-xl border border-white/10 bg-white/10 px-5 py-4 text-white placeholder-white/60 outline-none backdrop-blur-sm transition focus:border-white/40 focus:bg-white/15";

  const label = status === "sending" ? "Sending" : "Submit";

  return (
    <section id="contact" className="contact-bg relative overflow-hidden px-5 py-24 md:px-8">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 rounded-[2rem] border border-white/10 bg-white/[0.03] p-4 md:p-8 lg:grid-cols-2">
        {/* FORM PANEL */}
        <motion.form
          onSubmit={submit}
          className="relative order-2 overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a2c]/85 p-6 md:p-10 lg:order-1"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* bright moving glow behind the fields */}
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-[18%] top-[22%] h-72 w-72 rounded-full bg-gradient-to-br from-[#ff2d87] via-[#a21cf0] to-[#2f3cff] opacity-90 blur-2xl md:h-[26rem] md:w-[26rem]"
            animate={{ x: [0, 50, -10, 0], y: [0, 30, 70, 0], scale: [1, 1.12, 0.95, 1], rotate: [0, 25, -10, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />

          <h2 className="relative z-10 mb-8 font-heading text-5xl font-black text-white md:text-6xl">Hire Me</h2>

          <div className="relative z-10 space-y-4">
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

            {/* same style as the Visit button, small size */}
            <div className="flex justify-center pb-8 pt-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="visit-btn visit-btn-sm visit-btn-lite disabled:opacity-60"
              >
                {label.split("").map((c, i) => (
                  <span key={i} className="vl" style={{ "--i": i }}>
                    {c}
                  </span>
                ))}
              </button>
            </div>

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