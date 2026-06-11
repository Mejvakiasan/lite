import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, ArrowDown } from "lucide-react";
import { MagneticButton } from "../ui/MagneticButton";

export function Hero() {
  const ref = useRef(null);
  const {scrollYProgress} = useScroll({target:ref,offset:["start start","end start"]});
  const y = useTransform(scrollYProgress,[0,1],[0,200]);
  const opacity = useTransform(scrollYProgress,[0,0.8],[1,0]);

  return (
    <section ref={ref} style={{position:"relative",display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",overflow:"hidden",padding:"0 1.5rem"}}>
      <motion.div style={{y,opacity,position:"relative",zIndex:10,maxWidth:"72rem",width:"100%",textAlign:"center"}}>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.8}}
          className="glass" style={{display:"inline-flex",alignItems:"center",gap:"0.5rem",borderRadius:"9999px",padding:"0.5rem 1.25rem",fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.25em",color:"var(--neon-cyan)",marginBottom:"2rem"}}>
          <Sparkles style={{width:"0.875rem",height:"0.875rem"}} />
          Creative Enthusiastic · Available 2026
        </motion.div>

        <h1 className="font-display" style={{fontSize:"clamp(3rem,11vw,9rem)",fontWeight:800,lineHeight:0.9}}>
          {["Designing","the","future."].map((word,i) => (
            <motion.span key={i} initial={{opacity:0,y:80,rotateX:-45}} animate={{opacity:1,y:0,rotateX:0}}
              transition={{duration:0.9,delay:0.1+i*0.12,ease:[0.22,1,0.36,1]}}
              style={{marginRight:"1rem",display:"inline-block",
                ...(i===1?{fontStyle:"italic",background:"linear-gradient(135deg, oklch(0.95 0.05 330), oklch(0.7 0.28 330))",WebkitBackgroundClip:"text",backgroundClip:"text",color:"transparent"}:{}),
                ...(i===2?{background:"var(--gradient-text)",WebkitBackgroundClip:"text",backgroundClip:"text",color:"transparent"}:{})}}>
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.8,delay:0.7}}
          style={{maxWidth:"42rem",margin:"2rem auto 0",fontSize:"1.125rem",lineHeight:1.7,color:"var(--muted-foreground)"}}>
          I'm <span style={{color:"var(--foreground)"}}>Bala Kumar</span> — a developer, designer, and motion artist crafting cinematic interfaces, 3D experiences, and brand-defining digital products.
        </motion.p>

        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.8,delay:0.9}}
          style={{marginTop:"3rem",display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"center",gap:"1rem"}}>
          <MagneticButton href="#projects">
            <span className="bg-aurora glow-cyan" style={{display:"block",borderRadius:"9999px",padding:"1rem 2rem",fontWeight:500,color:"var(--background)"}}>
              View selected work
            </span>
          </MagneticButton>
          <MagneticButton href="#contact">
            <span className="glass" style={{display:"block",borderRadius:"9999px",padding:"1rem 2rem",fontWeight:500,color:"var(--foreground)"}}>
              Get in touch
            </span>
          </MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.4,duration:1}}
        style={{position:"absolute",bottom:"2.5rem",left:"50%",transform:"translateX(-50%)",zIndex:10}}>
        <motion.div animate={{y:[0,10,0]}} transition={{duration:2,repeat:Infinity}}
          style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"0.5rem",fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.3em",color:"var(--muted-foreground)"}}>
          <span>Scroll</span>
          <ArrowDown style={{width:"1rem",height:"1rem"}} />
        </motion.div>
      </motion.div>
    </section>
  );
}
