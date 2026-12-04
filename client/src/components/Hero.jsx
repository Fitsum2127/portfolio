import { motion } from "framer-motion";
import { profile } from "../data";
import { socialDefs } from "../icons";
import { imgUrl } from "../api";

export default function Hero({ settings = {} }) {
  const first = settings.hero_first || profile.firstName;
  const last = settings.hero_last || profile.lastName;
  const intro = settings.hero_intro || profile.intro;
  const photo = imgUrl(settings.hero_image || profile.photo);
  const socials = socialDefs.filter((s) => settings[s.key]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 px-5 overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/25 rounded-full blur-[120px] animate-glow" />
      <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-secondary/30 rounded-full blur-[140px] animate-glow" />

      <div className="relative max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
          <span className="inline-block px-5 py-2 rounded-xl bg-white/10 border border-white/20 text-lg">
            Hi there! <span className="inline-block animate-float">👋</span> I'm
          </span>

          <h1
            aria-label={`${first} ${last}`}
            className="font-display font-extrabold text-[clamp(2rem,5.2vw,5rem)] leading-[1.1] mt-5 whitespace-nowrap"
          >
            {`${first} ${last}`.split("").map((ch, i) => (
              <span
                key={i}
                aria-hidden="true"
                className="name-cycle inline-block"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {ch === " " ? "\u00A0" : ch}
              </span>
            ))}
          </h1>

          <div className="flex gap-4 mt-7">
            <div className="w-1 bg-gradient-to-b from-primary to-secondary rounded" />
            <p className="text-white/80 max-w-md text-sm md:text-base leading-relaxed">{intro}</p>
          </div>

          <div className="flex gap-5 mt-8 text-3xl text-white/70">
            {socials.map(({ key, Icon, label }) => (
              <a
                key={key}
                href={settings[key]}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="hover:text-primary hover:-translate-y-1 transition"
              >
                <Icon />
              </a>
            ))}
          </div>

          <a href="#contact" className="btn-neon inline-block mt-10 text-xs">Hire me</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto animate-float"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-secondary to-hot blur-2xl opacity-50" />
          <div className="relative w-72 h-72 md:w-[26rem] md:h-[26rem] rounded-full overflow-hidden border-4 border-white/20 bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
            <span className="font-display text-7xl text-white/30">FE</span>
            <img
              key={photo}
              src={photo}
              alt="profile"
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => (e.currentTarget.style.display = "none")}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}