import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function TouchTilt({ children }) {
  const ref = useRef(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rz = useMotionValue(0);
  const sc = useMotionValue(1);
  const spring = { stiffness: 140, damping: 14 };
  const srx = useSpring(rx, spring);
  const sry = useSpring(ry, spring);
  const srz = useSpring(rz, spring);
  const ssc = useSpring(sc, spring);

  const move = (e) => {
    const t = e.touches[0];
    const r = ref.current.getBoundingClientRect();
    const x = (t.clientX - r.left) / r.width - 0.5;
    const y = (t.clientY - r.top) / r.height - 0.5;
    ry.set(x * 30);
    rx.set(-y * 24);
    rz.set(x * -5);
    sc.set(1.04);
  };
  const end = () => {
    rx.set(0); ry.set(0); rz.set(0); sc.set(1);
  };

  return (
    <div style={{ perspective: 900 }}>
      <motion.div
        ref={ref}
        onTouchStart={move}
        onTouchMove={move}
        onTouchEnd={end}
        onTouchCancel={end}
        style={{ rotateX: srx, rotateY: sry, rotateZ: srz, scale: ssc, touchAction: "pan-y" }}
      >
        {children}
      </motion.div>
    </div>
  );
}