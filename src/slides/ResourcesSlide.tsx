import { SlideContainer } from "../components/SlideContainer";
import { AnimatedTitle } from "../components/AnimatedTitle";
import { motion } from "framer-motion";
import { Search, Youtube, Sparkles, Code, Zap } from "lucide-react";

export const ResourcesSlide = () => {
  const resources = [
    {
      icon: Search,
      title: "Master Google",
      desc: "Your first superpower: knowing what to search",
      tips: [
        "'How do I center a div in CSS?'",
        "'What are some award winning websites?'",
        "'What is the best js framework to use for a small todo app?'",
      ],
      color: "from-blue-400 to-cyan-500",
    },
    {
      icon: Sparkles,
      title: "AI as Your Pair Programmer",
      desc: "ChatGPT, Claude, GitHub Copilot — use them wisely",
      tips: [
        "Understand the code, don't just copy",
        "Ask 'why' and 'how'",
        "Use AI to learn, not to shortcut learning",
      ],
      color: "from-purple-400 to-pink-500",
    },
    {
      icon: Youtube,
      title: "YouTube",
      desc: "Everything is there, and it's free.",
      tips: ["CSS challenges", "Web Dev Simplified", "Fireship"],
      color: "from-red-400 to-orange-500",
    },
    {
      icon: Code,
      title: "Practice Platforms",
      desc: "Solve problems, build muscle memory",
      tips: [
        "LeetCode for algorithms",
        "Frontend Mentor for UI",
        "Codewars for fun challenges",
      ],
      color: "from-green-400 to-emerald-500",
    },
  ];

  return (
    <SlideContainer gradient="from-slate-950 via-indigo-950 to-slate-950">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <AnimatedTitle>How to Keep Learning</AnimatedTitle>
          </div>
          <p className="text-2xl text-indigo-200/70 font-light">
            Modern tools for modern developers
          </p>
        </motion.div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-12">
          {resources.map((resource, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-indigo-400/50 transition-all h-full">
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${resource.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity`}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon & Title */}
                  <div className="flex items-start gap-4 mb-6">
                    <div
                      className={`flex-shrink-0 p-4 rounded-2xl bg-gradient-to-br ${resource.color} shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all`}
                    >
                      <resource.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {resource.title}
                      </h3>
                      <p className="text-lg text-indigo-200/70">
                        {resource.desc}
                      </p>
                    </div>
                  </div>

                  {/* Tips */}
                  <div className="space-y-3 ml-2">
                    {resource.tips.map((tip, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <Zap className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-1" />
                        <p className="text-base text-white/80">{tip}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideContainer>
  );
};
