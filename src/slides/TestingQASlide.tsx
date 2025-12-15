import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { BulletList } from '../components/BulletList';
import { CheckCircle2 } from 'lucide-react';

export const TestingQASlide = () => {
  const activities = [
    'Unit tests for individual functions',
    'Integration tests for API endpoints',
    'Frontend component testing',
    'End-to-end (E2E) testing',
    'Manual QA & edge case testing',
    'Performance & accessibility testing'
  ];

  return (
    <SlideContainer gradient="from-green-950 via-emerald-900 to-green-950">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center justify-center gap-6 mb-16">
          <CheckCircle2 className="w-16 h-16 text-green-400" />
          <AnimatedTitle>
            Stage 5: Testing & QA
          </AnimatedTitle>
        </div>
        
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
          <BulletList items={activities} variant="gradient" />
        </div>
      </div>
    </SlideContainer>
  );
};

