import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import TiltCard from "./TiltCard";
import { skillIcons } from "../icons";

export default function Skills({ skills }) {
  return (
    <section id="skills" className="relative py-28 px-5 overflow-hidden">
      {/* big glowing plus behind the cards */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-[64%] h-[72%] min-w-[260px]">
          <div className="absolute inset-x-0 top-[34%] h-[32%] bg-gradient-to-r from-primary via-secondary to-hot opacity-90 blur-[6px]" />
          <div className="absolute inset-y-0 left-[34%] w-[32%] bg-gradient-to-b from-primary via-secondary to-hot opacity-90 blur-[6px]" />
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        <SectionTitle
          title="This is my Skills"
          text="I build full web systems, from the database to the user interface. My key skills include:"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((s, i) => {
            const Icon = skillIcons[s.icon] || skillIcons.js;
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: (i % 3) * 0.1, duration: 0.6 }}
              >
                <TiltCard
                  max={16}
                  scale={1.05}
                  className="group relative h-full overflow-hidden rounded-2xl border border-white/15 bg-bg/65 backdrop-blur-md p-7 shadow-[0_12px_40px_rgb(0_0_0/0.4)] hover:border-white/40"
                >
                  <div className="spot" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-white/10 text-white flex items-center justify-center text-2xl">
                      <Icon />
                    </div>
                    <h3 className="font-semibold text-lg mt-5 mb-2">{s.name}</h3>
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