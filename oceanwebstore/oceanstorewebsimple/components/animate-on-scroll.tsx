'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type AnimateOnScrollProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function AnimateOnScroll({ children, className = '', delay = 0 }: AnimateOnScrollProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
