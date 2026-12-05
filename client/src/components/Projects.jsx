import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import SectionTitle from "./SectionTitle";
import { imgUrl } from "../api";
import VisitButton from "./VisitButton";

function useIsDesktop() {
  const [desktop, setDesktop] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches
  );
  useEffect(() => {
    const m = window.matchMedia("(min-width: 768px)");
    const h = () => setDesktop(m.matches);
    m.addEventListener("change", h);
    return () => m.removeEventListener("change", h);
  }, []);
  return desktop;
}

function Shot({ project, flip }) {
  const desktop = useIsDesktop();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const scale = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.85, 1, 1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.15, 1, 1, 0.15]);
  const lift = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const scrollTilt = useTransform(scrollYProgress, [0, 0.5, 1], [18, 8, -4]);

  // hv: 0 = diagonal, 1 = normal (hover / tap)
  const hv = useSpring(0, { stiffness: 110, damping: 20 });

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 140, damping: 18 };
  const mouseY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), spring);
  const mouseX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), spring);

  // diagonal by default: strong on phone, medium on desktop
  const base = desktop ? (flip ? -18 : 18) : flip ? -32 : 32;
  const zoom = useTransform(hv, [0, 1], desktop ? [1, 1.2] : [0.88, 1]);
  const flatten = desktop ? 0.85 : 1;
  const rotateY = useTransform([hv, mouseY], ([h, m]) => base * (1 - flatten * h) + m);
  const rotateX = useTransform(
    [scrollTilt, hv, mouseX],
    ([s, h, m]) => (desktop ? s : s * 0.9 + 6) * (1 - flatten * h) + m
  );
  const rotateZ = useTransform(
    hv,
    [0, 1],
    desktop ? [flip ? 2.5 : -2.5, 0] : [flip ? 5 : -5, 0]
  );

  // mouse hover (works on desktop and on a narrow browser window)
  const onEnter = () => hv.set(1);
  const onMove = (e) => {
    if (!desktop) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    hv.set(0);
    mx.set(0);
    my.set(0);
    flat.current = false;
  };

  // touch phone: tap = normal, tap again (or wait 4s) = diagonal again
  const timer = useRef(null);
  const flat = useRef(false);
  const onTap = () => {
    if (!window.matchMedia("(hover: none)").matches) return; // mouse uses hover
    clearTimeout(timer.current);
    flat.current = !flat.current;
    hv.set(flat.current ? 1 : 0);
    if (flat.current) {
      timer.current = setTimeout(() => {
        flat.current = false;
        hv.set(0);
      }, 4000);
    }
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <motion.div ref={ref} style={{ scale, opacity, y: lift }} className="relative z-10 hover:z-30">
      <motion.div
        onMouseEnter={onEnter}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onTap}
        style={{
          rotateX,
          rotateY,
          rotateZ,
          scale: zoom,
          transformPerspective: desktop ? 2400 : 1400,
          transformOrigin: desktop ? (flip ? "70% 50%" : "30% 50%") : "50% 50%",
        }}
        className={`group relative cursor-pointer rounded-xl overflow-hidden bg-gradient-to-br from-primary/30 via-bg to-secondary/30 border border-white/20 shadow-[0_30px_70px_rgb(0_0_0/0.55)] md:hover:shadow-[0_40px_110px_rgb(var(--secondary)/0.5)] transition-shadow duration-500 ${
          project.image ? "" : "min-h-[14rem]"
        }`}
      >
        {/* title shows only while there is no image */}
        {!project.image && (
          <div className="absolute inset-0 flex items-center justify-center font-heading text-2xl text-white/30 p-6 text-center">
            {project.title}
          </div>
        )}

        {project.image && (
          <img
            key={project.image}
            src={imgUrl(project.image)}
            alt={project.title}
            className="relative z-10 block w-full h-auto transition duration-500 md:group-hover:brightness-[.85]"
            onLoad={(e) => (e.currentTarget.style.display = "block")}
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        )}
      </motion.div>
    </motion.div>
  );
}

export default function Projects({ projects = [] }) {
  return (
    <section id="portfolio" className="py-28 px-5 md:px-12 overflow-hidden">
      <SectionTitle title="My Portfolio" text="Some systems I built recently." />

      <div className="max-w-[88rem] mx-auto space-y-40">
        {projects.map((p, i) => {
          const flip = i % 2 === 1;
          return (
            <div
              key={p.id}
              className={`grid gap-10 md:gap-16 items-center ${
                flip ? "md:grid-cols-[1fr_1.4fr]" : "md:grid-cols-[1.4fr_1fr]"
              }`}
            >
              <div className={flip ? "md:order-2" : ""}>
                <Shot project={p} flip={flip} />
              </div>

              <motion.div
                initial={{ opacity: 0, x: flip ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8 }}
                className="relative z-0 text-center"
              >
                <h3 className="inline-block font-heading uppercase tracking-wide text-xl md:text-2xl text-primary border-2 border-primary px-6 py-4 bg-bg/60 shadow-[8px_8px_0_rgb(var(--secondary))]">
                  {p.title}
                </h3>
                <p className="text-white/70 mt-8 max-w-sm mx-auto text-sm leading-relaxed">{p.description}</p>

                <div className="mt-10 pb-10">
                  <VisitButton href={p.link || "#"} />
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}