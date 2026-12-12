import { useEffect, useRef } from 'react';
import { MEDIA } from '../media';
import { RESTAURANT_INFO } from '../data/dishes';
import HearthSculpture3D from './HearthSculpture3D';

export default function ChefStorySection({ onScrollTo }) {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      style={{
        padding: '6rem 1.5rem',
        background: 'linear-gradient(180deg, #0c0908 0%, #16100d 100%)',
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          display: 'grid',
          gap: '3.5rem',
        }}
      >
        {/* Row 1: Rounded Video Frame + Chef Narrative */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              position: 'relative',
              borderRadius: '2rem',
              overflow: 'hidden',
              aspectRatio: '16 / 10',
              border: '1px solid rgba(230, 168, 76, 0.25)',
              boxShadow: '0 32px 80px rgba(0, 0, 0, 0.6)',
              background: '#120d0b',
            }}
          >
            <video
              ref={videoRef}
              className="media-cover-safe"
              muted
              loop
              playsInline
              preload="none"
              poster={MEDIA.videos.ambience.poster}
            >
              <source src={MEDIA.videos.ambience.webm} type="video/webm" />
              <source src={MEDIA.videos.ambience.mp4} type="video/mp4" />
            </video>

            <div
              style={{
                position: 'absolute',
                left: '1.1rem',
                bottom: '1.1rem',
                padding: '0.45rem 0.9rem',
                borderRadius: '999px',
                background: 'rgba(12,9,8,0.72)',
                border: '1px solid rgba(255,255,255,0.16)',
                backdropFilter: 'blur(8px)',
                fontSize: '0.72rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#f2c777',
              }}
            >
              Chef&apos;s Counter · Nightly Pour
            </div>
          </div>

          <div>
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.74rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#e6a84c',
                marginBottom: '0.85rem',
              }}
            >
              The Hearth &amp; Philosophy
            </span>

            <h2
              className="font-display"
              style={{
                fontSize: 'clamp(2rem, 4.4vw, 3.2rem)',
                lineHeight: 1.04,
                margin: '0 0 1.15rem',
              }}
            >
              A dialogue between clay, ember, and memory.
            </h2>

            <p
              style={{
                fontSize: '0.98rem',
                lineHeight: 1.72,
                color: 'rgba(247, 241, 231, 0.78)',
                margin: '0 0 1rem',
              }}
            >
              Placeholder story copy: At {RESTAURANT_INFO.placeholderLabel}, every evening service
              begins six hours before the doors open — stoking seasoned fruitwood inside hand-built
              clay tandoors, tempering whole Kashmiri spices in cultured ghee, and simmering stocks
              overnight over dying embers.
            </p>

            <p
              style={{
                fontSize: '0.98rem',
                lineHeight: 1.72,
                color: 'rgba(247, 241, 231, 0.78)',
                margin: '0 0 2rem',
              }}
            >
              Inspired by regional hearths from the Malabar coast to the northern valleys, our tasting
              plates pair heirloom Indian botanicals with crisp open-fire technique.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1rem',
                padding: '1.25rem 0',
                borderTop: '1px solid rgba(247,241,231,0.12)',
                borderBottom: '1px solid rgba(247,241,231,0.12)',
                marginBottom: '1.75rem',
              }}
            >
              {[
                { val: '480°C', label: 'Clay Tandoor' },
                { val: '24 hrs', label: 'Ember Simmer' },
                { val: '18+', label: 'Whole Spices' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display" style={{ fontSize: '1.55rem', color: '#e6a84c' }}>
                    {stat.val}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'rgba(247,241,231,0.62)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onScrollTo('#menu')}
              style={{
                background: 'transparent',
                color: '#f7f1e7',
                border: '1px solid rgba(230, 168, 76, 0.5)',
                borderRadius: '999px',
                padding: '0.85rem 1.5rem',
                fontSize: '0.86rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              View Seasonal Menu
            </button>
          </div>
        </div>

        {/* Row 2: Interactive 3D Copper Tandoor Scene + Spice Craft Breakdown */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
            paddingTop: '1.5rem',
            borderTop: '1px solid rgba(247,241,231,0.08)',
          }}
        >
          <div>
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.74rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#e6a84c',
                marginBottom: '0.75rem',
              }}
            >
              3D Craft Study
            </span>
            <h3
              className="font-display"
              style={{
                fontSize: 'clamp(1.65rem, 3.2vw, 2.35rem)',
                lineHeight: 1.08,
                margin: '0 0 1rem',
              }}
            >
              Hand-hammered copper &amp; live spice alchemy.
            </h3>
            <p
              style={{
                fontSize: '0.95rem',
                lineHeight: 1.68,
                color: 'rgba(247, 241, 231, 0.74)',
                margin: '0 0 1.25rem',
              }}
            >
              Explore our custom-forged copper tandoor centerpiece in 3D. Every vessel retains
              radiant heat at the rim while circulating aromatic smoke from roasted saffron, green
              cardamom, and aged tamarind embers.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              {['Saffron Reserve', 'Green Cardamom', 'Tamarind Ember'].map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '0.42rem 0.9rem',
                    borderRadius: '999px',
                    background: 'rgba(230, 168, 76, 0.1)',
                    border: '1px solid rgba(230, 168, 76, 0.28)',
                    fontSize: '0.78rem',
                    color: '#f2c777',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <HearthSculpture3D />
        </div>
      </div>
    </section>
  );
}
