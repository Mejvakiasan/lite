import { motion } from "framer-motion";

export function SectionHeading({eyebrow, children}) {
  return (
    <div style={{marginBottom:"4rem"}}>
      <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-100px"}} transition={{duration:0.6}}
        style={{display:"flex",alignItems:"center",gap:"0.75rem",marginBottom:"1rem"}}>
        <span style={{height:"1px",width:"3rem",background:"linear-gradient(to right, transparent, var(--neon-cyan), transparent)"}} />
        <span style={{fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.3em",color:"var(--neon-cyan)"}}>{eyebrow}</span>
      </motion.div>
      <motion.h2 initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-100px"}} transition={{duration:0.7,delay:0.1}}
        className="font-display" style={{fontSize:"clamp(2.5rem,6vw,4.5rem)",fontWeight:800,lineHeight:1.05}}>
        {children}
      </motion.h2>
    </div>
  );
}
