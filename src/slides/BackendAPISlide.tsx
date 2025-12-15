import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { BulletList } from '../components/BulletList';
import { Server } from 'lucide-react';

export const BackendAPISlide = () => {
  const tasks = [
    'Designing API endpoints (RESTful)',
    'Data modeling & database schemas',
    'CRUD operations implementation',
    'Security & authentication (JWT, OAuth)',
    'Error handling & validation',
    'API documentation (Swagger/OpenAPI)'
  ];

  return (
    <SlideContainer gradient="from-blue-950 via-indigo-900 to-blue-950">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center justify-center gap-6 mb-16">
          <Server className="w-16 h-16 text-blue-400" />
          <AnimatedTitle>
            Stage 4: Backend + API Development
          </AnimatedTitle>
        </div>
        
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
          <BulletList items={tasks} variant="gradient" />
          
          <div className="mt-12 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-2xl p-8 border border-blue-500/30">
            <p className="text-white/60 text-xl text-center">
              [ADD API ENDPOINT EXAMPLES OR ARCHITECTURE DIAGRAM]
            </p>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
};

