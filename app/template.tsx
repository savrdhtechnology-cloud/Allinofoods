"use client";
import {motion} from "framer-motion";

// Re-mounts on every navigation, so each page fades in.
// Opacity only: a transform here would break the fixed header.
export default function Template({children}:{children:React.ReactNode}){
  return <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.45}}>{children}</motion.div>;
}
