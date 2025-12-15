import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { BulletList } from '../components/BulletList';
import { FileText, Figma } from 'lucide-react';

export const RequirementsDesignSlide = () => {
  const activities = [
    'Gathering requirements & user stories',
    'Creating wireframes & mockups (Figma, Sketch)',
    'Designing design systems & component libraries',
    'Accessibility considerations (WCAG)',
    'UX research & user testing'
  ];

  return (
    <SlideContainer gradient="from-violet-950 via-purple-900 to-violet-950">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center justify-center gap-6 mb-16">
          <FileText className="w-16 h-16 text-violet-400" />
          <AnimatedTitle>
            Stage 1: Requirements & Design
          </AnimatedTitle>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/10">
            <BulletList items={activities} variant="gradient" />
          </div>
          
          <div className="bg-gradient-to-br from-violet-500/10 to-purple-500/10 backdrop-blur-xl rounded-3xl p-10 border-2 border-violet-500/30 flex flex-col items-center justify-center gap-6">
            <Figma className="w-20 h-20 text-violet-400" />
            <p className="text-white/60 text-xl text-center">
              [ADD DESIGN MOCKUPS / WIREFRAMES]
            </p>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
};

