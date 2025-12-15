import { SlideContainer } from "../components/SlideContainer";
import { motion } from "framer-motion";
import { Rocket, CheckSquare } from "lucide-react";

export const MiniProjectIntroSlide = () => {
  return (
    <SlideContainer gradient="from-indigo-950 via-purple-900 to-pink-950">
      <div className="container mx-auto px-6 text-center max-w-6xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          {/* Icon */}
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="inline-block"
          >
            <div className="p-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-2xl">
              <Rocket className="w-20 h-20 text-white" />
            </div>
          </motion.div>

          {/* Title */}
          <div>
            <h2 className="text-7xl md:text-9xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent mb-8">
              Let's Build!
            </h2>
            <p className="text-4xl md:text-5xl text-purple-200 font-light mb-4">
              A Real Todo App
            </p>
            <p className="text-2xl text-purple-300/70">
              Using a Mock API for CRUD Operations
            </p>
          </div>

          {/* Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { label: "CREATE", icon: "✨" },
              { label: "READ", icon: "👀" },
              { label: "UPDATE", icon: "✏️" },
              { label: "DELETE", icon: "🗑️" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
                whileHover={{ scale: 1.1, y: -5 }}
              >
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:border-purple-400/50 transition-all">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <p className="text-xl font-bold text-white">{item.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-xl rounded-full px-8 py-4 border border-white/20">
              <CheckSquare className="w-6 h-6 text-purple-400" />
              <p className="text-purple-200 font-medium text-lg">
                Hands-on practice with real API integration
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};
