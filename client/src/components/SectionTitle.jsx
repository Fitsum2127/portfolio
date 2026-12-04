import { motion } from "framer-motion";

export default function SectionTitle({ title, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative z-10 text-center max-w-3xl mx-auto mb-14 px-4"
    >
      <h2 className="font-heading text-4xl md:text-5xl tracking-wide">{title}</h2>
      {text && <p className="mt-4 text-white/70 text-sm md:text-base leading-relaxed">{text}</p>}
    </motion.div>
  );
}