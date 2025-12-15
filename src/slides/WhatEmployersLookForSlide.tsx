import { SlideContainer } from "../components/SlideContainer";
import { motion } from "framer-motion";
import {
  Target,
  Brain,
  Code,
  TestTube,
  Wrench,
  Zap,
  MessageSquare,
} from "lucide-react";

export const WhatEmployersLookForSlide = () => {
  const skills = [
    {
      icon: Brain,
      title: "Problem-Solving",
      desc: "Strong analytical thinking",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Code,
      title: "Clean Code",
      desc: "Maintainable & readable",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: TestTube,
      title: "Quality Mindset",
      desc: "Testing & best practices",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Wrench,
      title: "Tooling Fluency",
      desc: "Git, build tools, deployment",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: Zap,
      title: "Fast Learner",
      desc: "Adapt to new stacks quickly",
      color: "from-yellow-500 to-orange-500",
    },
    {
      icon: MessageSquare,
      title: "Communication",
      desc: "Collaboration & teamwork",
      color: "from-indigo-500 to-purple-500",
    },
  ];

  return (
    <SlideContainer gradient="from-orange-950 via-red-900 to-orange-950">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Title Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block mb-6">
            <Target className="w-20 h-20 text-orange-400" />
          </div>
          <h2 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 bg-clip-text text-transparent">
            What Employers Look For
          </h2>
        </motion.div>

        {/* Hexagon Grid Layout */}
        <div className="relative max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative"
              >
                {/* Card */}
                <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/10 hover:border-white/30 transition-all duration-300 overflow-hidden h-full">
                  {/* Animated background gradient on hover */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 0.15 }}
                    className={`absolute inset-0 bg-gradient-to-br ${skill.color}`}
                  />

                  {/* Content */}
                  <div className="relative z-10 flex flex-col items-center text-center">
                    {/* Icon */}
                    <div
                      className={`p-4 rounded-2xl bg-gradient-to-br ${skill.color} mb-4 shadow-lg group-hover:shadow-xl transition-all group-hover:scale-105`}
                    >
                      <skill.icon className="w-10 h-10 text-white" />
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl font-black text-white mb-2">
                      {skill.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-orange-200/80 leading-relaxed">
                      {skill.desc}
                    </p>

                    {/* Number badge */}
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold text-sm shadow-lg"
                    >
                      {index + 1}
                    </motion.div>
                  </div>

                  {/* Corner accent */}
                  <div className="absolute bottom-0 left-0 w-16 h-16 opacity-10">
                    <div
                      className={`w-full h-full rounded-tr-full bg-gradient-to-br ${skill.color}`}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SlideContainer>
  );
};
