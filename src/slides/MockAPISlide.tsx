import { SlideContainer } from "../components/SlideContainer";
import { AnimatedTitle } from "../components/AnimatedTitle";
import { motion } from "framer-motion";
import { Database, Globe, Zap, Copy } from "lucide-react";

export const MockAPISlide = () => {
  const apiUrl = "https://6934bd0c4090fe3bf0209c14.mockapi.io/todos";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(apiUrl);
  };

  return (
    <SlideContainer gradient="from-slate-950 via-blue-950 to-slate-950">
      <div className="container mx-auto px-6 max-w-6xl">
        <AnimatedTitle className="mb-16 text-center">
          Our Mock API
        </AnimatedTitle>

        {/* API URL Card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-blue-500/30">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                <Globe className="w-8 h-8 text-blue-400" />
                API Endpoint
              </h3>
              <button
                onClick={copyToClipboard}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
              >
                <Copy className="w-4 h-4 text-white" />
                <span className="text-white text-sm">Copy</span>
              </button>
            </div>
            <div className="bg-black/40 rounded-xl p-6 font-mono">
              <code className="text-2xl text-blue-300 break-all">{apiUrl}</code>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Database,
              title: "No Setup Required",
              desc: "Ready to use immediately",
              color: "from-blue-400 to-cyan-500",
            },
            {
              icon: Zap,
              title: "Full CRUD Support",
              desc: "GET, POST, PUT, DELETE",
              color: "from-purple-400 to-pink-500",
            },
            {
              icon: Globe,
              title: "JSON Responses",
              desc: "Clean, structured data",
              color: "from-green-400 to-emerald-500",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-blue-400/50 transition-all h-full">
                <div
                  className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} mb-4`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-lg text-blue-200/70">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SlideContainer>
  );
};
