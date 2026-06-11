import { motion } from "framer-motion";
import { SectionHeading } from "../SectionHeading";
import { MagneticButton } from "../MagneticButton";
import { Download } from "lucide-react";

const timeline = [
  { year: "2024 — Present", title: "Independent Studio", place: "Chennai", desc: "Freelancer as developer and Designer." },
  { year: "2022 — 2024", title: "System Engineer", place: "Infosys Ltd", desc: "Java Developer." },
  { year: "2025", title: "Architectural Layout", place: "Chennai", desc: "Designing architectural layouts for commercial projects." },
  { year: "2020 — 2022", title: "Step into 3D Design", place: "", desc: "Exploring 3D modeling and animation techniques." },
  { year: "2019", title: "College Team", place: "Inter college work", desc: "College team t-shirt design." },
  { year: "2018", title: "Wolf Indiana", place: "Freelance", desc: "Designing a Logo for startup company." },
];

export function Resume() {
  return (
    <section id="resume" className="relative px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Resume">
          Career, <br />
          <span className="text-gradient-magenta italic">cut to length.</span>
        </SectionHeading>

        <div className="relative">
          <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-neon-cyan via-neon-magenta to-transparent md:left-1/2" />
          {timeline.map((item, i) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative mb-10 grid gap-4 pl-12 md:grid-cols-2 md:gap-12 md:pl-0 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}
            >
              <div className="absolute left-0 top-3 h-6 w-6 -translate-x-1/2 rounded-full bg-aurora glow-cyan md:left-1/2" />
              <div className={i % 2 ? "md:text-left md:pl-12" : "md:text-right md:pr-12"}>
                <div className="text-xs uppercase tracking-[0.25em] text-neon-cyan">{item.year}</div>
                <h3 className="mt-2 font-display text-2xl font-bold">{item.title}</h3>
                <div className="text-sm text-muted-foreground">{item.place}</div>
              </div>
              <div className={i % 2 ? "md:pr-12 md:text-right" : "md:pl-12"}>
                <p className="rounded-xl glass p-5 text-sm leading-relaxed text-foreground/80">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex justify-center"
        >
          <MagneticButton href="/BalaKumar.pdf" download className="group">
            <span className="group inline-flex items-center gap-3 rounded-full bg-aurora px-8 py-4 font-medium text-background glow-magenta">
              <Download className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
              Download full CV (PDF)
            </span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
