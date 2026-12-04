import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaWhatsapp, FaTelegramPlane, FaPhoneAlt } from "react-icons/fa";
import { imgUrl } from "../api";

const link = (v, base) => (!v ? "" : /^https?:\/\//i.test(v) ? v : base + v.replace(/^@/, "").replace(/[^\w+]/g, ""));

export default function Hero({ settings = {} }) {
  const first = settings.hero_first || "Fitsum";
  const last = settings.hero_last || "Erbaye";
  const intro =
    settings.hero_intro ||
    "Fullstack web developer skilled in React, Node.js, Express, MySQL, Tailwind CSS and more. I build clean, fast and useful web systems.";
  const photo = settings.hero_image ? imgUrl(settings.hero_image) : "";

  const socials = [
    { key: "linkedin", href: /^https?:\/\//i.test(settings.linkedin || "") ? settings.linkedin : "", Icon: FaLinkedin },
    { key: "github", href: /^https?:\/\//i.test(settings.github || "") ? settings.github : "", Icon: FaGithub },
    { key: "whatsapp", href: link(settings.whatsapp, "https://wa.me/"), Icon: FaWhatsapp },
    { key: "telegram", href: link(settings.telegram, "https://t.me/"), Icon: FaTelegramPlane },
    { key: "phone", href: settings.phone ? `tel:${settings.phone}` : "", Icon: FaPhoneAlt },
  ].filter((s) => s.href);

  const letters = (text, offset = 0) =>
    text.split("").map((ch, i) => (
      <span key={i} className="name-cycle" style={{ animationDelay: `${(i + offset) * 0.12}s` }}>
        {ch}
      </span>
    ));

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-28 pb-16">
      <div className="mx-auto grid max-w-[88rem] items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
        {/* TEXT */}
        <motion.div
          className="order-2 lg:order-1"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-secondary/25 px-5 py-3 text-xl text-white md:text-2xl">
            Hey there!
            <motion.span
              className="inline-block origin-bottom-right"
              animate={{ rotate: [0, 20, -10, 20, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1 }}
            >
              👋
            </motion.span>
            I'm
          </div>

          <h1 className="mt-5 whitespace-nowrap font-heading text-[2.3rem] font-black leading-tight sm:text-6xl md:text-7xl">
            {letters(first)}
            <span> </span>
            {letters(last, first.length)}
          </h1>

          <p className="mt-7 max-w-xl border-l-4 border-secondary pl-5 text-base leading-relaxed text-white/75 md:text-lg">
            {intro}
          </p>

          {socials.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-4">
              {socials.map(({ key, href, Icon }) => (
                <motion.a
                  key={key}
                  href={href}
                  target={key === "phone" ? undefined : "_blank"}
                  rel="noreferrer"
                  aria-label={key}
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-xl text-white transition hover:bg-primary hover:text-bg"
                >
                  <Icon />
                </motion.a>
              ))}
            </div>
          )}

          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="btn-neon mt-9"
          >
            Hire Me
          </button>
        </motion.div>

        {/* PHOTO */}
        <motion.div
          className="order-1 flex justify-center lg:order-2 lg:justify-end"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative flex h-72 w-72 items-center justify-center overflow-hidden rounded-full border-4 border-white/20 bg-gradient-to-br from-primary/30 to-secondary/30 shadow-[0_0_60px_rgba(124,92,255,0.45)] md:h-[26rem] md:w-[26rem]">
            <span className="font-display text-7xl text-white/30">FE</span>
            {photo && (
              <img
                key={photo}
                src={photo}
                alt="profile"
                className="absolute inset-0 h-full w-full object-cover"
                onError={(e) => (e.currentTarget.style.display = "none")}
                onLoad={(e) => (e.currentTarget.style.display = "block")}
              />
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}