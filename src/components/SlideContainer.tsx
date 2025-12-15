import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SlideContainerProps {
  children: ReactNode;
  gradient?: string;
  className?: string;
}

export const SlideContainer = ({ 
  children, 
  gradient = 'from-slate-900 via-purple-900 to-slate-900',
  className = '' 
}: SlideContainerProps) => {
  return (
    <section 
      className={`min-h-screen w-full flex items-center justify-center bg-gradient-to-br ${gradient} ${className}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="w-full h-full flex items-center justify-center"
      >
        {children}
      </motion.div>
    </section>
  );
};

