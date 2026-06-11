import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";
import portrait from "../../assets/profile/Bala.png";

const stats = [
  {value:"6+", label:"Experience"},
  {value:"10+", label:"Projects"},
];

export function About() {
  return (
    <section id="about" style={{position:"relative",padding:"8rem 1.5rem"}}>
      <div style={{maxWidth:"72rem",margin:"0 auto"}}>
        <SectionHeading eyebrow="About">
          A multidisciplinary <br />
          <span className="text-gradient">storyteller in pixels.</span>
        </SectionHeading>

        <div style={{display:"grid",gap:"4rem",gridTemplateColumns:"repeat(auto-fit, minmax(280px,1fr))",alignItems:"center"}}>
          <motion.div initial={{opacity:0,x:-40}} whileInView={{opacity:1,x:0}} viewport={{once:true,margin:"-100px"}} transition={{duration:0.8}}>
            <div className="glass-strong" style={{position:"relative",aspectRatio:"3/4",overflow:"hidden",borderRadius:"1rem"}}>
              <div className="bg-aurora" style={{position:"absolute",inset:0,opacity:0.2,mixBlendMode:"overlay"}} />
              <img src={portrait} alt="Portrait of Bala Kumar" loading="lazy" style={{width:"100%",height:"100%",objectFit:"cover"}} />
              <div className="glass" style={{position:"absolute",bottom:"1rem",left:"1rem",right:"1rem",display:"flex",alignItems:"center",justifyContent:"space-between",borderRadius:"0.75rem",padding:"0.5rem 1rem",fontSize:"0.75rem"}}>
                <span style={{color:"var(--neon-cyan)"}}>● Bala Kumar · Multimedia Designer</span>
                <span style={{color:"var(--muted-foreground)"}}>2026</span>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{opacity:0,x:40}} whileInView={{opacity:1,x:0}} viewport={{once:true,margin:"-100px"}} transition={{duration:0.8,delay:0.1}}>
            <p style={{fontSize:"clamp(1.1rem,2.5vw,1.4rem)",lineHeight:1.7,color:"oklch(0.98 0.005 270 / 0.9)"}}>
              I blend code, motion, and cinematography to build experiences that feel alive. From{" "}
              <span className="text-gradient">interactive 3D worlds</span> to editorial brand systems — every project is treated like a film: scripted, scored, and rendered with intention.
            </p>
            <p style={{marginTop:"1.5rem",lineHeight:1.7,color:"var(--muted-foreground)"}}>
              Recent collaborators include independent studios, music labels, and emerging fashion houses. Currently exploring real-time graphics and generative type.
            </p>
            <div style={{marginTop:"2.5rem",display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"1rem"}}>
              {stats.map((s,i) => (
                <motion.div key={s.label} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.5,delay:0.3+i*0.1}}
                  className="glass" style={{borderRadius:"0.75rem",padding:"1rem"}}>
                  <div className="font-display text-gradient" style={{fontSize:"clamp(1.75rem,3vw,2.25rem)",fontWeight:800}}>{s.value}</div>
                  <div style={{marginTop:"0.25rem",fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.1em",color:"var(--muted-foreground)"}}>{s.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
