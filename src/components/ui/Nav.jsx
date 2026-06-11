import { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";

const navItems = [
  {label:"Work",href:"#projects"},
  {label:"About",href:"#about"},
  {label:"Tools",href:"#tools"},
  {label:"Resume",href:"#resume"},
  {label:"Contact",href:"#contact"},
];

export function Nav() {
  const {scrollY} = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => scrollY.on("change", v => setScrolled(v > 40)), [scrollY]);
  return (
    <div style={{position:"fixed",top:"1rem",left:"50%",transform:"translateX(-50%)",zIndex:50,width:"92%",maxWidth:"72rem"}}>
      <motion.div animate={{backgroundColor: scrolled ? "oklch(0.1 0.03 280 / 0.7)" : "oklch(0.1 0.03 280 / 0)"}}
        style={{display:"flex",alignItems:"center",justifyContent:"space-between",borderRadius:"9999px",border:"1px solid oklch(1 0 0 / 0.1)",padding:"0.75rem 1.5rem",backdropFilter:"blur(24px)"}}>
        <a href="#" className="font-display" style={{fontSize:"1.125rem",fontWeight:700,color:"var(--foreground)"}}>
          Bala Kumar<span style={{color:"var(--neon-cyan)"}}>.</span>
        </a>
        <nav style={{display:"flex",alignItems:"center",gap:"2rem"}}>
          {navItems.map(i => (
            <a key={i.href} href={i.href} style={{fontSize:"0.875rem",color:"oklch(0.98 0.005 270 / 0.7)",transition:"color 0.2s"}}
              onMouseEnter={e=>e.target.style.color="var(--foreground)"}
              onMouseLeave={e=>e.target.style.color="oklch(0.98 0.005 270 / 0.7)"}>
              {i.label}
            </a>
          ))}
        </nav>
        <a href="#contact" style={{borderRadius:"9999px",background:"var(--foreground)",padding:"0.375rem 1rem",fontSize:"0.75rem",fontWeight:500,color:"var(--background)",transition:"background 0.2s"}}
          onMouseEnter={e=>e.target.style.background="var(--neon-cyan)"}
          onMouseLeave={e=>e.target.style.background="var(--foreground)"}>
          Hire me
        </a>
      </motion.div>
    </div>
  );
}
