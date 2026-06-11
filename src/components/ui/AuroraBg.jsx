export function AuroraBg() {
  return (
    <div style={{position:"fixed",inset:0,zIndex:0,overflow:"hidden",pointerEvents:"none"}} aria-hidden>
      <div className="animate-blob" style={{position:"absolute",top:"-10rem",left:"-8rem",width:"40rem",height:"40rem",borderRadius:"50%",background:"oklch(0.7 0.28 330)",opacity:0.3,filter:"blur(120px)"}} />
      <div className="animate-blob" style={{position:"absolute",top:"33%",right:"-10rem",width:"36rem",height:"36rem",borderRadius:"50%",background:"oklch(0.78 0.18 195)",opacity:0.25,filter:"blur(120px)",animationDelay:"-6s"}} />
      <div className="animate-blob" style={{position:"absolute",bottom:0,left:"33%",width:"34rem",height:"34rem",borderRadius:"50%",background:"oklch(0.78 0.2 160)",opacity:0.2,filter:"blur(120px)",animationDelay:"-12s"}} />
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at center, transparent 0%, oklch(0.08 0.02 270) 80%)"}} />
    </div>
  );
}
