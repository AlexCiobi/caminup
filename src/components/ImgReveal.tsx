"use client";
/* Poza din antetul subpaginii se deschide de jos în sus, cu un zoom fin. */
import { motion } from "motion/react";

export default function ImgReveal({ src }: { src: string }) {
  return (
    <motion.div className="relative rounded-[1.5rem] overflow-hidden border border-[var(--line)] aspect-[16/10] lg:aspect-[4/3]"
      initial={{ clipPath: "inset(100% 0% 0% 0% round 24px)" }} animate={{ clipPath: "inset(0% 0% 0% 0% round 24px)" }}
      transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1], delay: 0.08 }}>
      <motion.img src={src} alt="" className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.08 }} />
    </motion.div>
  );
}
