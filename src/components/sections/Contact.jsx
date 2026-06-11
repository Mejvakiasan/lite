import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { FaLinkedinIn, FaInstagram, FaGithub, FaYoutube } from "react-icons/fa";
import { MagneticButton } from "../ui/MagneticButton";

const socialLinks = [
  { Icon:FaLinkedinIn,  href:"https://www.linkedin.com/in/bala-kumar-a209501b5/",              label:"LinkedIn",  color:"#0A66C2" },
  { Icon:FaInstagram,   href:"https://instagram.com/kutty1572",                                label:"Instagram", color:"#E1306C" },
  { Icon:FaGithub,      href:"https://github.com/Mejvakiasan",                                 label:"GitHub",    color:"#ffffff" },
  { Icon:FaYoutube,     href:"https://www.youtube.com/channel/UCfXRMicFmbeUdykp9IKpX2Q",      label:"YouTube",   color:"#FF0000" },
  { Icon:Phone,         href:"tel:+918870699507",                                              label:"Phone",     color:"var(--neon-emerald)" },
  { Icon:Mail,          href:"https://mail.google.com/mail/?view=cm&fs=1&to=balakumar0369@gmail.com", label:"Email", color:"var(--neon-cyan)" },
];

export function Contact() {
  return (
    <section id="contact" style={{position:"relative",padding:"8rem 1.5rem"}}>
      <div style={{maxWidth:"56rem",margin:"0 auto",textAlign:"center"}}>
        <motion.div
          initial={{opacity:0,scale:0.95}} whileInView={{opacity:1,scale:1}}
          viewport={{once:true}} transition={{duration:0.8}}
          className="glass-strong"
          style={{position:"relative",overflow:"hidden",borderRadius:"1.5rem",padding:"clamp(3rem,6vw,5rem)"}}>

          <div className="bg-aurora" style={{position:"absolute",inset:0,opacity:0.1}} />

          <div style={{position:"relative"}}>
            <div style={{marginBottom:"1rem",fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.3em",color:"var(--neon-cyan)"}}>
              Let's build something
            </div>

            <h2 className="font-display" style={{fontSize:"clamp(2.5rem,8vw,5rem)",fontWeight:800,lineHeight:1}}>
              Got a <span className="text-gradient-magenta" style={{fontStyle:"italic"}}>wild</span> <br />
              <span className="text-gradient">idea?</span>
            </h2>

            <p style={{maxWidth:"32rem",margin:"2rem auto 0",fontSize:"1.125rem",color:"var(--muted-foreground)"}}>
              Whether it's work or just a conversation — my inbox is open.
            </p>

            {/* CTA */}
            <div style={{marginTop:"2.5rem",display:"flex",flexDirection:"column",alignItems:"center",gap:"0.75rem"}}>
              <MagneticButton href="https://mail.google.com/mail/?view=cm&fs=1&to=balakumar0369@gmail.com">
                <span style={{display:"inline-flex",alignItems:"center",gap:"0.5rem",borderRadius:"9999px",background:"var(--foreground)",padding:"1rem 2rem",fontWeight:500,color:"var(--background)"}}>
                  <Mail style={{width:"1rem",height:"1rem"}} />
                  balakumar0369@gmail.com
                </span>
              </MagneticButton>
              <a href="tel:+918870699507"
                style={{display:"inline-flex",alignItems:"center",gap:"0.5rem",fontSize:"1rem",fontWeight:500,color:"var(--neon-emerald)",textDecoration:"none"}}>
                <Phone style={{width:"1rem",height:"1rem"}} />
                +91 88706 99507
              </a>
            </div>

            {/* Social Icons */}
            <div style={{margin:"3rem auto 0",display:"flex",flexWrap:"wrap",justifyContent:"center",gap:"0.75rem"}}>
              {socialLinks.map((link,i) => (
                <motion.a key={link.label} href={link.href}
                  target={link.href.startsWith("http")?"_blank":undefined}
                  rel={link.href.startsWith("http")?"noreferrer":undefined}
                  aria-label={link.label}
                  initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}}
                  viewport={{once:true}} transition={{delay:0.3+i*0.07}}
                  whileHover={{y:-6,scale:1.15}}
                  className="glass"
                  style={{display:"flex",width:"3rem",height:"3rem",alignItems:"center",justifyContent:"center",borderRadius:"50%",color:"var(--muted-foreground)",transition:"color 0.2s, box-shadow 0.2s"}}
                  onMouseEnter={e=>{ e.currentTarget.style.color=link.color; e.currentTarget.style.boxShadow=`0 0 20px ${link.color}55`; }}
                  onMouseLeave={e=>{ e.currentTarget.style.color="var(--muted-foreground)"; e.currentTarget.style.boxShadow="none"; }}>
                  <link.Icon style={{width:"1.25rem",height:"1.25rem",fontSize:"1.25rem"}} />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <p style={{marginTop:"3rem",fontSize:"0.75rem",textTransform:"uppercase",letterSpacing:"0.3em",color:"var(--muted-foreground)"}}>
          © 2026 Bala Kumar — All rights reserved
        </p>
      </div>
    </section>
  );
}
