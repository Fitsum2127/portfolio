import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import TiltCard from "./TiltCard";
import { skillIcons } from "../icons";

const plusShape =
  "polygon(30% 0, 70% 0, 70% 30%, 100% 30%, 100% 70%, 70% 70%, 70% 100%, 30% 100%, 30% 70%, 0 70%, 0 30%, 30% 30%)";

export default function Skills({ skills = [] }) {
  return (
    <section id="skills" className="relative overflow-hidden px-5 py-28">
      {/* calm plus shape behind the cards */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div
          className="mt-24 h-[74%] w-[90%] max-w-[1150px]"
          style={{
            clipPath: plusShape,
            background:
              "linear-gradient(135deg, rgba(40,44,140,0.55) 0%, rgba(84,42,150,0.5) 60%, rgba(120,44,120,0.4) 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionTitle
          title="This is my Skills"
          text="I build full web systems, from the database to the user interface. My key skills include:"
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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
                  className="group relative h-full overflow-hidden rounded-3xl bg-gradient-to-br from-[#08083a]/95 to-[#3a1a6e]/90 p-7 shadow-[0_12px_40px_rgb(0_0_0/0.4)]"
                >
                  <div className="spot" />
                  <div className="relative">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-2xl text-white">
                      <Icon />
                    </div>
                    <h3 className="mb-2 mt-5 text-lg font-semibold">{s.name}</h3>
                    <p className="text-sm leading-relaxed text-[#aaa0cd]">{s.description}</p>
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