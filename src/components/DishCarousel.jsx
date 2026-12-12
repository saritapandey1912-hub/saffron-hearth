import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Flame, Plus, Sparkles } from 'lucide-react';
import { DISHES } from '../data/dishes';
import DishHalo3D from './DishHalo3D';

export default function DishCarousel({ onAddToOrder, onReserveWithDish }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [selectedPortion, setSelectedPortion] = useState(0);
  const [addedPulse, setAddedPulse] = useState(false);
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 900
  );

  const sectionRef = useRef(null);
  const pointerStartRef = useRef(null);
  const pointerNormRef = useRef({ x: 0, y: 0 });
  const preloadedImgsRef = useRef([]);

  const dish = DISHES[activeIndex];
  const total = DISHES.length;

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const onChange = () => setIsDesktop(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Preload & keep strong references to decoded Bitmaps so mobile never evicts or re-decodes
  useEffect(() => {
    const urls = new Set();
    DISHES.forEach((d) => {
      urls.add(d.image);
      d.ingredients.forEach((ing) => urls.add(ing.src));
    });
    preloadedImgsRef.current = [...urls].map((src) => {
      const img = new Image();
      img.src = src;
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
      return img;
    });
  }, []);

  // Desktop-only pointer parallax ref for 3D halo (zero mobile overhead, zero React re-renders)
  useEffect(() => {
    if (!isDesktop) return;
    const section = sectionRef.current;
    if (!section) return;
    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      const rect = section.getBoundingClientRect();
      pointerNormRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerNormRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    section.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => section.removeEventListener('pointermove', onPointerMove);
  }, [isDesktop]);

  const goToIndex = useCallback(
    (nextIdx) => {
      const normalized = ((nextIdx % total) + total) % total;
      if (normalized === activeIndex) return;
      setDirection(nextIdx > activeIndex ? 1 : -1);
      setSelectedPortion(0);
      setActiveIndex(normalized);
    },
    [activeIndex, total]
  );

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToIndex(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToIndex(activeIndex - 1);
    }
  };

  const onPointerDown = (e) => {
    if (e.target.closest('button, a, input, select')) return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const onPointerUp = (e) => {
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    pointerStartRef.current = null;
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 1.05) {
      if (dx < 0) goToIndex(activeIndex + 1);
      else goToIndex(activeIndex - 1);
    }
  };

  const handleAdd = () => {
    onAddToOrder(dish, dish.portions[selectedPortion]);
    setAddedPulse(true);
    setTimeout(() => setAddedPulse(false), 850);
  };

  return (
    <section
      id="carousel"
      ref={sectionRef}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      aria-roledescription="carousel"
      aria-label="Signature dishes flavour carousel"
      className="carousel-section"
      style={{
        position: 'relative',
        overflow: 'hidden',
        touchAction: 'pan-y',
        backgroundColor: dish.bgSolid,
        transition: 'background-color 0.36s ease',
      }}
    >
      {/* Static GPU vignette */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at 58% 42%, rgba(255,255,255,0.14) 0%, rgba(0,0,0,0.2) 55%, rgba(0,0,0,0.66) 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Main Carousel Stage */}
      <div className="carousel-stage" style={{ position: 'relative', zIndex: 3 }}>
        {/* Dish Details & Action */}
        <div key={`info-${dish.id}`} className="dish-info-col dish-info-enter">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              marginBottom: '0.4rem',
            }}
          >
            <span
              className="font-display"
              style={{
                fontSize: '0.84rem',
                color: dish.accent,
                letterSpacing: '0.1em',
                whiteSpace: 'nowrap',
              }}
            >
              {dish.index} / 0{total}
            </span>
            <span style={{ height: 1, width: 20, background: 'rgba(255,255,255,0.3)' }} />
            <span
              style={{
                fontSize: '0.68rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.82)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {dish.category}
            </span>
          </div>

          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(1.45rem, 3.6vw, 3.15rem)',
              lineHeight: 1.04,
              margin: 0,
              letterSpacing: '-0.02em',
              color: '#fff',
            }}
          >
            {dish.name}
          </h2>

          <p
            className="font-serif"
            style={{
              fontSize: 'clamp(1.02rem, 1.9vw, 1.45rem)',
              fontStyle: 'italic',
              color: dish.accent,
              margin: '0.28rem 0 0.45rem',
            }}
          >
            {dish.tagline}
          </p>

          <p
            className="dish-desc-clamp"
            style={{
              fontSize: '0.84rem',
              lineHeight: 1.48,
              color: 'rgba(255, 255, 255, 0.84)',
              margin: '0 0 0.75rem',
            }}
          >
            {dish.description}
          </p>

          {/* Portion & Spice Row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '0.45rem',
              marginBottom: '0.85rem',
            }}
          >
            {dish.portions.map((portion, idx) => {
              const active = idx === selectedPortion;
              return (
                <button
                  key={portion}
                  type="button"
                  onClick={() => setSelectedPortion(idx)}
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '999px',
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    border: active
                      ? `1px solid ${dish.accent}`
                      : '1px solid rgba(255,255,255,0.24)',
                    background: active ? dish.accent : 'rgba(0,0,0,0.22)',
                    color: active ? dish.accentText : '#fff',
                  }}
                >
                  {portion}
                </button>
              );
            })}
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.3rem',
                fontSize: '0.72rem',
                color: 'rgba(255,255,255,0.75)',
                paddingLeft: '0.2rem',
              }}
            >
              <Flame size={12} color={dish.accent} />
              {dish.spiceLevel}
            </span>
          </div>

          {/* Price + CTA */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
            <div style={{ marginRight: '0.25rem' }}>
              <div
                style={{
                  fontSize: '0.6rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  color: 'rgba(255,255,255,0.65)',
                }}
              >
                Price
              </div>
              <div
                className="font-display"
                style={{ fontSize: 'clamp(1.55rem, 3vw, 2.05rem)', lineHeight: 1, color: '#fff' }}
              >
                {dish.price}
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.68rem 1.15rem',
                borderRadius: '999px',
                border: 'none',
                background: dish.accent,
                color: dish.accentText,
                fontWeight: 700,
                fontSize: '0.82rem',
                cursor: 'pointer',
                transform: addedPulse ? 'scale(0.95)' : 'scale(1)',
                transition: 'transform 0.14s ease',
              }}
            >
              {addedPulse ? <Sparkles size={14} /> : <Plus size={14} />}
              {addedPulse ? 'Added' : 'Add to Order'}
            </button>

            <button
              type="button"
              onClick={() => onReserveWithDish(dish)}
              style={{
                padding: '0.66rem 1rem',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.32)',
                background: 'rgba(0,0,0,0.22)',
                color: '#fff',
                fontWeight: 600,
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              Reserve
            </button>
          </div>
        </div>

        {/* Visual Stage: 3D Three.js Orbital Halo + Active Plate + 4 Ingredients */}
        <div className="dish-visual-stage">
          <DishHalo3D accentColor={dish.accent} pointerRef={pointerNormRef} />

          {/* Static ground shadow */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: 'clamp(130px, 36vw, 290px)',
              height: 'clamp(36px, 9vw, 68px)',
              bottom: '8%',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.5) 0%, transparent 72%)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          />

          {/* Active Dish + 4 Ingredients */}
          <div
            key={`stage-${dish.id}`}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              placeItems: 'center',
              pointerEvents: 'none',
              zIndex: 3,
            }}
          >
            {dish.ingredients.map((ing, i) => (
              <div
                key={`${dish.id}-${ing.key}`}
                style={{
                  position: 'absolute',
                  left: `calc(50% + ${ing.x * 0.9}%)`,
                  top: `calc(50% + ${ing.y * 0.9}%)`,
                  width: `clamp(48px, 11vw, ${ing.size}px)`,
                  height: `clamp(48px, 11vw, ${ing.size}px)`,
                  transform: `translate(-50%, -50%) rotate(${ing.rot}deg)`,
                  zIndex: i % 2 === 0 ? 4 : 2,
                }}
              >
                <img
                  src={ing.src}
                  alt=""
                  className="ing-pop-in"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
              </div>
            ))}

            <div
              className={`dish-plate-wrap ${direction >= 0 ? 'plate-enter-next' : 'plate-enter-prev'}`}
              style={{
                position: 'relative',
                zIndex: 3,
                aspectRatio: '4 / 5',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <img
                src={dish.image}
                alt={dish.name}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Thumbnail Dock */}
      <div
        style={{
          position: 'relative',
          zIndex: 4,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.4rem',
          paddingTop: '0.55rem',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.42rem',
            padding: '0.36rem 0.52rem',
            borderRadius: '999px',
            background: 'rgba(10, 8, 7, 0.74)',
            border: '1px solid rgba(255, 255, 255, 0.18)',
            maxWidth: '100%',
            overflowX: 'auto',
          }}
          className="no-scrollbar"
        >
          <button
            type="button"
            aria-label="Previous dish"
            onClick={() => goToIndex(activeIndex - 1)}
            style={{
              width: 32,
              height: 32,
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.08)',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <ChevronLeft size={16} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            {DISHES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Select ${item.name}`}
                  aria-pressed={isActive}
                  onClick={() => goToIndex(idx)}
                  style={{
                    width: isActive ? 38 : 32,
                    height: isActive ? 38 : 32,
                    borderRadius: '999px',
                    padding: 2,
                    border: isActive
                      ? `2px solid ${item.accent}`
                      : '1px solid rgba(255,255,255,0.22)',
                    background: isActive ? item.bgSolid : 'rgba(255,255,255,0.06)',
                    cursor: 'pointer',
                    flexShrink: 0,
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next dish"
            onClick={() => goToIndex(activeIndex + 1)}
            style={{
              width: 32,
              height: 32,
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.08)',
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <ChevronRight size={16} />
          </button>
        </div>

        <span
          style={{
            fontSize: '0.64rem',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.68)',
          }}
        >
          Swipe or tap to explore flavours
        </span>
      </div>
    </section>
  );
}
