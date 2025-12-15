import { SlideContainer } from "../components/SlideContainer";
import { AnimatedTitle } from "../components/AnimatedTitle";
import { motion } from "framer-motion";
import { Monitor, Database, Layers, Sparkles } from "lucide-react";

export const RolesOverviewSlide = () => {
  const roles = [
    {
      icon: Monitor,
      title: "Frontend Developer",
      desc: "User interfaces & client-side logic",
      gradient: "from-pink-400 to-rose-400",
      skills: ["React/Vue", "CSS/Tailwind", "UX Design"],
      focus: "What users see & interact with",
    },
    {
      icon: Database,
      title: "Backend Developer",
      desc: "Server, databases & APIs",
      gradient: "from-blue-400 to-cyan-400",
      skills: ["Node/Python", "Databases", "APIs"],
      focus: "Logic, data & infrastructure",
    },
    {
      icon: Layers,
      title: "Full-Stack Developer",
      desc: "Both frontend & backend",
      gradient: "from-purple-400 to-indigo-400",
      skills: ["All of the above", "DevOps", "Architecture"],
      focus: "End-to-end ownership",
    },
  ];

  return (
    <SlideContainer gradient="from-indigo-950 via-purple-900 to-indigo-950">
      <div className="container mx-auto px-6">
        <AnimatedTitle className="mb-16 text-center">
          Three Paths in Web Development
        </AnimatedTitle>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {roles.map((role, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.03 }}
              className="group"
            >
              <div className="relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all h-full">
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${role.gradient} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity`}
                />

                {/* Content */}
                <div className="relative z-10 flex flex-col items-center text-center h-full">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                    transition={{ duration: 0.5 }}
                    className={`inline-flex p-6 rounded-3xl bg-gradient-to-br ${role.gradient} mb-6 shadow-xl group-hover:shadow-2xl transition-shadow`}
                  >
                    <role.icon className="w-16 h-16 text-white" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-3xl font-bold text-white mb-3">
                    {role.title}
                  </h3>

                  {/* Description */}
                  <p className="text-lg text-purple-200/70 mb-6">{role.desc}</p>

                  {/* Focus area */}
                  <div className="mb-6">
                    <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
                      <Sparkles className="w-4 h-4 text-purple-300" />
                      <span className="text-sm text-purple-200 font-medium">
                        {role.focus}
                      </span>
                    </div>
                  </div>

                  {/* Key Skills */}
                  <div className="mt-auto w-full">
                    <div className="border-t border-white/10 pt-4">
                      <p className="text-xs text-purple-300 mb-3 uppercase tracking-wider font-semibold">
                        Key Skills
                      </p>
                      <div className="flex flex-wrap gap-2 justify-center">
                        {role.skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-white/10 text-white px-3 py-1 rounded-full border border-white/20"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Role indicator */}
                <div className="absolute top-4 right-4">
                  <div
                    className={`w-3 h-3 rounded-full bg-gradient-to-br ${role.gradient}`}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Visual connector showing the relationship */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
            <div className="flex items-center justify-center gap-8 flex-wrap">
              <div className="flex items-center gap-3">
                <Monitor className="w-6 h-6 text-pink-400" />
                <span className="text-white font-medium">Frontend</span>
              </div>
              <div className="text-purple-400 text-2xl">+</div>
              <div className="flex items-center gap-3">
                <Database className="w-6 h-6 text-blue-400" />
                <span className="text-white font-medium">Backend</span>
              </div>
              <div className="text-purple-400 text-2xl">=</div>
              <div className="flex items-center gap-3">
                <Layers className="w-6 h-6 text-purple-400" />
                <span className="text-white font-medium">Full-Stack</span>
              </div>
            </div>
            <p className="text-center text-purple-300/70 mt-4 text-sm">
              Choose your path based on your interests and strengths
            </p>
          </div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};
