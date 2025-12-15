import { SlideContainer } from "../components/SlideContainer";
import { AnimatedTitle } from "../components/AnimatedTitle";
import { AnimatedCard } from "../components/AnimatedCard";
import { GlassCard } from "../components/GlassCard";
import { IconBadge } from "../components/IconBadge";
import { Briefcase, Code, Rocket, MessageCircle } from "lucide-react";

const agendaItems = [
  {
    icon: Briefcase,
    title: "Industry & Roles Overview",
    color: "from-blue-400 to-cyan-400",
  },
  {
    icon: Code,
    title: "Web Dev Workflow",
    color: "from-purple-400 to-pink-400",
  },
  {
    icon: Rocket,
    title: "Mini-Project: Using a Public CRUD API",
    color: "from-orange-400 to-red-400",
  },
  {
    icon: MessageCircle,
    title: "Q&A & Advice",
    color: "from-green-400 to-emerald-400",
  },
];

export const AgendaSlide = () => {
  return (
    <SlideContainer gradient="from-slate-950 via-blue-950 to-slate-950">
      <div className="container mx-auto px-6">
        <AnimatedTitle className="mb-20 text-center">
          What We'll Cover
        </AnimatedTitle>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {agendaItems.map((item, index) => (
            <AnimatedCard key={index}>
              <GlassCard className="h-full">
                <IconBadge icon={item.icon} gradient={item.color} />
                <h3 className="text-2xl font-bold text-white mt-6">
                  {item.title}
                </h3>
              </GlassCard>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </SlideContainer>
  );
};
