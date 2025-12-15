import { motion } from "framer-motion";
import { SlideContainer } from "../components/SlideContainer";
import { Code2 } from "lucide-react";

export const TitleSlide = () => {
  return (
    <SlideContainer gradient="from-indigo-950 via-purple-900 to-pink-900">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center justify-center gap-4"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="inline-block"
          >
            <Code2 className="w-20 h-20 text-pink-400 mx-auto" />
          </motion.div>

          <h1 className="text-7xl md:text-9xl font-black text-white tracking-tight">
            Intro to
            <span className="block bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Web Development
            </span>
          </h1>

          <p className="text-3xl md:text-4xl text-purple-200 font-light">
            Industry, Workflow & Mini-Project
          </p>

          <div className="flex flex-col items-center justify-center uppercase p-10 text-white">
            <p className="text-2xl text-white font-semibold">Ammar Almahdy</p>
            <p className="text-lg">Senior Frontend Developer</p>
            <p className="text-sm">lite Inc.</p>
          </div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};
