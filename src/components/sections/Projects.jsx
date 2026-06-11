import { useState, useRef, useEffect, useMemo } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Play, X, Image as ImageIcon, Video as VideoIcon, Box, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";

function getCategoryIcon(cat) {
  const k = cat.toLowerCase();
  if (k.includes("3d")) return Box;
  if (k.includes("video") || k.includes("film")) return VideoIcon;
  return ImageIcon;
}

function formatLabel(cat) {
  return cat.replace(/[-_]/g," ").split(" ").map(w => w.charAt(0).toUpperCase()+w.slice(1)).join(" ");
}

function ProjectCard({project, index, onOpen}) {
  const ref = useRef(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rx = useSpring(useTransform(my,[-0.5,0.5],[8,-8]),{stiffness:200,damping:20});
  const ry = useSpring(useTransform(mx,[-0.5,0.5],[-8,8]),{stiffness:200,damping:20});
  const [hovered, setHovered] = useState(false);
  const isVideo = project.src && (project.type==="video"||project.type==="3d");
  const Icon = project.type==="3d" ? Box : project.type==="video" ? VideoIcon : ImageIcon;

  const handleMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX-r.left)/r.width-0.5);
    my.set((e.clientY-r.top)/r.height-0.5);
  };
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
              <span>{project.tag}</span>
              <span style={{color:"var(--muted-foreground)"}}>{project.year}</span>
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
      <div ref={scrollerRef} className="no-scrollbar"
        style={{display:"flex",gap:"1.5rem",overflowX:"auto",scrollSnapType:"x mandatory",paddingBottom:"1rem",margin:"0 -1.5rem",paddingLeft:"1.5rem",paddingRight:"1.5rem"}}>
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
      <motion.div initial={{scale:0.9,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:0.9,opacity:0}}
        transition={{duration:0.4,ease:[0.22,1,0.36,1]}} onClick={e=>e.stopPropagation()}
        style={{position:"relative",width:"100%",maxWidth:"72rem"}}>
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

export function Projects() {
  const [active, setActive] = useState(null);
  const [projects, setProjects] = useState([]);
  useEffect(() => { fetch("/project.json").then(r=>r.json()).then(setProjects).catch(console.error); }, []);
  const categories = useMemo(() =>
    [...new Set(projects.map(p=>p.category))].map(cat=>({cat,label:formatLabel(cat),icon:getCategoryIcon(cat)})),
    [projects]);
  return (
    <section id="projects" style={{position:"relative",padding:"8rem 1.5rem"}}>
      <div style={{maxWidth:"72rem",margin:"0 auto"}}>
        <SectionHeading eyebrow="Selected Work">Projects</SectionHeading>
        {categories.map(({cat,label,icon}) => (
          <CategoryRow key={label} label={label} Icon={icon} items={projects.filter(p=>p.category===cat)} onOpen={setActive} />
        ))}
      </div>
      <AnimatePresence>{active && <MediaLightbox project={active} onClose={()=>setActive(null)} />}</AnimatePresence>
    </section>
  );
}
