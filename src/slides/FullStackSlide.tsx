import { SlideContainer } from "../components/SlideContainer";
import { AnimatedTitle } from "../components/AnimatedTitle";
import { motion } from "framer-motion";
import {
  Layers,
  Monitor,
  Database,
  ArrowLeftRight,
  Users,
  Lightbulb,
  Target,
  TrendingUp,
} from "lucide-react";

export const FullStackSlide = () => {
  const benefits = [
    {
      icon: ArrowLeftRight,
      title: "Bridge Both Worlds",
      desc: "Seamlessly connect frontend & backend",
    },
    {
      icon: Target,
      title: "Complete Ownership",
      desc: "Build features end-to-end independently",
    },
    {
      icon: Lightbulb,
      title: "T-Shaped Skills",
      desc: "Deep expertise in one, broad across both",
    },
    {
      icon: Users,
      title: "Startup Ready",
      desc: "Perfect for small teams & fast iteration",
    },
    {
      icon: TrendingUp,
      title: "Better Decisions",
      desc: "Understanding the full picture helps",
    },
  ];

  return (
    <SlideContainer gradient="from-purple-950 via-indigo-900 to-purple-950">
      <div className="container mx-auto px-6 max-w-7xl">
        <AnimatedTitle className="mb-16 text-center">
          Full-Stack Developer
        </AnimatedTitle>

        {/* Visual representation of full-stack */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-16 max-w-4xl mx-auto"
        >
          <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
            <div className="grid grid-cols-3 gap-6 items-center">
              {/* Frontend */}
              <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <div className="inline-flex p-6 rounded-3xl bg-gradient-to-br from-pink-400 to-rose-400 mb-4 shadow-xl">
                  <Monitor className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Frontend</h3>
                <p className="text-pink-300/70 text-sm">User Interface</p>
              </motion.div>

              {/* Plus sign with layers icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.5, type: "spring" }}
                className="text-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-indigo-400 blur-2xl opacity-50" />
                  <div className="relative inline-flex p-8 rounded-full bg-gradient-to-br from-purple-400 via-indigo-400 to-purple-500 shadow-2xl">
                    <Layers className="w-16 h-16 text-white" />
                  </div>
                </div>
                <p className="text-purple-300 font-bold mt-4 text-xl">
                  Full-Stack
                </p>
              </motion.div>

              {/* Backend */}
              <motion.div
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-center"
              >
                <div className="inline-flex p-6 rounded-3xl bg-gradient-to-br from-blue-400 to-cyan-400 mb-4 shadow-xl">
                  <Database className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Backend</h3>
                <p className="text-blue-300/70 text-sm">Server & Data</p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="group"
            >
              <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:border-purple-400/50 transition-all h-full">
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-indigo-500 opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity" />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-purple-400 to-indigo-500 mb-4 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all">
                    <benefit.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white mb-2">
                    {benefit.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base text-purple-100/70 leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Special "When to choose" card */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="group md:col-span-2 lg:col-span-1"
          >
            <div className="relative bg-gradient-to-br from-purple-500/20 to-indigo-500/20 backdrop-blur-xl rounded-3xl p-6 border-2 border-purple-400/40 h-full">
              <div className="relative z-10">
                <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-500 mb-4 shadow-lg">
                  <Layers className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  When to Choose
                </h3>
                <p className="text-base text-purple-100/70 leading-relaxed">
                  Love solving problems across the entire stack? Enjoy variety?
                  Full-stack might be your path.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl rounded-full px-6 py-3 border border-white/10">
            <Layers className="w-5 h-5 text-purple-400" />
            <p className="text-purple-200 font-medium">
              The versatile developer who sees the whole picture
            </p>
          </div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};
