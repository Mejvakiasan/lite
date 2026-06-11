import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <div className="mb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-4 flex items-center gap-3"
      >
        <span className="h-px w-12 bg-gradient-to-r from-transparent via-neon-cyan to-transparent" />
        <span className="text-xs uppercase tracking-[0.3em] text-neon-cyan">{eyebrow}</span>
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl"
      >
        {children}
      </motion.h2>
    </div>
  );
}
