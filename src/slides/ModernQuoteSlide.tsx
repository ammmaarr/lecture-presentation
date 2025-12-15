import { motion } from "framer-motion";
import { SlideContainer } from "../components/SlideContainer";
import { Quote, Sparkles } from "lucide-react";

export const ModernQuoteSlide = () => {
  return (
    <SlideContainer gradient="from-indigo-950 via-purple-900 to-slate-950">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="space-y-12"
        >
          <div className="flex items-center justify-center gap-4">
            <Sparkles className="w-16 h-16 text-purple-400" />
            <Quote className="w-20 h-20 text-purple-500 opacity-50" />
            <Sparkles className="w-16 h-16 text-purple-400" />
          </div>

          <blockquote className="space-y-8">
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="text-5xl md:text-7xl font-light leading-tight max-w-5xl mx-auto"
            >
              <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-indigo-300 bg-clip-text text-transparent uppercase">
                "If you got it, <br /> a{" "}
                <span className="text-purple-200 font-bold">web-app</span>{" "}
                brought it to you"
              </span>
            </motion.p>

            <motion.footer
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="text-2xl md:text-3xl text-purple-300"
            >
              — 21st Century
            </motion.footer>
          </blockquote>
        </motion.div>
      </div>
    </SlideContainer>
  );
};
