import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { AnimatedCard } from '../components/AnimatedCard';
import { GlassCard } from '../components/GlassCard';

const stack = [
  { label: 'Frontend', tech: 'React (or vanilla JS)' },
  { label: 'Backend', tech: 'Express.js (if needed)' },
  { label: 'HTTP', tech: 'fetch / axios' },
  { label: 'State', tech: 'useState / useReducer' },
  { label: 'Styling', tech: 'Tailwind / CSS' },
];

export const TechStackSlide = () => {
  return (
    <SlideContainer gradient="from-rose-950 via-pink-900 to-rose-950">
      <div className="container mx-auto px-6">
        <AnimatedTitle className="mb-16 text-center">
          Mini-Project Tech Stack
        </AnimatedTitle>
        
        <div className="max-w-4xl mx-auto space-y-4">
          {stack.map((item, index) => (
            <AnimatedCard key={index} delay={index * 0.1}>
              <GlassCard>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-rose-400">
                    {item.label}
                  </span>
                  <span className="text-2xl text-white">
                    {item.tech}
                  </span>
                </div>
              </GlassCard>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </SlideContainer>
  );
};

