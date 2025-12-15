import { SlideContainer } from "../components/SlideContainer";
import { AnimatedTitle } from "../components/AnimatedTitle";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  FileText,
  Palette,
  Code,
  TestTube,
  Rocket,
  Wrench,
  X,
  ChevronRight,
} from "lucide-react";

const stages = [
  {
    title: "Requirements",
    icon: FileText,
    color: "from-blue-400 to-cyan-500",
    description: "Understand what needs to be built",
    details: [
      "Gather user stories and requirements",
      "Define project scope and goals",
      "Create wireframes and mockups",
      "Plan features and functionality",
      "Identify constraints and limitations",
    ],
    imagePlaceholder: "Add requirements gathering screenshots",
  },
  {
    title: "Design",
    icon: Palette,
    color: "from-purple-400 to-pink-500",
    description: "Create the visual blueprint",
    details: [
      "Design UI/UX in Figma or similar tools",
      "Create design system & style guide",
      "Plan responsive layouts",
      "Consider accessibility (WCAG)",
      "Get stakeholder approval",
    ],
    imagePlaceholder: "Add design mockups/wireframes",
  },
  {
    title: "Development",
    icon: Code,
    color: "from-green-400 to-emerald-500",
    description: "Build the actual application",
    details: [
      "Set up development environment",
      "Write frontend & backend code",
      "Implement features iteratively",
      "Follow coding best practices",
      "Use version control (Git)",
    ],
    imagePlaceholder: "Add code editor screenshots",
  },
  {
    title: "Testing",
    icon: TestTube,
    color: "from-orange-400 to-red-500",
    description: "Ensure everything works correctly",
    details: [
      "Write unit & integration tests",
      "Perform manual QA testing",
      "Test edge cases and errors",
      "Check cross-browser compatibility",
      "Validate accessibility compliance",
    ],
    imagePlaceholder: "Add testing framework screenshots",
  },
  {
    title: "Deployment",
    icon: Rocket,
    color: "from-pink-400 to-rose-500",
    description: "Launch to production",
    details: [
      "Choose hosting platform (Vercel, AWS, etc.)",
      "Set up CI/CD pipelines",
      "Configure environment variables",
      "Monitor performance & errors",
      "Plan rollback strategy",
    ],
    imagePlaceholder: "Add deployment dashboard screenshots",
  },
  {
    title: "Maintenance",
    icon: Wrench,
    color: "from-indigo-400 to-purple-500",
    description: "Keep it running smoothly",
    details: [
      "Monitor application health",
      "Fix bugs and issues",
      "Update dependencies",
      "Optimize performance",
      "Plan future improvements",
    ],
    imagePlaceholder: "Add monitoring dashboard screenshots",
  },
];

export const WorkflowOverviewSlide = () => {
  const [selectedStage, setSelectedStage] = useState<number | null>(null);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedStage !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedStage]);

  return (
    <SlideContainer gradient="from-slate-950 via-gray-900 to-slate-950">
      <div className="container mx-auto px-6 max-w-7xl">
        <AnimatedTitle className="mb-12 text-center">
          Web Developer Workflow
        </AnimatedTitle>

        {/* Workflow path */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-30" />

          {/* Stages */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {stages.map((stage, index) => (
              <motion.div
                key={index}
                initial={{ y: 50, opacity: 0, scale: 0.8 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="relative z-10"
              >
                <button
                  onClick={() => setSelectedStage(index)}
                  className="w-full group cursor-pointer"
                >
                  <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 border border-white/10 hover:border-white/30 transition-all">
                    {/* Number badge */}
                    <div
                      className={`inline-flex w-12 h-12 rounded-full bg-gradient-to-br ${stage.color} items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg`}
                    >
                      <span className="text-white font-black text-xl">
                        {index + 1}
                      </span>
                    </div>

                    {/* Icon */}
                    <stage.icon className="w-10 h-10 text-gray-300 mx-auto mb-3" />

                    {/* Title */}
                    <h3 className="text-lg font-bold text-white mb-2">
                      {stage.title}
                    </h3>

                    {/* Short desc */}
                    <p className="text-sm text-gray-400 leading-tight">
                      {stage.description}
                    </p>

                    {/* Click indicator */}
                    <div className="mt-3 text-xs text-purple-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Click to explore →
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Modal Dialog */}
        <AnimatePresence>
          {selectedStage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
              onClick={() => setSelectedStage(null)}
            >
              <motion.div
                initial={{ scale: 0.9, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 50 }}
                transition={{ type: "spring", damping: 25 }}
                onClick={(e) => e.stopPropagation()}
                onWheel={(e) => e.stopPropagation()}
                className="relative bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl max-w-4xl w-full max-h-[85vh] overflow-hidden border-2 border-white/20 shadow-2xl flex flex-col"
              >
                {/* Close button */}
                <button
                  onClick={() => setSelectedStage(null)}
                  className="absolute top-6 right-6 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>

                {/* Content - scrollable */}
                <div className="overflow-y-auto flex-1 p-8 md:p-12">
                  {/* Header */}
                  <div className="flex items-start gap-6 mb-8">
                    {(() => {
                      const StageIcon = stages[selectedStage].icon;
                      return (
                        <>
                          <div
                            className={`flex-shrink-0 p-6 rounded-3xl bg-gradient-to-br ${stages[selectedStage].color} shadow-xl`}
                          >
                            <StageIcon className="w-12 h-12 text-white" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <span
                                className={`inline-flex w-10 h-10 rounded-full bg-gradient-to-br ${stages[selectedStage].color} items-center justify-center text-white font-black`}
                              >
                                {selectedStage + 1}
                              </span>
                              <h2 className="text-4xl md:text-5xl font-black text-white">
                                {stages[selectedStage].title}
                              </h2>
                            </div>
                            <p className="text-xl text-gray-300">
                              {stages[selectedStage].description}
                            </p>
                          </div>
                        </>
                      );
                    })()}
                  </div>

                  {/* Details list */}
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                      <ChevronRight className="w-6 h-6 text-purple-400" />
                      Key Activities
                    </h3>
                    <div className="space-y-4">
                      {stages[selectedStage].details.map((detail, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-start gap-4 bg-white/5 rounded-2xl p-4 border border-white/10"
                        >
                          <div
                            className={`flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br ${stages[selectedStage].color} flex items-center justify-center`}
                          >
                            <span className="text-white font-bold text-sm">
                              {idx + 1}
                            </span>
                          </div>
                          <p className="text-lg text-gray-200 pt-1">{detail}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between items-center mt-8 pt-6 border-t border-white/10">
                    <button
                      onClick={() =>
                        setSelectedStage(
                          selectedStage > 0
                            ? selectedStage - 1
                            : stages.length - 1
                        )
                      }
                      className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white font-medium"
                    >
                      ← Previous
                    </button>
                    <span className="text-gray-400">
                      {selectedStage + 1} of {stages.length}
                    </span>
                    <button
                      onClick={() =>
                        setSelectedStage(
                          selectedStage < stages.length - 1
                            ? selectedStage + 1
                            : 0
                        )
                      }
                      className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white font-medium"
                    >
                      Next →
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SlideContainer>
  );
};
