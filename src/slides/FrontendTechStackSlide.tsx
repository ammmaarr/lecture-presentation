import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { AnimatedCard } from '../components/AnimatedCard';
import { Code2 } from 'lucide-react';

const technologies = [
  { category: 'Languages', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript'] },
  { category: 'Frameworks', items: ['React', 'Vue', 'Angular', 'Svelte'] },
  { category: 'Build Tools', items: ['Vite', 'Webpack', 'ESBuild', 'Parcel'] },
  { category: 'State Management', items: ['Redux', 'Zustand', 'Jotai', 'Context'] },
  { category: 'Styling', items: ['Tailwind', 'CSS Modules', 'Styled Components', 'SASS'] },
  { category: 'Version Control', items: ['Git', 'GitHub', 'GitLab', 'Package Managers'] },
];

export const FrontendTechStackSlide = () => {
  return (
    <SlideContainer gradient="from-fuchsia-950 via-pink-900 to-fuchsia-950">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-center gap-6 mb-16">
          <Code2 className="w-16 h-16 text-fuchsia-400" />
          <AnimatedTitle>
            Common Frontend Tech Stack
          </AnimatedTitle>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {technologies.map((tech, index) => (
            <AnimatedCard key={index} delay={index * 0.1}>
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 h-full">
                <h3 className="text-2xl font-bold text-fuchsia-400 mb-4">
                  {tech.category}
                </h3>
                <ul className="space-y-2">
                  {tech.items.map((item, i) => (
                    <li key={i} className="text-lg text-white/80">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </SlideContainer>
  );
};

