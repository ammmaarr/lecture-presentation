import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface BulletListProps {
  items: string[];
  variant?: 'default' | 'gradient';
}

export const BulletList = ({ items, variant = 'default' }: BulletListProps) => {
  return (
    <ul className="space-y-4">
      {items.map((item, index) => (
        <motion.li
          key={index}
          initial={{ x: -30, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className="flex items-start gap-4"
        >
          <div className={`flex-shrink-0 mt-1 p-1 rounded-full ${
            variant === 'gradient' 
              ? 'bg-gradient-to-br from-green-400 to-emerald-400' 
              : 'bg-white/20'
          }`}>
            <Check className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl md:text-2xl text-white/90 leading-relaxed">
            {item}
          </span>
        </motion.li>
      ))}
    </ul>
  );
};

