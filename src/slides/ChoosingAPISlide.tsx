import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { BulletList } from '../components/BulletList';
import { Search } from 'lucide-react';

export const ChoosingAPISlide = () => {
  const criteria = [
    'Free to use, no authentication required (or easy signup)',
    'Supports GET, POST, PUT/PATCH, DELETE operations',
    'Returns JSON responses',
    'CORS-enabled or proxy available',
    'Good documentation',
    'Reliable uptime'
  ];

  return (
    <SlideContainer gradient="from-teal-950 via-cyan-900 to-teal-950">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center justify-center gap-6 mb-16">
          <Search className="w-16 h-16 text-teal-400" />
          <AnimatedTitle>
            Choosing a Public CRUD API
          </AnimatedTitle>
        </div>
        
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
          <h3 className="text-4xl font-bold text-white mb-8 bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
            Selection Criteria
          </h3>
          <BulletList items={criteria} variant="gradient" />
        </div>
      </div>
    </SlideContainer>
  );
};

