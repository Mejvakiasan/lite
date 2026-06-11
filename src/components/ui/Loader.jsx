import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Loader() {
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
