import { motion } from "framer-motion";
import { SectionHeading } from "../SectionHeading";
import portrait from "@/assets/profile/Bala.png";

const stats = [
  { value: "6+", label: "Experience" },
  { value: "10+", label: "projects" },
  // { value: "14", label: "Awards & features" },
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About">
          A multidisciplinary <br />
          <span className="text-gradient">storyteller in pixels.</span>
        </SectionHeading>

        <div className="grid items-center gap-16 md:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="md:col-span-2"
          >
            <div className="group relative aspect-[3/4] overflow-hidden rounded-2xl glass-strong">
              <div className="absolute inset-0 bg-aurora opacity-20 mix-blend-overlay transition-opacity group-hover:opacity-40" />
              <img
                src={portrait}
                alt="Portrait of Bala Kumar"
                loading="lazy"
                width={896}
                height={1152}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl glass px-4 py-2 text-xs">
                <span className="text-neon-cyan">● Bala Kumar · Multimedia Designer</span>
                <span className="text-muted-foreground">2026</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="md:col-span-3"
          >
            <p className="text-xl leading-relaxed text-foreground/90 md:text-2xl">
              I blend code, motion, and cinematography to build experiences that feel alive. From <span className="text-gradient">interactive 3D worlds</span> to editorial brand systems — every project is treated like a film: scripted, scored, and rendered with intention.
            </p>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Recent collaborators include independent studios, music labels, and emerging fashion houses. Currently exploring real-time graphics and generative type.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="rounded-xl glass p-4"
                >
                  <div className="font-display text-3xl font-bold text-gradient md:text-4xl">{s.value}</div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
