import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";

const education = [
  {
    title: "B.Tech in NanoScience and Technology",
    place: "K.S.Rangasamy College of Technology",
    year:  "2017 – 2021",
  },
  {
    title: "HSC",
    place: "Infant Jesus Matric Hr. Sec. School",
    year:  "2016 – 2017",
  },
];

export function Education() {
  return (
    <section id="education" style={{position:"relative",padding:"8rem 1.5rem"}}>
      <div style={{maxWidth:"72rem",margin:"0 auto"}}>
        <SectionHeading eyebrow="Background">Education</SectionHeading>

        <div style={{display:"grid",gap:"1.5rem",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))"}}>
          {education.map((e,i) => (
            <motion.div key={i}
              initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
              viewport={{once:true}} transition={{delay:i*0.1}}
              className="glass-strong"
              style={{borderRadius:"1rem",padding:"2rem"}}>
              <div style={{fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.2em",color:"var(--neon-cyan)",marginBottom:"0.75rem"}}>{e.year}</div>
              <h4 className="font-display" style={{fontSize:"1.25rem",fontWeight:800,lineHeight:1.3}}>{e.title}</h4>
              <p style={{marginTop:"0.5rem",fontSize:"0.875rem",color:"var(--muted-foreground)"}}>{e.place}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
