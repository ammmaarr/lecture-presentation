import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { AnimatedCard } from '../components/AnimatedCard';
import { GlassCard } from '../components/GlassCard';
import { Zap, Server, FileCode, Settings, Cloud } from 'lucide-react';

const trends = [
  { icon: Zap, title: 'Component-Based UI', subtitle: 'React, Vue, Svelte' },
  { icon: Server, title: 'Hybrid Rendering', subtitle: 'Server Components, SSR' },
  { icon: FileCode, title: 'TypeScript Everywhere', subtitle: 'Strong typing & safety' },
  { icon: Settings, title: 'Automation & CI/CD', subtitle: 'Automated pipelines' },
  { icon: Cloud, title: 'DevOps-Aware Roles', subtitle: 'Cloud & infrastructure' },
];

export const CurrentTrendsSlide = () => {
  return (
    <SlideContainer gradient="from-cyan-950 via-blue-900 to-cyan-950">
      <div className="container mx-auto px-6">
        <AnimatedTitle className="mb-16 text-center">
          Current Trends in Web Dev
        </AnimatedTitle>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {trends.map((trend, index) => (
            <AnimatedCard key={index} delay={index * 0.1}>
              <GlassCard className="h-full text-center">
                <trend.icon className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">
                  {trend.title}
                </h3>
                <p className="text-lg text-cyan-300">
                  {trend.subtitle}
                </p>
              </GlassCard>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </SlideContainer>
  );
};

