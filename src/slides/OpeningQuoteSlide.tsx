import { motion } from "framer-motion";
import { SlideContainer } from "../components/SlideContainer";
import { Quote } from "lucide-react";

export const OpeningQuoteSlide = () => {
  return (
    <SlideContainer gradient="from-slate-950 via-gray-900 to-slate-950">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="space-y-12"
        >
          <Quote className="w-20 h-20 text-gray-500 mx-auto opacity-50" />

          <blockquote className="space-y-8">
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="uppercase text-4xl md:text-7xl text-gray-300 font-light leading-tight max-w-4xl mx-auto"
            >
              "If you got it,
              <br /> a <span className="text-purple-200 font-bold">
                truck
              </span>{" "}
              brought it to you"
            </motion.p>

            <motion.footer
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="text-2xl md:text-3xl text-gray-500"
            >
              — 20th Century
            </motion.footer>
          </blockquote>
        </motion.div>
      </div>
    </SlideContainer>
  );
};
