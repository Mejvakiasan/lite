import { useState, useRef, useEffect, useMemo } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import {
  Sparkles, ArrowDown, ArrowUpRight, Play, X,
  Image as ImageIcon, Video as VideoIcon, Box,
  ChevronLeft, ChevronRight, Film, PenTool, AudioWaveform,
  Link2, Camera, GitBranch, Mail, Phone, Download, PlayCircle
} from "lucide-react";

import { FaLinkedin, FaInstagram, FaGithub, FaYoutube, FaPhone } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

import portrait from "./assets/profile/Bala.png";
import "./index.css";

function AuroraBg() {
  return (
    <div style={{position:"fixed",inset:0,zIndex:0,overflow:"hidden",pointerEvents:"none"}} aria-hidden>
      <div className="animate-blob" style={{position:"absolute",top:"-10rem",left:"-8rem",width:"40rem",height:"40rem",borderRadius:"50%",background:"oklch(0.7 0.28 330)",opacity:0.3,filter:"blur(120px)"}} />
      <div className="animate-blob" style={{position:"absolute",top:"33%",right:"-10rem",width:"36rem",height:"36rem",borderRadius:"50%",background:"oklch(0.78 0.18 195)",opacity:0.25,filter:"blur(120px)",animationDelay:"-6s"}} />
      <div className="animate-blob" style={{position:"absolute",bottom:0,left:"33%",width:"34rem",height:"34rem",borderRadius:"50%",background:"oklch(0.78 0.2 160)",opacity:0.2,filter:"blur(120px)",animationDelay:"-12s"}} />
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at center, transparent 0%, oklch(0.08 0.02 270) 80%)"}} />
    </div>
  );
}

function Loader() {
  const [visible, setVisible] = useState(true);
  useEffect(() => { const t = setTimeout(() => setVisible(false), 1600); return () => clearTimeout(t); }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.div exit={{y:"-100%"}} transition={{duration:0.9,ease:[0.76,0,0.24,1]}}
          style={{position:"fixed",inset:0,zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",background:"var(--background)"}}>
          <div className="bg-aurora" style={{position:"absolute",inset:0,opacity:0.2}} />
          <motion.div initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} transition={{duration:0.6}}
            className="font-display" style={{position:"relative",fontSize:"clamp(3rem,8vw,5rem)",fontWeight:800}}>
            <span className="text-gradient">Bala Kumar</span>
            <motion.span initial={{width:0}} animate={{width:"100%"}} transition={{duration:1.2,ease:"easeInOut"}}
              className="bg-aurora" style={{position:"absolute",bottom:"-0.5rem",left:0,height:"4px",display:"block"}} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const navItems = [{label:"Work",href:"#projects"},{label:"About",href:"#about"},{label:"Tools",href:"#tools"},{label:"Resume",href:"#resume"},{label:"Contact",href:"#contact"}];

function Nav() {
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
              onMouseEnter={e=>e.target.style.color="var(--foreground)"} onMouseLeave={e=>e.target.style.color="oklch(0.98 0.005 270 / 0.7)"}>
              {i.label}
            </a>
          ))}
        </nav>
        <a href="#contact" style={{borderRadius:"9999px",background:"var(--foreground)",padding:"0.375rem 1rem",fontSize:"0.75rem",fontWeight:500,color:"var(--background)",transition:"background 0.2s"}}
          onMouseEnter={e=>e.target.style.background="var(--neon-cyan)"} onMouseLeave={e=>e.target.style.background="var(--foreground)"}>
          Hire me
        </a>
      </motion.div>
    </div>
  );
}

function MagneticButton({children, href, download, className=""}) {
  const ref = useRef(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x,{stiffness:200,damping:15}), sy = useSpring(y,{stiffness:200,damping:15});
  const handleMove = (e) => { const r=ref.current?.getBoundingClientRect(); if(!r)return; x.set((e.clientX-r.left-r.width/2)*0.4); y.set((e.clientY-r.top-r.height/2)*0.4); };
  const reset = () => { x.set(0); y.set(0); };
  const inner = (
    <motion.div ref={ref} onMouseMove={handleMove} onMouseLeave={reset} style={{x:sx,y:sy,display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}} className={className}>
      {children}
    </motion.div>
  );
  if (href) return <a href={href} target={href.startsWith("http")?"_blank":undefined} rel={href.startsWith("http")?"noreferrer":undefined} download={download}>{inner}</a>;
  return inner;
}

function SectionHeading({eyebrow, children}) {
  return (
    <div style={{marginBottom:"4rem"}}>
      <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-100px"}} transition={{duration:0.6}}
        style={{display:"flex",alignItems:"center",gap:"0.5rem",marginBottom:"1rem"}}>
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

function Hero() {
  const ref = useRef(null);
  const {scrollYProgress} = useScroll({target:ref,offset:["start start","end start"]});
  const y = useTransform(scrollYProgress,[0,1],[0,200]);
  const opacity = useTransform(scrollYProgress,[0,0.8],[1,0]);
  return (
    <section ref={ref} style={{position:"relative",display:"flex",minHeight:"100vh",alignItems:"center",justifyContent:"center",overflow:"hidden",padding:"1.5rem"}}>
      <motion.div style={{y,opacity,position:"relative",zIndex:10,maxWidth:"72rem",width:"100%",textAlign:"center"}}>
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.8}}
          className="glass" style={{display:"inline-flex",alignItems:"center",gap:"0.5rem",borderRadius:"9999px",padding:"0.5rem 1.25rem",fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.25em",color:"var(--neon-cyan)",marginBottom:"2rem"}}>
          <Sparkles style={{width:"0.875rem",height:"0.875rem"}} />
          Creative Enthusiastic · Available 2026
        </motion.div>
        <h1 className="font-display" style={{fontSize:"clamp(3rem,11vw,9rem)",fontWeight:800,lineHeight:0.9}}>
          {["Designing","the","future."].map((word,i) => (
            <motion.span key={i} initial={{opacity:0,y:80,rotateX:-45}} animate={{opacity:1,y:0,rotateX:0}} transition={{duration:0.9,delay:0.1+i*0.12,ease:[0.22,1,0.36,1]}}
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
            <span className="bg-aurora glow-cyan" style={{display:"block",borderRadius:"9999px",padding:"1rem 2rem",fontWeight:500,color:"var(--background)"}}>View selected work</span>
          </MagneticButton>
          <MagneticButton href="#contact">
            <span className="glass" style={{display:"block",borderRadius:"9999px",padding:"1rem 2rem",fontWeight:500,color:"var(--foreground)"}}>Get in touch</span>
          </MagneticButton>
        </motion.div>
      </motion.div>
      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.4,duration:1}}
        style={{position:"absolute",bottom:"2.5rem",left:"50%",transform:"translateX(-50%)",zIndex:10}}>
        <motion.div animate={{y:[0,10,0]}} transition={{duration:2,repeat:Infinity}}
          style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"0.5rem",fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.3em",color:"var(--muted-foreground)"}}>
          <span>Scroll</span><ArrowDown style={{width:"1rem",height:"1rem"}} />
        </motion.div>
      </motion.div>
    </section>
  );
}

function About() {
  const stats = [{value:"6+",label:"Experience"},{value:"10+",label:"Projects"}];
  return (
    <section id="about" style={{position:"relative",padding:"2rem 1.5rem"}}>
      <div style={{maxWidth:"72rem",margin:"0 auto"}}>
        <SectionHeading eyebrow="About">A multidisciplinary <br /><span className="text-gradient">storyteller in pixels.</span></SectionHeading>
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
              I blend code, motion, and cinematography to build experiences that feel alive. From <span className="text-gradient">interactive 3D worlds</span> to editorial brand systems — every project is treated like a film: scripted, scored, and rendered with intention.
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

function getCategoryIcon(cat) {
  const k = cat.toLowerCase();
  if (k.includes("3d")) return Box;
  if (k.includes("video") || k.includes("film")) return VideoIcon;
  return ImageIcon;
}
function formatLabel(cat) {
  return cat.replace(/[-_]/g," ").split(" ").map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(" ");
}

function ProjectCard({project, index, onOpen}) {
  const ref = useRef(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my,[-0.5,0.5],[8,-8]),{stiffness:200,damping:20});
  const ry = useSpring(useTransform(mx,[-0.5,0.5],[-8,8]),{stiffness:200,damping:20});
  const [hovered, setHovered] = useState(false);
  const isVideo = project.src && (project.type==="video"||project.type==="3d");
  const Icon = project.type==="3d" ? Box : project.type==="video" ? VideoIcon : ImageIcon;
  const handleMove = (e) => { const r=ref.current?.getBoundingClientRect(); if(!r)return; mx.set((e.clientX-r.left)/r.width-0.5); my.set((e.clientY-r.top)/r.height-0.5); };
  const reset = () => { mx.set(0); my.set(0); setHovered(false); };
  return (
    <motion.div initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-60px"}}
      transition={{duration:0.6,delay:index*0.05,ease:[0.22,1,0.36,1]}}
      style={{flexShrink:0,width:"clamp(280px,78vw,460px)",scrollSnapAlign:"start"}}>
      <motion.div ref={ref} onMouseMove={handleMove} onMouseLeave={reset} onMouseEnter={()=>setHovered(true)} onClick={onOpen}
        style={{rotateX:rx,rotateY:ry,transformPerspective:1000,cursor:"pointer"}}>
        <div className="glass-strong" style={{position:"relative",aspectRatio:"4/5",overflow:"hidden",borderRadius:"1rem"}}>
          {isVideo ? (
            <video src={project.src} poster={project.poster} muted autoPlay loop playsInline preload="metadata"
              style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform 0.7s",transform:hovered?"scale(1.1)":"scale(1)"}} />
          ) : (
            <img src={project.poster} alt={project.title} loading="lazy"
              style={{width:"100%",height:"100%",objectFit:"cover",transition:"transform 0.7s",transform:hovered?"scale(1.1)":"scale(1)"}} />
          )}
          <div className="bg-aurora" style={{position:"absolute",inset:0,opacity:hovered?0.4:0,mixBlendMode:"overlay",transition:"opacity 0.5s",zIndex:1}} />
          <div style={{position:"absolute",inset:0,background:"linear-gradient(to top, var(--background) 0%, oklch(0.08 0.02 270 / 0.4) 40%, transparent 100%)",zIndex:2}} />
          <div className="glass-strong" style={{position:"absolute",left:"1rem",top:"1rem",zIndex:3,display:"flex",alignItems:"center",gap:"0.5rem",borderRadius:"9999px",padding:"0.375rem 0.75rem",fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.1em"}}>
            <Icon style={{width:"0.875rem",height:"0.875rem",color:"var(--neon-cyan)"}} />
            <span>{project.type==="3d"?"3D":project.type}</span>
          </div>
          <div className="glass-strong" style={{position:"absolute",right:"1rem",top:"1rem",zIndex:3,width:"3rem",height:"3rem",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"50%",transition:"all 0.3s",background:hovered?"var(--neon-cyan)":"transparent",color:hovered?"var(--background)":"var(--foreground)"}}>
            {isVideo ? <Play style={{width:"1.25rem",height:"1.25rem"}} /> : <ArrowUpRight style={{width:"1.25rem",height:"1.25rem"}} />}
          </div>
          <div style={{position:"absolute",bottom:0,left:0,right:0,zIndex:3,padding:"1.5rem"}}>
            <div style={{marginBottom:"0.5rem",display:"flex",gap:"0.75rem",fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.1em",color:"var(--neon-cyan)"}}>
              <span>{project.tag}</span><span style={{color:"var(--muted-foreground)"}}>{project.year}</span>
            </div>
            <h3 className="font-display" style={{fontSize:"clamp(1.25rem,2.5vw,1.75rem)",fontWeight:800}}>{project.title}</h3>
            <p style={{marginTop:"0.5rem",fontSize:"0.875rem",color:"var(--muted-foreground)",maxHeight:hovered?"6rem":"0",overflow:"hidden",transition:"max-height 0.5s"}}>{project.desc}</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CategoryRow({label, Icon, items, onOpen}) {
  const scrollerRef = useRef(null);
  const scrollBy = dir => scrollerRef.current?.scrollBy({left:dir*scrollerRef.current.clientWidth*0.8,behavior:"smooth"});
  if (!items.length) return null;
  return (
    <div style={{marginBottom:"5rem"}}>
      <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",gap:"1rem",marginBottom:"1.5rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:"0.75rem"}}>
          <div className="glass-strong" style={{width:"2.5rem",height:"2.5rem",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"50%"}}>
            <Icon style={{width:"1rem",height:"1rem",color:"var(--neon-cyan)"}} />
          </div>
          <div>
            <div style={{fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.1em",color:"var(--muted-foreground)"}}>Category</div>
            <h3 className="font-display" style={{fontSize:"clamp(1.25rem,2.5vw,1.75rem)",fontWeight:800}}>{label}</h3>
          </div>
          <span className="glass-strong" style={{marginLeft:"0.5rem",borderRadius:"9999px",padding:"0.25rem 0.75rem",fontSize:"0.75rem",color:"var(--muted-foreground)"}}>{items.length}</span>
        </div>
        <div style={{display:"flex",gap:"0.5rem"}}>
          {[-1,1].map(dir => (
            <button key={dir} onClick={()=>scrollBy(dir)} className="glass-strong"
              style={{width:"2.5rem",height:"2.5rem",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"50%",cursor:"pointer",border:"none",color:"var(--foreground)",background:"none",transition:"all 0.2s"}}
              onMouseEnter={e=>{e.currentTarget.style.background="var(--neon-cyan)";e.currentTarget.style.color="var(--background)"}}
              onMouseLeave={e=>{e.currentTarget.style.background="";e.currentTarget.style.color="var(--foreground)"}}>
              {dir===-1?<ChevronLeft style={{width:"1.25rem",height:"1.25rem"}}/>:<ChevronRight style={{width:"1.25rem",height:"1.25rem"}}/>}
            </button>
          ))}
        </div>
      </div>
      <div ref={scrollerRef} className="no-scrollbar" style={{display:"flex",gap:"1.5rem",overflowX:"auto",scrollSnapType:"x mandatory",paddingBottom:"1rem",margin:"0 -1.5rem",paddingLeft:"1.5rem",paddingRight:"1.5rem"}}>
        {items.map((p,i) => <ProjectCard key={p.title+i} project={p} index={i} onOpen={()=>onOpen(p)} />)}
      </div>
    </div>
  );
}

function MediaLightbox({project, onClose}) {
  return (
    <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.3}} onClick={onClose}
      style={{position:"fixed",inset:0,zIndex:100,display:"flex",alignItems:"center",justifyContent:"center",background:"oklch(0.08 0.02 270 / 0.9)",padding:"1rem",backdropFilter:"blur(24px)"}}>
      <button onClick={onClose} className="glass-strong"
        style={{position:"absolute",right:"1.5rem",top:"1.5rem",zIndex:10,width:"3rem",height:"3rem",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"50%",cursor:"pointer",border:"none",color:"var(--foreground)",background:"none",transition:"all 0.2s"}}
        onMouseEnter={e=>{e.currentTarget.style.background="var(--neon-cyan)";e.currentTarget.style.color="var(--background)"}}
        onMouseLeave={e=>{e.currentTarget.style.background="";e.currentTarget.style.color="var(--foreground)"}}>
        <X style={{width:"1.25rem",height:"1.25rem"}} />
      </button>
      <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.9,opacity:0}} transition={{duration:0.4,ease:[0.22,1,0.36,1]}}
        onClick={e=>e.stopPropagation()} style={{position:"relative",width:"100%",maxWidth:"72rem"}}>
        <div style={{marginBottom:"1rem"}}>
          <div style={{fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.1em",color:"var(--neon-cyan)"}}>{project.tag} · {project.year}</div>
          <h3 className="font-display" style={{fontSize:"clamp(1.75rem,4vw,3rem)",fontWeight:800}}>{project.title}</h3>
        </div>
        <div className="glass-strong" style={{position:"relative",aspectRatio:"16/9",width:"100%",overflow:"hidden",borderRadius:"1rem"}}>
          {(project.type==="video"||project.type==="3d") && project.src ? (
            <video src={project.src} poster={project.poster} controls autoPlay muted playsInline style={{width:"100%",height:"100%",objectFit:"contain",background:"black"}} />
          ) : (
            <img src={project.poster} alt={project.title} style={{width:"100%",height:"100%",objectFit:"contain",background:"black"}} />
          )}
        </div>
        <p style={{marginTop:"1rem",maxWidth:"42rem",fontSize:"0.875rem",color:"var(--muted-foreground)"}}>{project.desc}</p>
      </motion.div>
    </motion.div>
  );
}

function Projects() {
  const [active, setActive] = useState(null);
  const [projects, setProjects] = useState([]);
  useEffect(() => { fetch("/project.json").then(r=>r.json()).then(setProjects).catch(console.error); }, []);
  const categories = useMemo(() => [...new Set(projects.map(p=>p.category))].map(cat=>({cat,label:formatLabel(cat),icon:getCategoryIcon(cat)})), [projects]);
  return (
    <section id="projects" style={{position:"relative",padding:"4rem 1.5rem"}}>
      <div style={{maxWidth:"72rem",margin:"0 auto"}}>
        <SectionHeading eyebrow="Work">Projects</SectionHeading>
        {categories.map(({cat,label,icon}) => (
          <CategoryRow key={label} label={label} Icon={icon} items={projects.filter(p=>p.category===cat)} onOpen={setActive} />
        ))}
      </div>
      <AnimatePresence>{active && <MediaLightbox project={active} onClose={()=>setActive(null)} />}</AnimatePresence>
    </section>
  );
}

const tools = [
  {name:"Premiere Pro",icon:Film,color:"oklch(0.7 0.28 330)"},
  {name:"After Effects",icon:Film,color:"oklch(0.7 0.28 330)"},
  {name:"Photoshop",icon:ImageIcon,color:"oklch(0.78 0.18 195)"},
  {name:"Illustrator",icon:PenTool,color:"oklch(0.75 0.22 30)"},
  {name:"Audition",icon:AudioWaveform,color:"oklch(0.78 0.2 160)"},
  {name:"Blender",icon:Box,color:"oklch(0.78 0.2 50)"},
];

function Tools() {
  return (
    <section id="tools" style={{position:"relative",padding:"4rem 1.5rem"}}>
      <div style={{maxWidth:"72rem",margin:"0 auto"}}>
        <SectionHeading eyebrow="Toolkit">The instruments <br /><span className="text-gradient">behind the craft.</span></SectionHeading>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:"1rem"}}>
          {tools.map((tool,i) => (
            <motion.div key={tool.name} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
              transition={{duration:0.5,delay:i*0.08}} whileHover={{y:-8,scale:1.04}}
              className="glass" style={{position:"relative",aspectRatio:"1",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"0.75rem",borderRadius:"1rem",padding:"1.5rem"}}>
              <tool.icon style={{width:"2.5rem",height:"2.5rem",color:tool.color,filter:`drop-shadow(0 0 12px ${tool.color})`}} />
              <span style={{fontSize:"0.875rem",fontWeight:500,letterSpacing:"0.05em"}}>{tool.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  const edu = [
    {title:"B.Tech in NanoScience and Technology", place:"K.S.Rangasamy college of technology · 2017–2021"},
    {title:"HSC", place:"Infant jesus matric hr sec school · 2016–2017"},
  ];
  return (
    <section id="education" style={{position:"relative",padding:"4rem"}}>
      <div style={{maxWidth:"72rem",margin:"0 auto"}}>
        <SectionHeading eyebrow="Background">Education</SectionHeading>
        <div style={{display:"grid",gap:"1.5rem",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))"}}>
          {edu.map((e,i) => (
            <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1}}
              className="glass-strong" style={{borderRadius:"1rem",padding:"1.5rem"}}>
              <h4 className="font-display" style={{fontSize:"1.125rem",fontWeight:800}}>{e.title}</h4>
              <p style={{marginTop:"0.5rem",fontSize:"0.875rem",color:"var(--muted-foreground)"}}>{e.place}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}



const timeline = [
  { year: "2024 — Present", title: "Independent Studio", place: "Chennai",        desc: "Freelancer as Multimedia Designer." },
  { year: "2022 — 2024",    title: "System Engineer",     place: "Infosys Ltd",   desc: "Full Stack Developer." },
  { year: "2025",           title: "Architectural Layout", place: "Chennai",      desc: "Designing architectural layouts for commercial projects." },
  { year: "2020 — 2022",    title: "Step into 3D Design",  place: "",             desc: "Exploring 3D modeling and animation techniques." },
  { year: "2019",           title: "College Team",          place: "Inter college work", desc: "College team t-shirt design." },
  { year: "2018",           title: "Wolf Indiana",          place: "Freelance",   desc: "Designing a Logo for startup company." },
];

function Resume() {
  return (
    <section id="resume" style={{ position: "relative", padding: "6rem 1.5rem" }}>
      <div style={{ maxWidth: "45rem", margin: "0 auto" }}>
        <SectionHeading eyebrow="Resume">
          Career, <br />
          <span className="text-gradient-magenta" style={{ fontStyle: "italic" }}>cut to length.</span>
        </SectionHeading>

        <div style={{ position: "relative" }}>
          {/* Center vertical line */}
          <div style={{
            position: "absolute",
            left: "50%",
            top: 0,
            bottom: 0,
            width: "1px",
            background: "linear-gradient(to bottom, var(--neon-cyan), var(--neon-magenta), transparent)",
            transform: "translateX(-50%)"
          }} />

          {timeline.map((item, i) => {
            const isLeft = i % 2 === 0; // even = content on LEFT, odd = content on RIGHT
            return (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                style={{
                  position: "relative",
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "0",
                  marginBottom: "3rem",
                  alignItems: "flex-start",
                }}
              >
                {/* Center dot */}
                <div className="bg-aurora glow-cyan" style={{
                  position: "absolute",
                  left: "50%",
                  top: "1rem",
                  width: "1rem",
                  height: "1rem",
                  borderRadius: "50%",
                  transform: "translateX(-50%)",
                  zIndex: 1,
                }} />

                {/* LEFT cell */}
                <div style={{
                  paddingRight: "2.5rem",
                  textAlign: "right",
                }}>
                  {isLeft ? (
                    // Even items: title/meta on left
                    <>
                      <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.25em", color: "var(--neon-cyan)" }}>{item.year}</div>
                      <h3 className="font-display" style={{ marginTop: "0.5rem", fontSize: "1.4rem", fontWeight: 800 }}>{item.title}</h3>
                      {item.place && <div style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>{item.place}</div>}
                      
                    </>
                  ) : (
                    // Odd items: desc card on left
                    <p className="glass" style={{ borderRadius: "0.75rem", padding: "1rem 1.25rem", fontSize: "0.875rem", lineHeight: 1.7, color: "oklch(0.98 0.005 270 / 0.8)" }}>
                      {item.desc}
                    </p>
                  )}
                </div>

                {/* RIGHT cell */}
                <div style={{
                  paddingLeft: "2.5rem",
                  textAlign: "left",
                }}>
                  {isLeft ? (
                    // Even items: desc card on right
                    <p className="glass" style={{ borderRadius: "0.75rem", padding: "1rem 1.25rem", fontSize: "0.875rem", lineHeight: 1.7, color: "oklch(0.98 0.005 270 / 0.8)" }}>
                      {item.desc}
                    </p>
                  ) : (
                    // Odd items: title/meta on right
                    <>
                      <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.25em", color: "var(--neon-cyan)" }}>{item.year}</div>
                      <h3 className="font-display" style={{ marginTop: "0.5rem", fontSize: "1.4rem", fontWeight: 800 }}>{item.title}</h3>
                      {item.place && <div style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>{item.place}</div>}
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Download button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ marginTop: "4rem", display: "flex", justifyContent: "center" }}
        >
          <MagneticButton href="/BalaKumar.pdf" download>
            <span className="bg-aurora glow-magenta" style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", borderRadius: "9999px", padding: "1rem 2rem", fontWeight: 500, color: "var(--background)" }}>
              <Download style={{ width: "1rem", height: "1rem" }} />
              Download full CV (PDF)
            </span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

const contactLinks = [
  { icon: FaLinkedin,  href: "https://www.linkedin.com/in/bala-kumar-a209501b5/", label: "LinkedIn" },
  { icon: FaInstagram, href: "https://instagram.com/kutty1572",                    label: "Instagram" },
  { icon: FaGithub,    href: "https://github.com/Mejvakiasan",                     label: "GitHub" },
  { icon: FaYoutube,   href: "https://www.youtube.com/channel/UCfXRMicFmbeUdykp9IKpX2Q", label: "YouTube" },
  { icon: FaPhone,     href: "tel:+918870699507",                                  label: "Phone" },
  { icon: MdEmail,     href: "https://mail.google.com/mail/?view=cm&fs=1&to=balakumar0369@gmail.com", label: "Email" },
];

function Contact() {
  return (
    <section id="contact" style={{position:"relative",padding:"4rem 1.5rem"}}>
      <div style={{maxWidth:"56rem",margin:"0 auto",textAlign:"center"}}>
        <motion.div initial={{opacity:0,scale:0.95}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{duration:0.8}}
          className="glass-strong" style={{position:"relative",overflow:"hidden",borderRadius:"1.5rem",padding:"clamp(3rem,6vw,5rem)"}}>
          <div className="bg-aurora" style={{position:"absolute",inset:0,opacity:0.1}} />
          <div style={{position:"relative"}}>
            <div style={{marginBottom:"1rem",fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.3em",color:"var(--neon-cyan)"}}>Let's build something</div>
            <h2 className="font-display" style={{fontSize:"clamp(2.5rem,8vw,5rem)",fontWeight:800,lineHeight:1}}>
              Got a <span className="text-gradient-magenta" style={{fontStyle:"italic"}}>wild</span> <br />
              <span className="text-gradient">idea?</span>
            </h2>
            <p style={{maxWidth:"32rem",margin:"2rem auto 0",fontSize:"1.125rem",color:"var(--muted-foreground)"}}>
              Whether it's work or just a conversation — my inbox is open.
            </p>
            <div style={{marginTop:"2.5rem"}}>
              <MagneticButton href="https://mail.google.com/mail/?view=cm&fs=1&to=balakumar0369@gmail.com">
                <span style={{display:"inline-flex",alignItems:"center",borderRadius:"9999px",background:"var(--foreground)",padding:"1rem 2rem",fontWeight:500,color:"var(--background)"}}>
                  balakumar0369@gmail.com
                </span>
              </MagneticButton>
              <p style={{marginTop:"1rem",fontSize:"1.125rem",fontWeight:500,color:"var(--foreground)"}}>Mobile : 8870699507</p>
            </div>
            <div style={{margin:"3.5rem auto 0",display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"0.75rem",maxWidth:"28rem"}}>
              {contactLinks.map((l,i) => (
                <motion.a key={l.label} href={l.href} target="_blank" rel="noreferrer" aria-label={l.label}
                  initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:0.4+i*0.06}}
                  whileHover={{y:-6,scale:1.1}}
                  className="glass" style={{display:"flex",width:"3rem",height:"3rem",alignItems:"center",justifyContent:"center",borderRadius:"50%",color:"oklch(0.98 0.005 270 / 0.8)",transition:"color 0.2s"}}
                  onMouseEnter={e=>e.currentTarget.style.color="var(--neon-cyan)"}
                  onMouseLeave={e=>e.currentTarget.style.color="oklch(0.98 0.005 270 / 0.8)"}>
                  <l.icon style={{width:"1.25rem",height:"1.25rem"}} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>
        <p style={{marginTop:"3rem",fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.3em",color:"var(--muted-foreground)"}}>© 2026 Bala Kumar</p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Loader />
      <AuroraBg />
      <Nav />
      <main style={{position:"relative",zIndex:1}}>
        <Hero />
        <About />
        <Projects />
        <Tools />
        <Education />
        <Resume />
        <Contact />
      </main>
    </>
  );
}
