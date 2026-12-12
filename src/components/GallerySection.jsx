import { useState } from 'react';
import { X } from 'lucide-react';
import { MEDIA } from '../media';

export default function GallerySection() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section
      id="gallery"
      style={{
        padding: '5.5rem 1.5rem',
        background: '#110c0a',
      }}
    >
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1rem',
            marginBottom: '2.5rem',
          }}
        >
          <div>
            <span
              style={{
                fontSize: '0.74rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: '#e6a84c',
              }}
            >
              Inside the Courtyard
            </span>
            <h2
              className="font-display"
              style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)', margin: '0.45rem 0 0' }}
            >
              Atmosphere &amp; Spaces
            </h2>
          </div>
          <p style={{ maxWidth: '38ch', color: 'rgba(247,241,231,0.68)', fontSize: '0.92rem', margin: 0 }}>
            Candlelit terracotta rooms, an open copper tandoor counter, and a late-night spice bar.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {MEDIA.gallery.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightbox(item)}
              style={{
                position: 'relative',
                borderRadius: '1.35rem',
                overflow: 'hidden',
                aspectRatio: '16 / 9',
                border: '1px solid rgba(255,255,255,0.1)',
                padding: 0,
                background: '#19120f',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                className="media-cover-safe"
                style={{ transition: 'transform 0.5s ease' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(12,9,8,0) 40%, rgba(12,9,8,0.88) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '1.25rem',
                }}
              >
                <div className="font-display" style={{ fontSize: '1.1rem', color: '#fff' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(247,241,231,0.75)', marginTop: 4 }}>
                  {item.caption}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Simple Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 80,
            background: 'rgba(8, 6, 5, 0.9)',
            backdropFilter: 'blur(10px)',
            display: 'grid',
            placeItems: 'center',
            padding: '1.5rem',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: 960,
              width: '100%',
              borderRadius: '1.5rem',
              overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.16)',
              background: '#140f0d',
            }}
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setLightbox(null)}
              style={{
                position: 'absolute',
                top: 14,
                right: 14,
                zIndex: 2,
                width: 38,
                height: 38,
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.22)',
                background: 'rgba(12,9,8,0.75)',
                color: '#fff',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={18} />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: '1.15rem 1.4rem' }}>
              <div className="font-display" style={{ fontSize: '1.2rem' }}>{lightbox.title}</div>
              <div style={{ fontSize: '0.88rem', color: 'rgba(247,241,231,0.74)', marginTop: 4 }}>
                {lightbox.caption}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
