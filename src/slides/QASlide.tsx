import { motion } from "framer-motion";
import { SlideContainer } from "../components/SlideContainer";
import { MessageCircle, HelpCircle } from "lucide-react";

export const QASlide = () => {
  return (
    <SlideContainer gradient="from-emerald-950 via-teal-900 to-emerald-950">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <div className="flex items-center justify-center gap-8">
            <HelpCircle className="w-20 h-20 text-emerald-400" />
            <MessageCircle className="w-20 h-20 text-teal-400" />
          </div>

          <h2 className="text-8xl md:text-9xl font-black text-white">
            Thank you for having me!
          </h2>

          <p className="text-3xl md:text-4xl text-emerald-200 max-w-3xl mx-auto leading-relaxed">
            Questions? Ideas for your projects? Let's discuss!
          </p>

          <div className="pt-8">
            <div className="inline-block bg-white/10 backdrop-blur-lg rounded-2xl px-8 py-6 border border-white/20">
              <p className="text-2xl text-white">
                Email me anytime at <br />
                <code>ammar.a.almahdy@gmail.com</code>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </SlideContainer>
  );
};
