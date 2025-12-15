import { motion } from 'framer-motion';

interface AnimatedTitleProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const AnimatedTitle = ({ children, className = '', delay = 0 }: AnimatedTitleProps) => {
  return (
    <motion.h2
      initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay }}
      className={`text-6xl md:text-8xl font-black text-white ${className}`}
    >
      {children}
    </motion.h2>
  );
};

