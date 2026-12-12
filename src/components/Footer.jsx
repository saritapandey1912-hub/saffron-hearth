import { MapPin, Instagram, Mail, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/dishes';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#080605',
        borderTop: '1px solid rgba(247,241,231,0.1)',
        padding: '4.5rem 1.5rem 2.5rem',
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '2.5rem',
          paddingBottom: '3rem',
          borderBottom: '1px solid rgba(247,241,231,0.1)',
        }}
      >
        {/* Brand & Address */}
        <div>
          <div className="font-display" style={{ fontSize: '1.3rem', letterSpacing: '0.06em' }}>
            {RESTAURANT_INFO.placeholderLabel}
          </div>
          <p style={{ color: 'rgba(247,241,231,0.68)', fontSize: '0.9rem', lineHeight: 1.65 }}>
            {RESTAURANT_INFO.cuisine} · {RESTAURANT_INFO.address}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', marginTop: '1rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: 'rgba(247,241,231,0.75)' }}>
              <Phone size={14} color="#e6a84c" /> {RESTAURANT_INFO.phone}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: 'rgba(247,241,231,0.75)' }}>
              <Mail size={14} color="#e6a84c" /> {RESTAURANT_INFO.email}
            </span>
          </div>
        </div>

        {/* Hours */}
        <div>
          <h3
            style={{
              fontSize: '0.76rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#e6a84c',
              margin: '0 0 1rem',
            }}
          >
            Hearth Hours
          </h3>
          <div style={{ display: 'grid', gap: '0.6rem' }}>
            {RESTAURANT_INFO.hours.map((h) => (
              <div
                key={h.days}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  fontSize: '0.86rem',
                  color: 'rgba(247,241,231,0.78)',
                }}
              >
                <span>{h.days}</span>
                <span style={{ color: 'rgba(247,241,231,0.58)' }}>{h.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stylized Courtyard Map Card + Socials */}
        <div>
          <h3
            style={{
              fontSize: '0.76rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#e6a84c',
              margin: '0 0 1rem',
            }}
          >
            Location &amp; Socials
          </h3>
          <div
            style={{
              position: 'relative',
              borderRadius: '1rem',
              padding: '1.1rem',
              background:
                'radial-gradient(circle at 70% 40%, rgba(230,168,76,0.18), rgba(24,18,15,0.95))',
              border: '1px solid rgba(230,168,76,0.28)',
              marginBottom: '1rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: '0.9rem' }}>
              <MapPin size={16} color="#e6a84c" />
              <span>Ember Courtyard · {RESTAURANT_INFO.city}</span>
            </div>
            <div style={{ fontSize: '0.78rem', color: 'rgba(247,241,231,0.62)', marginTop: 4 }}>
              Valet available nightly from 18:00 · Placeholder Map Pin
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {['Instagram', 'Journal'].map((s) => (
              <a
                key={s}
                href="#hero"
                onClick={(e) => e.preventDefault()}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '0.45rem 0.9rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(247,241,231,0.18)',
                  color: 'rgba(247,241,231,0.82)',
                  textDecoration: 'none',
                  fontSize: '0.8rem',
                }}
              >
                <Instagram size={13} />
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: 1240,
          margin: '1.5rem auto 0',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '1rem',
          fontSize: '0.78rem',
          color: 'rgba(247,241,231,0.48)',
        }}
      >
        <span>© 2026 {RESTAURANT_INFO.placeholderLabel}. Original placeholder concept.</span>
        <span>Built with Vite, React, GSAP ScrollTrigger &amp; Lenis</span>
      </div>
    </footer>
  );
}
