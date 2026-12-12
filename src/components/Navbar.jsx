import { useState } from 'react';
import { Flame, Menu, ShoppingBag, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/dishes';

const NAV_LINKS = [
  { label: 'Dishes', href: '#carousel' },
  { label: 'Kitchen', href: '#cinema' },
  { label: 'Story', href: '#story' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Menu', href: '#menu' },
];

export default function Navbar({ cartCount, onOpenCart, onScrollTo }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    onScrollTo(href);
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: 'linear-gradient(180deg, rgba(12,9,8,0.88) 0%, rgba(12,9,8,0.42) 100%)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div
        style={{
          maxWidth: 1360,
          margin: '0 auto',
          padding: '0.68rem 0.9rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
        }}
      >
        {/* Brand */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            textDecoration: 'none',
            color: '#f7f1e7',
            minWidth: 0,
          }}
        >
          <span
            style={{
              width: 30,
              height: 30,
              borderRadius: '999px',
              background: 'rgba(230, 168, 76, 0.16)',
              border: '1px solid rgba(230, 168, 76, 0.45)',
              display: 'grid',
              placeItems: 'center',
              color: '#e6a84c',
              flexShrink: 0,
            }}
          >
            <Flame size={15} />
          </span>
          <span className="font-display nav-brand-label">
            {RESTAURANT_INFO.placeholderLabel}
          </span>
        </a>

        {/* Right Controls */}
        <nav
          aria-label="Primary"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            flexShrink: 0,
          }}
        >
          {/* Desktop Links (hidden on < 900px via CSS) */}
          <div className="nav-links-desktop" style={{ marginRight: '0.5rem' }}>
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                style={{
                  color: 'rgba(247,241,231,0.84)',
                  textDecoration: 'none',
                  fontSize: '0.84rem',
                  fontWeight: 500,
                  letterSpacing: '0.04em',
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="Open order bag"
            style={{
              background: 'rgba(255,255,255,0.09)',
              border: '1px solid rgba(255,255,255,0.18)',
              color: '#f7f1e7',
              borderRadius: '999px',
              padding: '0.4rem 0.65rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.32rem',
              cursor: 'pointer',
              fontSize: '0.78rem',
              fontWeight: 600,
            }}
          >
            <ShoppingBag size={14} />
            <span>{cartCount}</span>
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('#reserve')}
            style={{
              background: '#e6a84c',
              color: '#1b1005',
              border: 'none',
              borderRadius: '999px',
              padding: '0.44rem 0.85rem',
              fontSize: '0.78rem',
              fontWeight: 700,
              letterSpacing: '0.03em',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Reserve
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="nav-mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
            style={{
              width: 34,
              height: 34,
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.08)',
              color: '#f7f1e7',
              cursor: 'pointer',
            }}
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </nav>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            padding: '0.65rem 1rem 1rem',
            background: 'rgba(12, 9, 8, 0.96)',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '0.5rem',
          }}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              style={{
                padding: '0.58rem 0.5rem',
                borderRadius: '0.7rem',
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#f7f1e7',
                textDecoration: 'none',
                textAlign: 'center',
                fontSize: '0.82rem',
                fontWeight: 600,
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#reserve"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#reserve');
            }}
            style={{
              padding: '0.58rem 0.5rem',
              borderRadius: '0.7rem',
              background: 'rgba(230, 168, 76, 0.16)',
              border: '1px solid rgba(230, 168, 76, 0.4)',
              color: '#f2c777',
              textDecoration: 'none',
              textAlign: 'center',
              fontSize: '0.82rem',
              fontWeight: 700,
            }}
          >
            Book Table
          </a>
        </div>
      )}
    </header>
  );
}
