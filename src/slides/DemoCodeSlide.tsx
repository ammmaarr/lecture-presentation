import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { Code2 } from 'lucide-react';

export const DemoCodeSlide = () => {
  return (
    <SlideContainer gradient="from-slate-950 via-zinc-900 to-slate-950">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex items-center justify-center gap-6 mb-16">
          <Code2 className="w-16 h-16 text-slate-400" />
          <AnimatedTitle>
            Demonstration / Starter Code
          </AnimatedTitle>
        </div>
        
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-12 border border-white/10">
          <div className="bg-slate-900/80 rounded-2xl p-8 border border-slate-700 font-mono">
            <p className="text-white/60 text-xl text-center mb-6">
              [SHOW MINIMAL EXAMPLE SKELETON]
            </p>
            <ul className="space-y-3 text-slate-300">
              <li>• Folder structure example</li>
              <li>• Sample fetch code</li>
              <li>• Component architecture</li>
              <li>• State management pattern</li>
            </ul>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
};

