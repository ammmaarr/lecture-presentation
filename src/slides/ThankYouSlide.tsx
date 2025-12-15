import { motion } from 'framer-motion';
import { SlideContainer } from '../components/SlideContainer';
import { Mail, Github, Linkedin, Heart } from 'lucide-react';

export const ThankYouSlide = () => {
  return (
    <SlideContainer gradient="from-pink-950 via-purple-900 to-indigo-950">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart className="w-20 h-20 text-pink-400 mx-auto fill-pink-400" />
          </motion.div>
          
          <h2 className="text-8xl md:text-9xl font-black bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Thank You!
          </h2>
          
          <p className="text-3xl md:text-4xl text-purple-200 max-w-3xl mx-auto">
            Keep building, keep learning, and don't be afraid to ask questions.
          </p>
          
          <div className="pt-12 space-y-6">
            <div className="inline-block bg-white/10 backdrop-blur-lg rounded-2xl px-10 py-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 justify-center text-xl text-purple-200">
                  <Mail className="w-6 h-6" />
                  <span>[your.email@example.com]</span>
                </div>
                <div className="flex items-center gap-4 justify-center text-xl text-purple-200">
                  <Github className="w-6 h-6" />
                  <span>[github.com/yourusername]</span>
                </div>
                <div className="flex items-center gap-4 justify-center text-xl text-purple-200">
                  <Linkedin className="w-6 h-6" />
                  <span>[linkedin.com/in/yourprofile]</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};

