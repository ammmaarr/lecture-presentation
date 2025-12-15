import { SlideContainer } from "../components/SlideContainer";
import { AnimatedTitle } from "../components/AnimatedTitle";
import { motion } from "framer-motion";
import {
  BookOpen,
  Heart,
  Code,
  Users,
  TestTube,
  Lightbulb,
} from "lucide-react";

export const JuniorDevsSlide = () => {
  const expectations = [
    {
      icon: BookOpen,
      title: "Solid Fundamentals",
      desc: "Deep understanding of your chosen stack",
      color: "from-blue-400 to-cyan-500",
    },
    {
      icon: Heart,
      title: "Eagerness to Learn",
      desc: "Curiosity and willingness to grow",
      color: "from-pink-400 to-rose-500",
    },
    {
      icon: Code,
      title: "Clean Code",
      desc: "Clarity and organization in your work",
      color: "from-purple-400 to-indigo-500",
    },
    {
      icon: Users,
      title: "Team Player",
      desc: "Strong communication & collaboration",
      color: "from-green-400 to-emerald-500",
    },
    {
      icon: TestTube,
      title: "Quality Mindset",
      desc: "Basic testing knowledge & best practices",
      color: "from-orange-400 to-red-500",
    },
    {
      icon: Lightbulb,
      title: "Problem Solver",
      desc: "Logical thinking & debugging skills",
      color: "from-yellow-400 to-amber-500",
    },
  ];

  return (
    <SlideContainer gradient="from-indigo-950 via-blue-900 to-indigo-950">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-6 mb-6">
            <AnimatedTitle>What Hiring Managers Want</AnimatedTitle>
          </div>
          <p className="text-2xl text-blue-200/70 font-light">
            From Junior Developers
          </p>
        </motion.div>

        {/* Expectations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {expectations.map((item, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0, scale: 0.9 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="group"
            >
              <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-indigo-400/50 transition-all h-full">
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity`}
                />

                {/* Content */}
                <div className="relative z-10 text-center">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                    className="mb-6"
                  >
                    <div
                      className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${item.color} shadow-lg group-hover:shadow-xl transition-shadow`}
                    >
                      <item.icon className="w-10 h-10 text-white" />
                    </div>
                  </motion.div>

                  {/* Number badge */}
                  <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500/20 to-blue-500/20 border border-indigo-400/30 flex items-center justify-center">
                    <span className="text-indigo-300 font-bold text-sm">
                      {index + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-lg text-blue-100/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideContainer>
  );
};
