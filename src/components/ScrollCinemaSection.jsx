import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MEDIA } from '../media';

gsap.registerPlugin(ScrollTrigger);

const BEATS = [
  { word: 'LIVE FIRE.', sub: 'White-hot birch & tamarind charcoal at 480°C.' },
  { word: 'WHOLE SPICE.', sub: 'Stone-ground daily in small copper batches.' },
  { word: 'PLATED WARM.', sub: 'Finished tableside with saffron smoke & glaze.' },
];

export default function ScrollCinemaSection() {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const beatRefs = useRef([]);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      video.pause();
      return;
    }

    // Play ONLY when section is firmly in view (>= 35% visible) so DishCarousel above never competes with video decoding!
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          video.playbackRate = 0.85;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: [0, 0.35, 0.6] }
    );
    observer.observe(container);

    const ctx = gsap.context(() => {
      // Smooth GPU-accelerated typographic beat transitions (no scaling live <video> surface)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=110%',
          pin: true,
          scrub: 0.25,
        },
      });

      beatRefs.current.forEach((el, idx) => {
        if (!el) return;
        const startAt = idx * 0.33;
        if (idx === 0) {
          gsap.set(el, { opacity: 1, y: 0, scale: 1 });
          tl.to(el, { opacity: 0, y: -28, scale: 1.04, duration: 0.14 }, 0.22);
        } else {
          tl.fromTo(
            el,
            { opacity: 0, y: 34, scale: 0.94 },
            { opacity: 1, y: 0, scale: 1, duration: 0.14 },
            startAt
          );
          if (idx < BEATS.length - 1) {
            tl.to(el, { opacity: 0, y: -28, scale: 1.04, duration: 0.14 }, startAt + 0.22);
          }
        }
      });
    }, containerRef);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="cinema"
      ref={containerRef}
      style={{
        position: 'relative',
        height: '100svh',
        overflow: 'hidden',
        background: '#090706',
      }}
    >
      {/* Hardware-smooth looping kitchen plating video */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
        }}
      >
        <video
          ref={videoRef}
          className="media-cover-safe"
          muted
          loop
          playsInline
          preload="metadata"
          poster={MEDIA.videos.kitchen.poster}
        >
          <source src={MEDIA.videos.kitchen.webm} type="video/webm" />
          <source src={MEDIA.videos.kitchen.mp4} type="video/mp4" />
        </video>
      </div>

      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'radial-gradient(circle at center, rgba(12,9,8,0.22) 0%, rgba(12,9,8,0.84) 100%)',
        }}
      />

      {/* Smooth 60fps Typographic Beats */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          padding: '2rem 1.5rem',
          textAlign: 'center',
        }}
      >
        {BEATS.map((beat, idx) => (
          <div
            key={beat.word}
            ref={(el) => (beatRefs.current[idx] = el)}
            style={{
              position: 'absolute',
              maxWidth: 900,
              padding: '0 1.25rem',
              opacity: idx === 0 ? 1 : 0,
              willChange: 'transform, opacity',
            }}
          >
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(2.4rem, 9.5vw, 7.2rem)',
                lineHeight: 0.94,
                letterSpacing: '-0.03em',
                color: '#fff',
                textShadow: '0 16px 48px rgba(0,0,0,0.68)',
              }}
            >
              {beat.word}
            </div>
            <p
              className="font-serif"
              style={{
                fontSize: 'clamp(1.15rem, 2.6vw, 1.95rem)',
                fontStyle: 'italic',
                color: '#f2c777',
                marginTop: '0.85rem',
                textShadow: '0 8px 24px rgba(0,0,0,0.85)',
              }}
            >
              {beat.sub}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
