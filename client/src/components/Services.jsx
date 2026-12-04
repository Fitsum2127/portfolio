import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import TiltCard from "./TiltCard";
import { serviceIcons } from "../icons";

// floating blobs: position (%), rotation and speed of each one
const blobs = [
  { c: "bg-hot",       s: 150, x: [4, 62, 86, 30, 4],  y: [6, 62, 18, 82, 6],   r: [0, 90, 180, 270, 360],  d: 26 },
  { c: "bg-accent",    s: 64,  x: [84, 12, 52, 92, 84], y: [70, 14, 78, 30, 70], r: [0, -120, 60, -200, 0], d: 19 },
  { c: "bg-primary",   s: 110, x: [40, 92, 14, 66, 40], y: [86, 38, 8, 58, 86],  r: [0, 140, -80, 220, 0],  d: 31 },
  { c: "bg-secondary", s: 96,  x: [70, 20, 90, 8, 70],  y: [10, 80, 50, 24, 10], r: [0, -90, 90, -180, 0],  d: 23 },
  { c: "bg-hot",       s: 56,  x: [18, 78, 44, 96, 18], y: [60, 8, 90, 40, 60],  r: [0, 200, 100, 300, 0],  d: 17 },
];

export default function Services({ services }) {
  return (
    <section id="services" className="relative py-28 px-5 overflow-hidden">
      {/* roaming blobs - you see them blurred through the glass cards */}
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute z-0 rounded-[32%] opacity-80 pointer-events-none ${b.c}`}
          style={{ width: b.s, height: b.s }}
          animate={{ left: b.x.map((v) => `${v}%`), top: b.y.map((v) => `${v}%`), rotate: b.r }}
          transition={{ duration: b.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <div className="relative z-10">
        <SectionTitle
          title="Bringing Your Ideas to Life: My Services"
          text="I build intuitive, high-performance applications with modern, user-friendly interfaces."
        />

        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon] || serviceIcons.web;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
              >
                <TiltCard
                  max={7}
                  scale={1.03}
                  className="group relative h-full overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] backdrop-blur-xl p-7 hover:border-white/40"
                >
                  <div className="spot" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-white/10 text-white flex items-center justify-center text-2xl">
                      <Icon />
                    </div>
                    <h3 className="font-semibold text-lg mt-5 mb-2">{s.title}</h3>
                    <p className="text-white/70 text-sm leading-relaxed">{s.description}</p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}