import { SlideContainer } from "../components/SlideContainer";
import { motion } from "framer-motion";
import { MessageCircle, Coffee, HelpCircle } from "lucide-react";

export const PauseSlide = () => {
  return (
    <SlideContainer gradient="from-amber-950 via-orange-900 to-amber-950">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          {/* Icon animation */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center justify-center gap-8"
          >
            <Coffee className="w-16 h-16 text-amber-400" />
            <MessageCircle className="w-20 h-20 text-orange-400" />
            <HelpCircle className="w-16 h-16 text-amber-400" />
          </motion.div>
          <div>
            <motion.h2
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-6xl md:text-8xl font-black bg-gradient-to-r from-amber-400 via-orange-400 to-amber-400 bg-clip-text text-transparent mb-6"
            >
              Let's Pause
            </motion.h2>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-3xl md:text-4xl text-amber-200 font-light"
            >
              Any questions before we dive into the mini-project?
            </motion.p>
          </div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};
