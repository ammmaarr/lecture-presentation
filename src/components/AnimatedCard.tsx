import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export const AnimatedCard = ({
  children,
  className = "",
  hover = true,
}: AnimatedCardProps) => {
  return (
    <motion.div
      initial={{ y: 50, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.2 }}
      whileHover={hover ? { scale: 1.05, y: -5 } : {}}
      className={className}
    >
      {children}
    </motion.div>
  );
};
