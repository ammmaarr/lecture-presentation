import { useEffect, useState, useRef } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { OpeningQuoteSlide } from "./slides/OpeningQuoteSlide";
import { ModernQuoteSlide } from "./slides/ModernQuoteSlide";
import { TitleSlide } from "./slides/TitleSlide";
import { AgendaSlide } from "./slides/AgendaSlide";
import { AboutSpeakerSlide } from "./slides/AboutSpeakerSlide";
import { WhyWebDevSlide } from "./slides/WhyWebDevSlide";
import { WhatEmployersLookForSlide } from "./slides/WhatEmployersLookForSlide";
import { RolesOverviewSlide } from "./slides/RolesOverviewSlide";
import { FrontendDeveloperSlide } from "./slides/FrontendDeveloperSlide";
import { BackendDeveloperSlide } from "./slides/BackendDeveloperSlide";
import { FullStackSlide } from "./slides/FullStackSlide";
import { ProjectTypesSlide } from "./slides/ProjectTypesSlide";
import { OpportunitiesSlide } from "./slides/OpportunitiesSlide";
import { WorkflowOverviewSlide } from "./slides/WorkflowOverviewSlide";
import { PauseSlide } from "./slides/PauseSlide";
import { MiniProjectIntroSlide } from "./slides/MiniProjectIntroSlide";
import { MockAPISlide } from "./slides/MockAPISlide";
import { CRUDOperationsSlide } from "./slides/CRUDOperationsSlide";
import { BuildingTogetherSlide } from "./slides/BuildingTogetherSlide";
import { BestPracticesSlide } from "./slides/BestPracticesSlide";
import { JuniorDevsSlide } from "./slides/JuniorDevsSlide";
import { ResourcesSlide } from "./slides/ResourcesSlide";
import { QASlide } from "./slides/QASlide";

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const isScrollingRef = useRef(false);
  const totalSlides = 23;

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      // Prevent multiple scroll events - strict one slide at a time
      if (isScrollingRef.current) return;

      // Lock immediately
      isScrollingRef.current = true;

      // Detect scroll direction (ignore magnitude/delta)
      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      if (scrollingDown) {
        // Scroll down exactly one slide
        setCurrentSlide((prev) => {
          if (prev < totalSlides - 1) {
            return prev + 1;
          }
          return prev;
        });
      } else if (scrollingUp) {
        // Scroll up exactly one slide
        setCurrentSlide((prev) => {
          if (prev > 0) {
            return prev - 1;
          }
          return prev;
        });
      }

      // Unlock after delay
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 1000);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        setCurrentSlide((prev) => Math.max(prev - 1, 0));
      }
    };

    globalThis.addEventListener("wheel", handleWheel, { passive: false });
    globalThis.addEventListener("keydown", handleKeyDown);

    return () => {
      globalThis.removeEventListener("wheel", handleWheel);
      globalThis.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    if (sections[currentSlide]) {
      sections[currentSlide].scrollIntoView({ behavior: "smooth" });
    }
  }, [currentSlide]);

  const nextSlide = () =>
    setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
  const prevSlide = () => setCurrentSlide((prev) => Math.max(prev - 1, 0));

  return (
    <div className="relative">
      <OpeningQuoteSlide />
      <ModernQuoteSlide />
      <TitleSlide />
      <AgendaSlide />
      <AboutSpeakerSlide />
      <WhyWebDevSlide />
      <WhatEmployersLookForSlide />
      <RolesOverviewSlide />
      <FrontendDeveloperSlide />
      <BackendDeveloperSlide />
      <FullStackSlide />
      <ProjectTypesSlide />
      <OpportunitiesSlide />
      <WorkflowOverviewSlide />
      <PauseSlide />
      <MiniProjectIntroSlide />
      <MockAPISlide />
      <CRUDOperationsSlide />
      <BuildingTogetherSlide />
      <BestPracticesSlide />
      <JuniorDevsSlide />
      <ResourcesSlide />
      <QASlide />

      {/* Navigation Controls */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-2 z-50">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="p-3 bg-white/10 backdrop-blur-lg rounded-full border border-white/20 text-white hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          aria-label="Previous slide"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
          className="p-3 bg-white/10 backdrop-blur-lg rounded-full border border-white/20 text-white hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          aria-label="Next slide"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
      </div>

      {/* Slide Counter */}
      <div className="fixed bottom-8 left-8 z-50">
        <div className="px-6 py-3 bg-white/10 backdrop-blur-lg rounded-full border border-white/20 text-white font-medium">
          {currentSlide + 1} / {totalSlides}
        </div>
      </div>
    </div>
  );
}

export default App;
