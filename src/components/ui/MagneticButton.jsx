import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function MagneticButton({children, href, download, className=""}) {
  const ref = useRef(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x,{stiffness:200,damping:15});
  const sy = useSpring(y,{stiffness:200,damping:15});
  const handleMove = (e) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    x.set((e.clientX - r.left - r.width / 2) * 0.4);
    y.set((e.clientY - r.top - r.height / 2) * 0.4);
  };
  const reset = () => { x.set(0); y.set(0); };
  const inner = (
    <motion.div ref={ref} onMouseMove={handleMove} onMouseLeave={reset}
      style={{x:sx,y:sy,display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}} className={className}>
      {children}
    </motion.div>
  );
  if (href) return (
    <a href={href} target={href.startsWith("http")?"_blank":undefined} rel={href.startsWith("http")?"noreferrer":undefined} download={download}>
      {inner}
    </a>
  );
  return inner;
}
