import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { AnimatedCard } from '../components/AnimatedCard';
import { GlassCard } from '../components/GlassCard';

const steps = [
  '1. Scaffold project structure',
  '2. Connect to API — GET and display list',
  '3. Add ability to CREATE (POST)',
  '4. Add ability to UPDATE (PUT/PATCH)',
  '5. Add ability to DELETE',
  '6. Bonus: UI enhancements (forms, validation, loading states)',
];

export const StepByStepSlide = () => {
  return (
    <SlideContainer gradient="from-amber-950 via-orange-900 to-amber-950">
      <div className="container mx-auto px-6">
        <AnimatedTitle className="mb-16 text-center">
          Mini-Project: Step-by-Step Plan
        </AnimatedTitle>
        
        <div className="max-w-4xl mx-auto space-y-4">
          {steps.map((step, index) => (
            <AnimatedCard key={index} delay={index * 0.1}>
              <GlassCard>
                <p className="text-2xl text-white font-medium">
                  {step}
                </p>
              </GlassCard>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </SlideContainer>
  );
};

