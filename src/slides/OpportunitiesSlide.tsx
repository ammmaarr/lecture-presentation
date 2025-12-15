import { SlideContainer } from "../components/SlideContainer";
import { motion } from "framer-motion";
import { Sparkles, Building, Globe, Users } from "lucide-react";

export const OpportunitiesSlide = () => {
  const opportunities = [
    {
      icon: Building,
      title: "Full-Time Jobs",
      desc: "Join companies & build their products",
      highlight: "Stable income, benefits, team collaboration",
    },
    {
      icon: Users,
      title: "Freelancing",
      desc: "Work with multiple clients on your terms",
      highlight: "Flexibility, variety, independence",
    },
    {
      icon: Sparkles,
      title: "Your Own Product",
      desc: "Build and launch your own SaaS or app",
      highlight: "Full creative control, potential for passive income",
    },
    {
      icon: Globe,
      title: "Remote Work",
      desc: "Work from anywhere in the world",
      highlight: "Companies hiring globally, location freedom",
    },
  ];

  return (
    <SlideContainer gradient="from-purple-950 via-fuchsia-900 to-purple-950">
      <div className="container mx-auto px-6 max-w-6xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          {/* Title */}
          <div>
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
              className="inline-block mb-6"
            >
              <div className="p-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-2xl">
                <Sparkles className="w-16 h-16 text-white" />
              </div>
            </motion.div>

            <h2 className="text-7xl md:text-8xl font-black bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent mb-6">
              Endless Opportunities
            </h2>
            <p className="text-3xl text-purple-200 font-light">
              Your skills open many doors
            </p>
          </div>

          {/* Opportunities Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {opportunities.map((opp, index) => (
              <motion.div
                key={index}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{
                  delay: 0.8 + index * 0.15,
                  type: "spring",
                  stiffness: 200,
                }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-purple-400/50 transition-all h-full text-left">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500">
                      <opp.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2">
                        {opp.title}
                      </h3>
                      <p className="text-lg text-purple-200/80 mb-3">
                        {opp.desc}
                      </p>
                      <div className="bg-white/10 rounded-lg px-4 py-2 border border-purple-400/30">
                        <p className="text-sm text-purple-300">
                          💡 {opp.highlight}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
          >
            <div className="inline-block bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl px-10 py-6 border-2 border-purple-400/30">
              <p className="text-purple-100 text-xl font-medium">
                <span className="font-bold text-white">The best part?</span> You can mix and match —
                <br />
                freelance while working full-time, build your product on the side
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

