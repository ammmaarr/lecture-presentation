import { SlideContainer } from "../components/SlideContainer";
import { AnimatedTitle } from "../components/AnimatedTitle";
import { motion } from "framer-motion";
import { Database, Server, Lock, Code, Boxes, Shield } from "lucide-react";

export const BackendDeveloperSlide = () => {
  const responsibilities = [
    {
      icon: Code,
      title: "Business Logic",
      desc: "Core application architecture & workflows",
      color: "from-blue-400 to-cyan-500",
    },
    {
      icon: Database,
      title: "Data Modeling",
      desc: "Database design & optimization",
      color: "from-indigo-400 to-blue-500",
    },
    {
      icon: Lock,
      title: "Authentication",
      desc: "User identity & authorization systems",
      color: "from-purple-400 to-indigo-500",
    },
    {
      icon: Server,
      title: "API Development",
      desc: "RESTful APIs & GraphQL endpoints",
      color: "from-cyan-400 to-teal-500",
    },
    {
      icon: Boxes,
      title: "Scalability",
      desc: "Infrastructure that grows with demand",
      color: "from-emerald-400 to-green-500",
    },
    {
      icon: Shield,
      title: "Security & Validation",
      desc: "Protect data & ensure integrity",
      color: "from-blue-500 to-purple-500",
    },
  ];

  return (
    <SlideContainer gradient="from-blue-950 via-indigo-900 to-blue-950">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-center gap-6 mb-20">
          <AnimatedTitle>Backend Developer</AnimatedTitle>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {responsibilities.map((item, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="group"
            >
              <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-blue-400/50 transition-all h-full">
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity`}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${item.color} mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all`}
                  >
                    <item.icon className="w-8 h-8 text-white" />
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

                {/* Number badge */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-400/30 flex items-center justify-center">
                  <span className="text-blue-300 font-bold text-sm">
                    {index + 1}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech stack badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-blue-300/60 text-sm uppercase tracking-wider mb-4 font-semibold">
            Common Technologies
          </p>
          <div className="flex gap-3 flex-wrap justify-center max-w-3xl mx-auto">
            {[
              "Node.js",
              "Python",
              "PostgreSQL",
              "MongoDB",
              "REST",
              "GraphQL",
              "Docker",
            ].map((tech, idx) => (
              <motion.span
                key={tech}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.9 + idx * 0.05 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-lg hover:shadow-xl transition-shadow"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Bottom insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl rounded-full px-6 py-3 border border-white/10">
            <Server className="w-5 h-5 text-blue-400" />
            <p className="text-blue-200 font-medium">
              The invisible powerhouse that makes everything work
            </p>
          </div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};
