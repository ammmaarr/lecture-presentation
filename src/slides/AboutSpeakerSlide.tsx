import { AnimatedTitle } from "../components/AnimatedTitle";
import { SlideContainer } from "../components/SlideContainer";

export const AboutSpeakerSlide = () => {
  return (
    <SlideContainer gradient="from-black via-gray-900 to-black">
      <div className="container flex flex-col gap-10 items-center justify-center mx-auto max-w-6xl max-h-[800px]">
        <AnimatedTitle className="text-center">Who Am I?</AnimatedTitle>
        <div className="aspect-square h-full rounded-3xl overflow-hidden flex items-center justify-center">
          <img
            src="/qr.jpeg"
            alt="Your Name"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </SlideContainer>
  );
};
