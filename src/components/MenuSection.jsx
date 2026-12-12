import { useState } from 'react';
import { DISHES, MENU_SECTIONS } from '../data/dishes';

export default function MenuSection({ onAddToOrder }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id="menu"
      style={{
        background: '#0c0908',
        paddingBottom: '5.5rem',
      }}
    >
      {/* Flavour Marquee Ribbon */}
      <div
        aria-hidden="true"
        style={{
          overflow: 'hidden',
          borderTop: '1px solid rgba(247,241,231,0.12)',
          borderBottom: '1px solid rgba(247,241,231,0.12)',
          padding: '1rem 0',
          marginBottom: '4.5rem',
          background: '#130e0c',
        }}
      >
        <div className="marquee-track">
          {[...DISHES, ...DISHES].map((d, i) => (
            <span
              key={`${d.id}-${i}`}
              className="font-display"
              style={{
                fontSize: 'clamp(1.1rem, 2.5vw, 1.65rem)',
                letterSpacing: '0.14em',
                color: i % 2 === 0 ? '#f7f1e7' : d.accent,
                padding: '0 1.8rem',
                whiteSpace: 'nowrap',
              }}
            >
              {d.posterWord} ✦
            </span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.75rem' }}>
          <span
            style={{
              fontSize: '0.74rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#e6a84c',
            }}
          >
            Seasonal Tasting &amp; À La Carte (Placeholder)
          </span>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.4rem)', margin: '0.45rem 0 1.25rem' }}
          >
            The Menu
          </h2>

          {/* Category Tabs */}
          <div
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.5rem',
              padding: '0.4rem',
              borderRadius: '999px',
              background: '#16100e',
              border: '1px solid rgba(247,241,231,0.12)',
            }}
          >
            {MENU_SECTIONS.map((sec, idx) => {
              const active = idx === activeTab;
              return (
                <button
                  key={sec.title}
                  type="button"
                  onClick={() => setActiveTab(idx)}
                  style={{
                    padding: '0.55rem 1.15rem',
                    borderRadius: '999px',
                    border: 'none',
                    background: active ? '#e6a84c' : 'transparent',
                    color: active ? '#1a0f04' : 'rgba(247,241,231,0.78)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {sec.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Section Items */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '1.15rem',
          }}
        >
          {MENU_SECTIONS[activeTab].items.map((item) => {
            const matchedDish = DISHES.find((d) => d.name === item.name);
            return (
              <div
                key={item.name}
                style={{
                  padding: '1.45rem',
                  borderRadius: '1.25rem',
                  background: '#15100e',
                  border: '1px solid rgba(247,241,231,0.1)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '0.9rem',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: '1rem',
                    }}
                  >
                    <h3 className="font-display" style={{ margin: 0, fontSize: '1.15rem' }}>
                      {item.name}
                    </h3>
                    <span
                      className="font-display"
                      style={{ color: '#e6a84c', fontSize: '1.1rem', flexShrink: 0 }}
                    >
                      {item.price}
                    </span>
                  </div>
                  <p
                    style={{
                      margin: '0.5rem 0 0',
                      fontSize: '0.88rem',
                      lineHeight: 1.55,
                      color: 'rgba(247,241,231,0.68)',
                    }}
                  >
                    {item.note}
                  </p>
                </div>

                {matchedDish && (
                  <button
                    type="button"
                    onClick={() => onAddToOrder(matchedDish, matchedDish.portions[0])}
                    style={{
                      alignSelf: 'flex-start',
                      background: 'rgba(230, 168, 76, 0.12)',
                      color: '#f2c777',
                      border: '1px solid rgba(230, 168, 76, 0.35)',
                      borderRadius: '999px',
                      padding: '0.4rem 0.9rem',
                      fontSize: '0.76rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                    }}
                  >
                    + Pre-select dish
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
