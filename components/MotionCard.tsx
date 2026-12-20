"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function MotionCard({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion();
  return <motion.div whileHover={reduceMotion ? undefined : { y: -4 }} transition={{ duration: 0.2 }} className="h-full">{children}</motion.div>;
}
