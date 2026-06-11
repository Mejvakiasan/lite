import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { MagneticButton } from "../ui/MagneticButton";

const timeline = [
  { year:"2024 — Present", title:"Independent Studio",    place:"Chennai",           desc:"Freelancing as a Developer and Designer — building websites, brand identities, and motion work for independent clients." },
  { year:"2022 — 2024",   title:"System Engineer",       place:"Infosys Ltd",       desc:"Worked as a Java Developer on enterprise-grade backend systems and internal tooling." },
  { year:"2025",          title:"Architectural Layout",  place:"Chennai",           desc:"Designing architectural layouts for commercial real-estate projects." },
  { year:"2020 — 2022",   title:"Step into 3D Design",   place:"Self-directed",     desc:"Deep dive into 3D modeling and animation — Blender, product renders, motion graphics." },
  { year:"2019",          title:"College Team",          place:"Inter-college work", desc:"Designed the inter-college team t-shirt — first official design commission." },
  { year:"2018",          title:"Wolf Indiana",          place:"Freelance",         desc:"Logo design for a startup company — earliest freelance project." },
];

export function Resume() {
  return (
    <section id="resume" style={{position:"relative",padding:"8rem 1.5rem"}}>
      <div style={{maxWidth:"56rem",margin:"0 auto"}}>
        <SectionHeading eyebrow="Resume">
          Career, <br />
          <span className="text-gradient-magenta" style={{fontStyle:"italic"}}>cut to length.</span>
        </SectionHeading>

        {/* Timeline */}
        <div style={{position:"relative"}}>
          <div style={{position:"absolute",left:"0.75rem",top:"0.5rem",bottom:"0.5rem",width:"1px",background:"linear-gradient(to bottom, var(--neon-cyan), var(--neon-magenta), transparent)"}} />

          {timeline.map((item,i) => (
            <motion.div key={item.year}
              initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}}
              viewport={{once:true,margin:"-80px"}} transition={{duration:0.6,delay:i*0.1}}
              style={{position:"relative",marginBottom:"2.5rem",paddingLeft:"3rem"}}>
              {/* dot */}
              <div className="bg-aurora glow-cyan"
                style={{position:"absolute",left:0,top:"0.75rem",width:"1.5rem",height:"1.5rem",borderRadius:"50%",transform:"translateX(-50%)"}} />

              <div style={{fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.25em",color:"var(--neon-cyan)"}}>{item.year}</div>
              <h3 className="font-display" style={{marginTop:"0.5rem",fontSize:"1.5rem",fontWeight:800}}>{item.title}</h3>
              {item.place && <div style={{fontSize:"0.875rem",color:"var(--muted-foreground)"}}>{item.place}</div>}
              <p className="glass"
                style={{marginTop:"0.75rem",borderRadius:"0.75rem",padding:"1.25rem",fontSize:"0.875rem",lineHeight:1.7,color:"oklch(0.98 0.005 270 / 0.8)"}}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Download CV */}
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.6}}
          style={{marginTop:"4rem",display:"flex",justifyContent:"center"}}>
          <MagneticButton href="/BalaKumar.pdf" download>
            <span className="bg-aurora glow-magenta"
              style={{display:"inline-flex",alignItems:"center",gap:"0.75rem",borderRadius:"9999px",padding:"1rem 2rem",fontWeight:500,color:"var(--background)"}}>
              <Download style={{width:"1rem",height:"1rem"}} />
              Download full CV (PDF)
            </span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
