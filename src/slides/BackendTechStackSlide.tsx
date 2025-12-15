import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { AnimatedCard } from '../components/AnimatedCard';
import { Server } from 'lucide-react';

const technologies = [
  { category: 'Languages', items: ['Node.js', 'Python', 'Java', 'Go'] },
  { category: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL'] },
  { category: 'APIs', items: ['REST', 'GraphQL', 'gRPC', 'WebSocket'] },
  { category: 'Cloud & Hosting', items: ['AWS', 'Azure', 'GCP', 'Vercel'] },
  { category: 'Testing', items: ['Jest', 'Pytest', 'Postman', 'Supertest'] },
  { category: 'Deployment', items: ['Docker', 'Kubernetes', 'CI/CD', 'Nginx'] },
];

export const BackendTechStackSlide = () => {
  return (
    <SlideContainer gradient="from-cyan-950 via-blue-900 to-cyan-950">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-center gap-6 mb-16">
          <Server className="w-16 h-16 text-cyan-400" />
          <AnimatedTitle>
            Common Backend Tech Stack
          </AnimatedTitle>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {technologies.map((tech, index) => (
            <AnimatedCard key={index} delay={index * 0.1}>
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 h-full">
                <h3 className="text-2xl font-bold text-cyan-400 mb-4">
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

