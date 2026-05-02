"use client";

import { motion, useReducedMotion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

type MotionWrapProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hoverLift?: boolean;
};

export function MotionWrap({ children, className, delay = 0, hoverLift = false }: MotionWrapProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hoverLift && !prefersReducedMotion ? { y: -3 } : undefined}
    >
      {children}
    </motion.div>
  );
}
