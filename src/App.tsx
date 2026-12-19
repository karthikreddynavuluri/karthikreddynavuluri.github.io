import React, { useEffect, useState } from 'react';
import { CHAPTERS } from './data/portfolioData';
import { Preloader } from './components/Preloader';
import { ChromeUI } from './components/ChromeUI';
import { HeroSection } from './components/HeroSection';
import { CelestialInterlude } from './components/CelestialInterlude';
import { StorySection } from './components/StorySection';
import { CitySection } from './components/CitySection';
import { RailwaySection } from './components/RailwaySection';
import { EducationSection } from './components/EducationSection';
import { SkillsSection } from './components/SkillsSection';
import { RedThreadTransition } from './components/RedThreadTransition';
import { ProjectsSection } from './components/ProjectsSection';
import { FinaleSection } from './components/FinaleSection';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [ready, setReady] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -35% 0px',
        threshold: [0.1, 0.25, 0.45, 0.65],
      }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#071122] text-white">
      <Preloader onComplete={() => setReady(true)} />
      <ChromeUI activeSection={activeSection} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <main>
        <HeroSection ready={ready} onOpenResume={() => setResumeOpen(true)} />
        <CelestialInterlude />
        <StorySection />
        <CitySection />
        <RailwaySection />
        <EducationSection />
        <SkillsSection />
        <RedThreadTransition />
        <ProjectsSection />
        <FinaleSection onOpenResume={() => setResumeOpen(true)} />
      </main>
    </div>
  );
}

export default App;
