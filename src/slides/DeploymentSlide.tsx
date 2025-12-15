import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { BulletList } from '../components/BulletList';
import { Rocket } from 'lucide-react';

export const DeploymentSlide = () => {
  const steps = [
    'Cloud hosting (AWS, Vercel, Netlify)',
    'CI/CD pipelines (GitHub Actions, Jenkins)',
    'Environment variables & secrets',
    'Logging & monitoring (Sentry, DataDog)',
    'Performance optimization',
    'Continuous deployment strategies'
  ];

  return (
    <SlideContainer gradient="from-orange-950 via-amber-900 to-orange-950">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center justify-center gap-6 mb-16">
          <Rocket className="w-16 h-16 text-orange-400" />
          <AnimatedTitle>
            Stage 6: Deployment & Monitoring
          </AnimatedTitle>
        </div>
        
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
          <BulletList items={steps} variant="gradient" />
          
          <div className="mt-12 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-2xl p-8 border border-orange-500/30">
            <p className="text-white/60 text-xl text-center">
              [ADD DEPLOYMENT PIPELINE SCREENSHOT]
            </p>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
};

