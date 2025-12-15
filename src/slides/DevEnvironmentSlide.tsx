import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { BulletList } from '../components/BulletList';
import { Settings, GitBranch } from 'lucide-react';

export const DevEnvironmentSlide = () => {
  const setup = [
    'Version control setup (Git & GitHub)',
    'Package managers (npm, pnpm, yarn)',
    'Project structure & folder organization',
    'Development vs Production environments',
    'Configuration files & environment variables'
  ];

  return (
    <SlideContainer gradient="from-emerald-950 via-green-900 to-emerald-950">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center justify-center gap-6 mb-16">
          <Settings className="w-16 h-16 text-emerald-400" />
          <AnimatedTitle>
            Stage 2: Dev Environment Setup
          </AnimatedTitle>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-10 border border-white/10">
            <BulletList items={setup} variant="gradient" />
          </div>
          
          <div className="bg-gradient-to-br from-emerald-500/10 to-green-500/10 backdrop-blur-xl rounded-3xl p-10 border-2 border-emerald-500/30 flex flex-col items-center justify-center gap-6">
            <GitBranch className="w-20 h-20 text-emerald-400" />
            <p className="text-white/60 text-xl text-center">
              [ADD SCREENSHOT OF YOUR DEV SETUP]
            </p>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
};

