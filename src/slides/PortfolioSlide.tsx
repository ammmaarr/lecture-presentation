import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { BulletList } from '../components/BulletList';
import { FolderGit2 } from 'lucide-react';

export const PortfolioSlide = () => {
  const tips = [
    'Keep all your small projects organized',
    'Document them with clear README files',
    'Host code on GitHub with good commit history',
    'Deploy live demos (Vercel, Netlify, GitHub Pages)',
    'Include instructions on how to run locally',
    'Showcase which APIs and technologies used'
  ];

  return (
    <SlideContainer gradient="from-teal-950 via-cyan-900 to-teal-950">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center justify-center gap-6 mb-16">
          <FolderGit2 className="w-16 h-16 text-teal-400" />
          <AnimatedTitle>
            How to Build a Portfolio
          </AnimatedTitle>
        </div>
        
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
          <h3 className="text-4xl font-bold text-white mb-8 bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
            For Students
          </h3>
          <BulletList items={tips} variant="gradient" />
        </div>
      </div>
    </SlideContainer>
  );
};

