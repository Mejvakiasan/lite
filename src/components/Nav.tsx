import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const items = [
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Tools", href: "#tools" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const width = useTransform(scrollY, [0, 200], ["100%", "92%"]);

  useEffect(() => {
    return scrollY.on("change", (v) => setScrolled(v > 40));
  }, [scrollY]);

  return (
    <motion.header
      style={{ width }}
      className="fixed left-1/2 top-4 z-50 -translate-x-1/2 px-4"
    >
      <motion.div
        animate={{ backgroundColor: scrolled ? "oklch(0.1 0.03 280 / 0.7)" : "oklch(0.1 0.03 280 / 0)" }}
        className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 px-6 py-3 backdrop-blur-xl"
      >
        <a href="#" className="font-display text-lg font-bold tracking-tight">
          Bala Kumar<span className="text-neon-cyan">.</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {items.map((i) => (
            <a key={i.href} href={i.href} className="group relative text-sm text-foreground/70 transition-colors hover:text-foreground">
              {i.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-neon-cyan transition-all group-hover:w-full" />
            </a>
          ))}
        </nav>
        <a href="#contact" className="rounded-full bg-foreground px-4 py-1.5 text-xs font-medium text-background transition-all hover:bg-neon-cyan">
          Hire me
        </a>
      </motion.div>
    </motion.header>
  );
}
