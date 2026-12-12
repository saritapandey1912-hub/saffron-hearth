import { useEffect, useRef, useState } from 'react';
import { ArrowDown, Calendar, Sparkles } from 'lucide-react';
import { MEDIA } from '../media';
import { RESTAURANT_INFO } from '../data/dishes';
import HeroThreeStage from './HeroThreeStage';

function getIsPortraitMobile() {
  if (typeof window === 'undefined') return false;
  return (
    window.innerWidth < 768 ||
    (window.innerHeight > window.innerWidth && window.innerWidth <= 1024)
  );
}

export default function HeroSection({ onScrollTo }) {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const [isMobilePortrait, setIsMobilePortrait] = useState(getIsPortraitMobile);

  useEffect(() => {
    const onResize = () => setIsMobilePortrait(getIsPortraitMobile());
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, []);

  const heroMedia = isMobilePortrait ? MEDIA.videos.heroMobile : MEDIA.videos.heroDesktop;

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      video.pause();
      return;
    }

    video.load();
    video.play().catch(() => {});

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.35] }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [heroMedia.mp4]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
        background: '#090706',
      }}
    >
      {/* Responsive looping hero video: 9:16 portrait on mobile, 16:9 widescreen on desktop */}
      <video
        key={isMobilePortrait ? 'hero-mobile' : 'hero-desktop'}
        ref={videoRef}
        className="media-cover-safe"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={heroMedia.poster}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
        }}
      >
        <source src={heroMedia.webm} type="video/webm" />
        <source src={heroMedia.mp4} type="video/mp4" />
      </video>

      {/* Subtle 3D volumetric brass rings & rising ember atmosphere */}
      <HeroThreeStage />

      {/* Editorial cinematic vignette scrim */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          background:
            'linear-gradient(180deg, rgba(10,7,6,0.52) 0%, rgba(10,7,6,0.16) 40%, rgba(10,7,6,0.92) 100%)',
        }}
      />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 3,
          width: '100%',
          maxWidth: 1280,
          margin: '0 auto',
          padding: '5.25rem 1.25rem 2.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          alignItems: 'flex-end',
          gap: '1.5rem',
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.45rem',
              padding: '0.38rem 0.85rem',
              borderRadius: '999px',
              background: 'rgba(12,9,8,0.62)',
              border: '1px solid rgba(230, 168, 76, 0.4)',
              backdropFilter: 'blur(10px)',
              fontSize: '0.68rem',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#f2c777',
              marginBottom: '1rem',
            }}
          >
            <Sparkles size={11} />
            <span>{RESTAURANT_INFO.cuisine}</span>
            <span>·</span>
            <span>{RESTAURANT_INFO.city}</span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.2rem, 7.6vw, 6.2rem)',
              lineHeight: 0.94,
              letterSpacing: '-0.03em',
              margin: 0,
              maxWidth: '13ch',
              textShadow: '0 12px 44px rgba(0,0,0,0.55)',
            }}
          >
            {RESTAURANT_INFO.placeholderLabel}
          </h1>

          <p
            className="font-serif"
            style={{
              fontSize: 'clamp(1.3rem, 2.8vw, 2.15rem)',
              fontStyle: 'italic',
              color: 'rgba(247, 241, 231, 0.92)',
              margin: '0.9rem 0 1.85rem',
              maxWidth: '32ch',
            }}
          >
            {RESTAURANT_INFO.tagline}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', alignItems: 'center' }}>
            <button
              type="button"
              onClick={() => onScrollTo('#reserve')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                background: '#e6a84c',
                color: '#1b1005',
                border: 'none',
                borderRadius: '999px',
                padding: '0.95rem 1.7rem',
                fontSize: '0.92rem',
                fontWeight: 700,
                letterSpacing: '0.03em',
                cursor: 'pointer',
                boxShadow: '0 14px 36px rgba(230, 168, 76, 0.32)',
              }}
            >
              <Calendar size={17} />
              Reserve a table
            </button>

            <button
              type="button"
              onClick={() => onScrollTo('#carousel')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                background: 'rgba(255, 255, 255, 0.08)',
                color: '#f7f1e7',
                border: '1px solid rgba(255, 255, 255, 0.24)',
                backdropFilter: 'blur(10px)',
                borderRadius: '999px',
                padding: '0.95rem 1.55rem',
                fontSize: '0.9rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Explore the dishes
              <ArrowDown size={16} />
            </button>
          </div>
        </div>

        {/* Luxury Editorial Meta Card (desktop right / mobile stacked) */}
        <div
          style={{
            justifySelf: 'end',
            maxWidth: 340,
            padding: '1.15rem 1.35rem',
            borderRadius: '1.25rem',
            background: 'rgba(12, 9, 8, 0.56)',
            border: '1px solid rgba(247, 241, 231, 0.14)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div
            style={{
              fontSize: '0.68rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#e6a84c',
              marginBottom: '0.45rem',
            }}
          >
            Tonight&apos;s Tasting Experience
          </div>
          <p
            style={{
              margin: 0,
              fontSize: '0.86rem',
              lineHeight: 1.58,
              color: 'rgba(247, 241, 231, 0.82)',
            }}
          >
            Six fire-kissed courses inspired by regional Indian hearths, served nightly around our
            open copper tandoor counter.
          </p>
        </div>
      </div>
    </section>
  );
}
