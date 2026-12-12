import React from 'react';
import { motion } from 'motion/react';

interface CinematicRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function CinematicReveal({
  children,
  className = '',
  delay = 0,
  y = 26,
}: CinematicRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, scale: 0.985, filter: 'blur(7px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
