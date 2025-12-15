import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { BulletList } from '../components/BulletList';
import { Code2 } from 'lucide-react';

export const FrontendImplementationSlide = () => {
  const tasks = [
    'Component-driven UI development',
    'Routing & navigation',
    'Data fetching from APIs',
    'Handling loading & error states',
    'State management implementation',
    'Styling & responsive layout'
  ];

  return (
    <SlideContainer gradient="from-pink-950 via-rose-900 to-pink-950">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center justify-center gap-6 mb-16">
          <Code2 className="w-16 h-16 text-pink-400" />
          <AnimatedTitle>
            Stage 3: Frontend Implementation
          </AnimatedTitle>
        </div>
        
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
          <BulletList items={tasks} variant="gradient" />
          
          <div className="mt-12 bg-gradient-to-br from-pink-500/10 to-rose-500/10 rounded-2xl p-8 border border-pink-500/30">
            <p className="text-white/60 text-xl text-center">
              [ADD CODE SNIPPET OR UI IMPLEMENTATION EXAMPLE]
            </p>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
};

