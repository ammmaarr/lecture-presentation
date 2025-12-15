import { SlideContainer } from "../components/SlideContainer";
import { motion } from "framer-motion";
import { Code2, Sparkles, Users } from "lucide-react";

export const BuildingTogetherSlide = () => {
  const steps = [
    "Set up React project",
    "Create Todo component",
    "Fetch todos from API",
    "Add create functionality",
    "Implement update/delete",
    "Style & polish",
  ];

  return (
    <SlideContainer gradient="from-emerald-950 via-teal-900 to-emerald-950">
      <div className="container mx-auto px-6 max-w-6xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          {/* Icon */}
          <div className="flex items-center justify-center gap-6">
            <Users className="w-16 h-16 text-emerald-400" />
            <Code2 className="w-20 h-20 text-teal-400" />
            <Sparkles className="w-16 h-16 text-emerald-400" />
          </div>

          {/* Title */}
          <div>
            <h2 className="text-7xl md:text-8xl py-2 font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent mb-6">
              Let's Code Together!
            </h2>
            <p className="text-3xl text-emerald-200 font-light py-2">
              Follow along as we build our Todo app
            </p>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
              >
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-emerald-400/50 transition-all">
                  <div className="text-5xl font-black text-white/20 mb-2">
                    {index + 1}
                  </div>
                  <p className="text-lg font-semibold text-white">{step}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full px-10 py-5 shadow-2xl">
              <p className="text-white font-bold text-2xl">
                We will share the code with you after the lab. <br /> Let's
                focus on the process.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};
