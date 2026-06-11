import { motion } from "framer-motion";
import { SectionHeading } from "../SectionHeading";
import { Film, Image as ImgIcon, Box, PenTool, AudioWaveform } from "lucide-react";

const tools = [
  { name: "Premiere Pro", icon: Film, color: "oklch(0.7 0.28 330)" },
  { name: "Photoshop", icon: ImgIcon, color: "oklch(0.78 0.18 195)" },
  { name: "Illustrator", icon: PenTool, color: "oklch(0.75 0.22 30)" },
  { name: "Audition", icon: AudioWaveform, color: "oklch(0.78 0.2 160)" },
  { name: "Blender", icon: Box, color: "oklch(0.78 0.2 50)" },
];

export function Tools() {
  return (
    <section id="tools" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Toolkit">
          The instruments <br />
          <span className="text-gradient">behind the craft.</span>
        </SectionHeading>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8, scale: 1.04 }}
              className="group relative flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl glass p-6 transition-shadow"
              style={{ ["--c" as string]: tool.color }}
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ boxShadow: `0 0 40px ${tool.color}, inset 0 0 30px ${tool.color}33` }}
              />
              <tool.icon
                className="h-10 w-10 transition-transform duration-500 group-hover:scale-110"
                style={{ color: tool.color, filter: `drop-shadow(0 0 12px ${tool.color})` }}
              />
              <span className="relative text-sm font-medium tracking-wide">{tool.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
