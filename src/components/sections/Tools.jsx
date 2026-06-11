import { motion } from "framer-motion";
import { SectionHeading } from "../ui/SectionHeading";

// SVG brand icons as inline components — 100% reliable, no icon-pack dependency
function PrIcon() {
  return (
    <svg viewBox="0 0 36 36" width="40" height="40" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" rx="7" fill="#00005B"/>
      <path d="M8 26V10h6.3c1.4 0 2.5.3 3.3.8.8.5 1.4 1.2 1.7 2 .3.8.5 1.6.5 2.4 0 1-.2 1.9-.6 2.7-.4.8-1 1.5-1.9 1.9-.9.5-2 .7-3.3.7H11v5.5H8zm3-8.2h3.1c.8 0 1.4-.2 1.8-.7.4-.5.6-1.1.6-1.9 0-.8-.2-1.5-.6-2-.4-.5-1-.7-1.8-.7H11v5.3zM21.5 26V14h2.7l.3 2.1c.3-.7.8-1.3 1.4-1.7.6-.4 1.3-.7 2.1-.7.3 0 .5 0 .7.1l-.1 2.8c-.2 0-.5-.1-.8-.1-.9 0-1.6.3-2.1.8-.5.5-.8 1.2-.8 2.2V26h-3.4z" fill="#9999FF"/>
    </svg>
  );
}
function PsIcon() {
  return (
    <svg viewBox="0 0 36 36" width="40" height="40" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" rx="7" fill="#001D34"/>
      <path d="M8 26V10h6.4c1.4 0 2.5.3 3.3.9.8.6 1.3 1.3 1.6 2.1.3.8.4 1.6.4 2.4 0 1.4-.4 2.6-1.1 3.5-.7.9-1.9 1.4-3.5 1.4H11V26H8zm3-8.3h3.2c.7 0 1.3-.2 1.7-.7.4-.4.6-1.1.6-1.9 0-.8-.2-1.5-.6-1.9-.4-.5-1-.7-1.7-.7H11v5.2zM26.5 18.6c-.5-.2-1-.3-1.5-.3-.4 0-.7.1-.9.3-.2.2-.3.4-.3.7 0 .3.1.5.3.7.2.2.6.4 1.2.7.9.3 1.6.8 2 1.3.4.5.7 1.2.7 2 0 1-.3 1.8-1 2.4-.7.6-1.6.9-2.8.9-.6 0-1.2-.1-1.8-.2-.6-.1-1.1-.3-1.5-.6l.5-2.3c.4.2.9.4 1.4.5.5.1 1 .2 1.5.2.4 0 .8-.1 1-.3.2-.2.3-.4.3-.7 0-.3-.1-.6-.3-.8-.2-.2-.6-.4-1.2-.6-.9-.3-1.5-.7-2-1.3-.4-.5-.7-1.2-.7-2 0-.9.3-1.7 1-2.3.6-.6 1.5-.9 2.6-.9.5 0 1 .1 1.5.2.5.1.9.3 1.2.5l-.5 2.3z" fill="#31A8FF"/>
    </svg>
  );
}
function AiIcon() {
  return (
    <svg viewBox="0 0 36 36" width="40" height="40" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" rx="7" fill="#310000"/>
      <path d="M16.2 21.4h-5.6L9.4 26H6l5.8-16h4.2l5.8 16h-3.6l-2-4.6zm-4.7-2.6h3.8l-1.9-5.5-1.9 5.5zM24 10h3.4v16H24V10z" fill="#FF9A00"/>
    </svg>
  );
}
function AuIcon() {
  return (
    <svg viewBox="0 0 36 36" width="40" height="40" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" rx="7" fill="#00001E"/>
      <path d="M16.2 21.4h-5.6L9.4 26H6l5.8-16h4.2l5.8 16h-3.6l-2-4.6zm-4.7-2.6h3.8l-1.9-5.5-1.9 5.5zM21.4 26V14h3.3v12h-3.3zm1.7-13.8c-.5 0-.9-.2-1.3-.5-.3-.3-.5-.8-.5-1.3s.2-1 .5-1.3c.4-.3.8-.5 1.3-.5s.9.2 1.3.5c.3.3.5.8.5 1.3s-.2 1-.5 1.3c-.4.3-.8.5-1.3.5z" fill="#00E4BB"/>
    </svg>
  );
}
function BlenderIcon() {
  return (
    <svg viewBox="0 0 36 36" width="40" height="40" xmlns="http://www.w3.org/2000/svg">
      <rect width="36" height="36" rx="7" fill="#1A1A1A"/>
      <path d="M18 8c-.6 0-1 .3-1.3.6L7.4 19.3c-.3.4-.4.9-.2 1.4.2.5.7.8 1.2.8h4.2c-.1.4-.2.9-.2 1.4 0 3.4 2.5 6.1 5.6 6.1s5.6-2.7 5.6-6.1c0-.5-.1-1-.2-1.4H28c.5 0 1-.3 1.2-.8.2-.5.1-1-.2-1.4L19.3 8.6C19 8.3 18.6 8 18 8zm0 10.3c1.7 0 3.1 1.5 3.1 3.4s-1.4 3.4-3.1 3.4-3.1-1.5-3.1-3.4 1.4-3.4 3.1-3.4z" fill="#E87D0D"/>
    </svg>
  );
}

const tools = [
  { name:"Premiere Pro",  Icon:PrIcon,     glow:"#9999FF" },
  { name:"Photoshop",     Icon:PsIcon,     glow:"#31A8FF" },
  { name:"Illustrator",   Icon:AiIcon,     glow:"#FF9A00" },
  { name:"Audition",      Icon:AuIcon,     glow:"#00E4BB" },
  { name:"Blender",       Icon:BlenderIcon,glow:"#E87D0D" },
];

export function Tools() {
  return (
    <section id="tools" style={{position:"relative",padding:"8rem 1.5rem"}}>
      <div style={{maxWidth:"72rem",margin:"0 auto"}}>
        <SectionHeading eyebrow="Toolkit">
          The instruments <br />
          <span className="text-gradient">behind the craft.</span>
        </SectionHeading>

        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:"1rem"}}>
          {tools.map((tool,i) => (
            <motion.div key={tool.name}
              initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
              transition={{duration:0.5,delay:i*0.08}} whileHover={{y:-8,scale:1.04}}
              className="glass"
              style={{position:"relative",aspectRatio:"1",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"0.75rem",borderRadius:"1rem",padding:"1.5rem",cursor:"default"}}>
              <div style={{filter:`drop-shadow(0 0 14px ${tool.glow}88)`}}>
                <tool.Icon />
              </div>
              <span style={{fontSize:"0.875rem",fontWeight:500,letterSpacing:"0.03em"}}>{tool.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
