import { motion } from "framer-motion";
import { MagneticButton } from "../MagneticButton";
import { Linkedin, Instagram, Github, Youtube, Twitter, Mail, Phone } from "lucide-react";

const links = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/bala-kumar-a209501b5/", label: "LinkedIn" },
  { icon: Instagram, href: "https://instagram.com/kutty1572", label: "Instagram" },
  { icon: Github, href: "https://github.com/Mejvakiasan", label: "GitHub" },
  { icon: Youtube, href: "https://www.youtube.com/channel/UCfXRMicFmbeUdykp9IKpX2Q", label: "YouTube" },
  //{ icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Phone, href: "tel:+918870699507", label: "Phone" },
  { icon: Mail, href: "https://mail.google.com/mail/?view=cm&fs=1&to=balakumar0369@gmail.com", label: "Email" },
];

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-32">
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-3xl glass-strong p-12 md:p-20"
        >
          <div className="absolute inset-0 bg-aurora opacity-10" />
          <div className="relative">
            <div className="mb-4 text-xs uppercase tracking-[0.3em] text-neon-cyan">Let's build something</div>
            <h2 className="font-display text-5xl font-bold leading-[1] tracking-tighter md:text-8xl">
              Got a <span className="italic text-gradient-magenta">wild</span> <br />
              <span className="text-gradient">idea?</span>
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-lg text-muted-foreground">
              Whether it’s work or just a conversation — my inbox is open.
            </p>

            <MagneticButton href="https://mail.google.com/mail/?view=cm&fs=1&to=balakumar0369@gmail.com" className="mt-10">
              <span className="inline-flex items-center gap-3 rounded-full bg-foreground px-8 py-4 font-medium text-background transition-all hover:glow-cyan">
                balakumar0369@gmail.com
              </span>
            </MagneticButton>

            <p className="mt-4 text-lg font-medium text-foreground">
              Mobile : 8870699507
            </p>

            <div className="mx-auto mt-14 flex max-w-md flex-wrap justify-center gap-3">
              {links.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={l.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.06 }}
                  whileHover={{ y: -6, scale: 1.1 }}
                  className="group flex h-12 w-12 items-center justify-center rounded-full glass text-foreground/80 transition-colors hover:text-neon-cyan hover:glow-cyan"
                >
                  <l.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <p className="mt-12 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          © 2026 Bala Kumar
        </p>
      </div>
    </section>
  );
}
