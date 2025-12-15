import { SlideContainer } from "../components/SlideContainer";
import { AnimatedTitle } from "../components/AnimatedTitle";
import { motion } from "framer-motion";
import {
  Briefcase,
  LayoutDashboard,
  Rocket,
  ShoppingCart,
  Cloud,
  Activity,
} from "lucide-react";

export const ProjectTypesSlide = () => {
  const projectTypes = [
    {
      icon: Briefcase,
      title: "Freelance Projects",
      desc: "Build custom solutions for clients",
      examples: ["Portfolio sites", "Business websites", "Custom tools"],
      color: "from-blue-400 to-cyan-500",
    },
    {
      icon: LayoutDashboard,
      title: "Dashboards",
      desc: "Data visualization & management",
      examples: ["Admin panels", "Analytics", "CRM systems"],
      color: "from-purple-400 to-indigo-500",
    },
    {
      icon: Rocket,
      title: "Landing Pages",
      desc: "High-converting marketing pages",
      examples: ["Product launches", "Lead generation", "Event pages"],
      color: "from-pink-400 to-rose-500",
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce",
      desc: "Online stores & marketplaces",
      examples: ["Product catalogs", "Checkout flows", "Payment systems"],
      color: "from-orange-400 to-red-500",
    },
    {
      icon: Cloud,
      title: "SaaS Platforms",
      desc: "Software as a Service applications",
      examples: ["Subscription apps", "Productivity tools", "Collaboration"],
      color: "from-emerald-400 to-teal-500",
    },
    {
      icon: Activity,
      title: "Live Feeds & Timelines",
      desc: "Real-time data & social features",
      examples: ["News feeds", "Chat apps", "Notifications"],
      color: "from-yellow-400 to-amber-500",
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
          <AnimatedTitle className="mb-4">What You'll Build</AnimatedTitle>
          <p className="text-2xl text-indigo-200/70 font-light">
            The types of projects web developers work on
          </p>
        </motion.div>

        {/* Project Types Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectTypes.slice(0, 6).map((project, index) => (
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
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity`}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${project.color} mb-6 shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all`}
                  >
                    <project.icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-lg text-indigo-200/70 mb-4">
                    {project.desc}
                  </p>

                  {/* Examples */}
                  <div className="space-y-2">
                    {project.examples.map((example, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-sm text-white/60"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400" />
                        <span>{example}</span>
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
