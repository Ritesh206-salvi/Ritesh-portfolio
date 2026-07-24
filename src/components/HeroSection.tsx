import { useRef, useState } from 'react';
import FadeIn from './FadeIn';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);

  const toggleSound = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (isSoundEnabled) {
      video.muted = true;
      setIsSoundEnabled(false);
      return;
    }

    // Mobile browsers only allow unmuting when it happens directly from a user tap.
    video.muted = false;
    video.volume = 1;

    try {
      await video.play();
      setIsSoundEnabled(true);
    } catch {
      video.muted = true;
      setIsSoundEnabled(false);
    }
  };

  return (
    <section className="relative h-[100dvh] min-h-[100dvh] w-full overflow-hidden bg-black">
      <video
        ref={videoRef}
        autoPlay
        muted={!isSoundEnabled}
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover object-[center_16%]"
      >
        <source src="/final-hero-background.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.04),transparent_28%),linear-gradient(135deg,#050505_0%,rgba(12,12,12,0.12)_45%,rgba(17,19,24,0.08)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/24 via-black/8 to-black/8" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/18" />

      {!isSoundEnabled && (
        <div className="absolute inset-x-0 bottom-24 z-20 flex justify-center px-6 sm:bottom-28">
          <button
            type="button"
            onClick={toggleSound}
            aria-label="Tap to enable background video sound"
            className="min-h-11 rounded-full border border-white/40 bg-black/50 px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-lg backdrop-blur-md transition hover:scale-[1.03] hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
          >
            Tap to enable sound
          </button>
        </div>
      )}

      <div className="relative z-10 flex h-full flex-col">
        <FadeIn delay={0} y={-20} className="relative">
          <div className="flex items-center justify-between px-6 pt-6 md:px-10 md:pt-8">
            <ul className="flex items-center gap-5 sm:gap-8 md:gap-12">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-xs font-medium uppercase tracking-[0.2em] text-white/80 transition hover:text-white sm:text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md transition hover:scale-[1.03] hover:bg-white/20 sm:px-5 sm:py-2.5 sm:text-xs"
            >
              Email me
            </a>
          </div>
        </FadeIn>

        <div className="flex flex-1 items-center">
          <div className="w-full max-w-7xl px-6 md:px-10">
            <FadeIn delay={0.3} y={20}>
              <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.35em] text-white/60 sm:text-xs">
                Portfolio · 2026
              </p>
            </FadeIn>

            <FadeIn delay={0.5} y={40}>
              <h1
                className="font-black uppercase leading-[0.88] tracking-tight text-white"
                style={{ fontSize: 'clamp(3rem, 12vw, 10.5rem)' }}
              >
                Ritesh<br />Salvi
              </h1>
            </FadeIn>

            <FadeIn delay={0.85} y={20}>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base md:mt-7 md:text-lg">
                Third-year Information Technology student building MERN stack applications, API-driven products,
                and AI-assisted workflows. I focus on practical, clean solutions that solve real problems.
              </p>
            </FadeIn>
          </div>
        </div>

        <div className="flex items-end justify-between px-6 pb-7 sm:pb-10 md:px-10 md:pb-12">
          <FadeIn delay={1.1} y={20}>
            <a href="#about" aria-label="Scroll to next section" className="group flex flex-col items-center gap-3">
              <span className="text-[9px] font-medium uppercase tracking-[0.35em] text-white/70 transition group-hover:text-white sm:text-[10px]">
                Scroll
              </span>
              <div className="relative h-12 w-px overflow-hidden bg-white/20">
                <span
                  className="absolute inset-x-0 top-0 h-1/2 w-full bg-white"
                  style={{ animation: 'scrollLine 1.8s ease-in-out infinite' }}
                />
              </div>
            </a>
          </FadeIn>

          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={isSoundEnabled}
            aria-label={isSoundEnabled ? 'Mute background video' : 'Play background video sound'}
            className="rounded-full border border-white/25 bg-black/30 px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-white/90 backdrop-blur-md transition hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:px-4 sm:text-xs"
          >
            {isSoundEnabled ? 'Mute sound' : 'Sound off'}
          </button>

        </div>
      </div>

      <style>{`
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
