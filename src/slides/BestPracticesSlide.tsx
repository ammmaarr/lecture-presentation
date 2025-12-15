import { SlideContainer } from "../components/SlideContainer";
import { motion } from "framer-motion";
import { Heart, Map, Zap, Sparkles } from "lucide-react";

export const BestPracticesSlide = () => {
  const principles = [
    {
      icon: Heart,
      title: "Create Beauty",
      desc: "Web development is an art form. Build experiences that delight users.",
      color: "from-pink-400 to-rose-500",
    },
    {
      icon: Map,
      title: "Process Over Perfection",
      desc: "The plan and process matter most. Execution improves with time and practice.",
      color: "from-blue-400 to-cyan-500",
    },
    {
      icon: Zap,
      title: "Embrace Change",
      desc: "New tech drops daily. Your superpower? Adapting quickly and learning continuously.",
      color: "from-amber-400 to-orange-500",
    },
  ];

  return (
    <SlideContainer gradient="from-slate-950 via-purple-900 to-slate-950">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <Sparkles className="w-12 h-12 text-purple-400" />
            <h2 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Never Forget
            </h2>
            <Sparkles className="w-12 h-12 text-purple-400" />
          </div>
          <p className="text-2xl text-purple-200/70 font-light">
            The principles that matter most
          </p>
        </motion.div>

        {/* Principles */}
        <div className="space-y-8">
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ x: index % 2 === 0 ? -100 : 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ scale: 1.02, x: 10 }}
            >
              <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 md:p-10 border border-white/10 hover:border-white/30 transition-all overflow-hidden group">
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${principle.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                />

                {/* Content */}
                <div className="relative z-10 flex items-start gap-6">
                  {/* Icon */}
                  <div
                    className={`flex-shrink-0 p-5 rounded-2xl bg-gradient-to-br ${principle.color} shadow-xl group-hover:scale-110 transition-transform`}
                  >
                    <principle.icon className="w-10 h-10 text-white" />
                  </div>

                  {/* Text */}
                  <div className="flex-1">
                    <h3 className="text-3xl md:text-4xl font-black text-white mb-4">
                      {principle.title}
                    </h3>
                    <p className="text-xl md:text-2xl text-purple-100/80 leading-relaxed">
                      {principle.desc}
                    </p>
                  </div>

                  {/* Number */}
                  <div className="hidden md:block text-8xl font-black text-white/5">
                    {index + 1}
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
