import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { CHAPTERS, NAV_ITEMS } from '../data/portfolioData';

interface ChromeUIProps {
  activeSection: string;
}

export const ChromeUI: React.FC<ChromeUIProps> = ({ activeSection }) => {
  const [soundOn, setSoundOn] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const currentChapter =
    CHAPTERS.find((c) => c.id === activeSection) ?? CHAPTERS[0];

  const toggleSound = () => {
    try {
      if (!soundOn) {
        if (!audioCtxRef.current) {
          const AudioCtx =
            window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          const ctx = new AudioCtx();
          const master = ctx.createGain();
          master.gain.value = 0.0;
          master.connect(ctx.destination);

          // Gentle ethereal twilight pad chord (Fmaj9 airy resonance)
          const freqs = [174.61, 220.0, 261.63, 329.63, 392.0];
          freqs.forEach((f, idx) => {
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
            osc.frequency.value = f;
            g.gain.value = 0.015 / (idx + 1);
            osc.connect(g);
            g.connect(master);
            osc.start();
          });

          audioCtxRef.current = ctx;
          gainRef.current = master;
        }
        audioCtxRef.current.resume();
        gainRef.current?.gain.setTargetAtTime(0.6, audioCtxRef.current.currentTime, 0.6);
        setSoundOn(true);
      } else {
        if (audioCtxRef.current && gainRef.current) {
          gainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.35);
        }
        setSoundOn(false);
      }
    } catch {
      setSoundOn(false);
    }
  };

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Top Centered Floating Pill Navbar */}
      <header className="fixed top-4 right-0 left-0 z-50 flex justify-center px-4 sm:top-5">
        <nav
          aria-label="Primary"
          className="glass-pill-nav flex max-w-full items-center gap-1 overflow-x-auto rounded-full px-2 py-1.5 sm:gap-2 sm:px-3"
        >
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="mr-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 font-display text-[11px] font-semibold tracking-wider text-white transition hover:bg-white/25"
            aria-label="Back to top"
          >
            KR
          </button>

          {NAV_ITEMS.map((item) => {
            const isActive = item.sectionIds.includes(activeSection);
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href.slice(1));
                }}
                className={`relative shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] whitespace-nowrap uppercase transition-colors sm:px-3.5 sm:text-[10.5px] ${
                  isActive
                    ? 'bg-white/18 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-3 bottom-0 left-3 h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-[#ff6b86] to-transparent" />
                )}
              </a>
            );
          })}
        </nav>
      </header>

      {/* Bottom-Left Chapter Indicator */}
      <div className="pointer-events-none fixed bottom-5 left-5 z-40 hidden items-center gap-2.5 sm:flex">
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-[#081224]/55 text-[9px] font-medium tracking-wider text-white/90 backdrop-blur-md">
          {currentChapter.number}
        </span>
        <span className="text-[10px] font-medium tracking-[0.24em] text-white/85 uppercase text-shadow-soft">
          · {currentChapter.label}
        </span>
      </div>

      {/* Right-Edge Vertical Chapter Progress Dots */}
      <div
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 md:flex"
        aria-label="Chapter progress"
      >
        {CHAPTERS.map((ch) => {
          const isActive = ch.id === activeSection;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToSection(ch.id)}
              title={`${ch.number} · ${ch.label}`}
              aria-label={`Jump to ${ch.label}`}
              className="group relative flex h-3 w-3 items-center justify-center"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-2.5 w-2.5 bg-white shadow-[0_0_10px_rgba(255,107,134,0.95)] ring-2 ring-[#ff6b86]/60'
                    : 'h-1.5 w-1.5 bg-white/40 group-hover:h-2 group-hover:w-2 group-hover:bg-white/85'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Bottom-Right Subtle Sound Toggle */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundOn ? 'Mute ambient sound' : 'Play ambient twilight sound'}
        title={soundOn ? 'Mute ambient sound' : 'Ambient twilight sound'}
        className="fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full border border-white/20 bg-[#081224]/50 px-3 py-1.5 text-[10px] font-medium tracking-[0.18em] text-white/80 uppercase backdrop-blur-md transition hover:border-white/40 hover:bg-[#081224]/75 hover:text-white"
      >
        {soundOn ? <Volume2 className="h-3.5 w-3.5 text-[#ff8fa3]" /> : <VolumeX className="h-3.5 w-3.5" />}
        <span className="hidden sm:inline">{soundOn ? 'Sound On' : 'Sound'}</span>
      </button>
    </>
  );
};
