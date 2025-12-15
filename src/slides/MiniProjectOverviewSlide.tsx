import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { GlassCard } from '../components/GlassCard';
import { Target, Code } from 'lucide-react';

export const MiniProjectOverviewSlide = () => {
  return (
    <SlideContainer gradient="from-indigo-950 via-blue-900 to-indigo-950">
      <div className="container mx-auto px-6 max-w-5xl">
        <AnimatedTitle className="mb-16 text-center">
          Mini-Project: Overview
        </AnimatedTitle>
        
        <div className="grid md:grid-cols-2 gap-8">
          <GlassCard>
            <div className="flex items-start gap-4">
              <Target className="w-10 h-10 text-indigo-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-3xl font-bold text-white mb-4">Goals</h3>
                <p className="text-xl text-white/80 leading-relaxed">
                  Consume a public CRUD API to build a small web application with full Create, Read, Update, and Delete functionality.
                </p>
              </div>
            </div>
          </GlassCard>
          
          <GlassCard>
            <div className="flex items-start gap-4">
              <Code className="w-10 h-10 text-blue-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-3xl font-bold text-white mb-4">Scope</h3>
                <p className="text-xl text-white/80 leading-relaxed">
                  Frontend-focused or full-stack, depending on API capabilities. Simple UI with all CRUD operations working.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </SlideContainer>
  );
};

