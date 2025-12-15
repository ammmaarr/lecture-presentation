import { SlideContainer } from "../components/SlideContainer";
import { motion } from "framer-motion";
import { TrendingUp, Globe, Rocket, Users, Layers, Zap, Sparkles } from "lucide-react";

export const WhyWebDevSlide = () => {
  const points = [
    {
      icon: Rocket,
      title: "Explosive Growth",
      desc: "Web apps dominating every industry",
      color: "from-orange-400 to-red-500",
      bgGlow: "group-hover:shadow-orange-500/50",
    },
    {
      icon: Globe,
      title: "Universal Presence",
      desc: "Every business, everywhere, online",
      color: "from-blue-400 to-cyan-500",
      bgGlow: "group-hover:shadow-blue-500/50",
    },
    {
      icon: Layers,
      title: "Critical Infrastructure",
      desc: "Backbone of modern software",
      color: "from-purple-400 to-pink-500",
      bgGlow: "group-hover:shadow-purple-500/50",
    },
    {
      icon: Users,
      title: "High Demand",
      desc: "Companies fighting for talent",
      color: "from-green-400 to-emerald-500",
      bgGlow: "group-hover:shadow-green-500/50",
    },
    {
      icon: Zap,
      title: "Versatile Skills",
      desc: "Mobile • Desktop • Cloud",
      color: "from-yellow-400 to-orange-500",
      bgGlow: "group-hover:shadow-yellow-500/50",
    },
  ];

  return (
    <SlideContainer gradient="from-slate-950 via-emerald-950 to-slate-950">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Hero Title Section */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-4 mb-6">
            <Sparkles className="w-12 h-12 text-emerald-400" />
            <h2 className="text-6xl md:text-8xl font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Why Web Dev Matters
            </h2>
            <Sparkles className="w-12 h-12 text-emerald-400" />
          </div>
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-block"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-cyan-400 blur-2xl opacity-50" />
              <div className="relative bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-8 py-4 rounded-full text-3xl font-bold">
                <TrendingUp className="inline w-8 h-8 mr-2" />
                2025 & Beyond
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ y: 100, opacity: 0, scale: 0.8 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                type: "spring",
                stiffness: 100,
              }}
              className="group"
            >
              <div
                className={`relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300 shadow-lg ${point.bgGlow} hover:shadow-2xl h-full`}
              >
                {/* Glow effect on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${point.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300`} />
                
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${point.color} mb-6 shadow-lg`}
                >
                  <point.icon className="w-10 h-10 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-3xl font-black text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-white group-hover:to-emerald-200 transition-all">
                  {point.title}
                </h3>
                <p className="text-lg text-emerald-100/70 leading-relaxed">
                  {point.desc}
                </p>

                {/* Animated corner accent */}
                <motion.div
                  initial={{ width: 0, height: 0 }}
                  whileInView={{ width: 40, height: 40 }}
                  transition={{ delay: index * 0.15 + 0.5 }}
                  className={`absolute top-0 right-0 rounded-bl-3xl rounded-tr-3xl bg-gradient-to-br ${point.color} opacity-20`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideContainer>
  );
};
