import { SlideContainer } from '../components/SlideContainer';
import { AnimatedTitle } from '../components/AnimatedTitle';
import { AnimatedCard } from '../components/AnimatedCard';
import { GlassCard } from '../components/GlassCard';
import { Database } from 'lucide-react';

const apis = [
  {
    name: 'JSONPlaceholder',
    url: 'jsonplaceholder.typicode.com',
    desc: 'Fake REST API for testing and prototyping'
  },
  {
    name: 'ReqRes',
    url: 'reqres.in',
    desc: 'Test API with user data endpoints'
  },
  {
    name: 'DummyJSON',
    url: 'dummyjson.com',
    desc: 'Fake REST API with various resources'
  },
  {
    name: 'MockAPI',
    url: 'mockapi.io',
    desc: 'Create your own mock APIs'
  },
];

export const ExampleAPIsSlide = () => {
  return (
    <SlideContainer gradient="from-purple-950 via-fuchsia-900 to-purple-950">
      <div className="container mx-auto px-6">
        <AnimatedTitle className="mb-16 text-center">
          Example APIs (Candidates)
        </AnimatedTitle>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {apis.map((api, index) => (
            <AnimatedCard key={index} delay={index * 0.1}>
              <GlassCard className="h-full">
                <Database className="w-10 h-10 text-purple-400 mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">
                  {api.name}
                </h3>
                <p className="text-purple-300 mb-3 font-mono text-sm">
                  {api.url}
                </p>
                <p className="text-white/70">
                  {api.desc}
                </p>
              </GlassCard>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </SlideContainer>
  );
};

