import { Minus, Plus, Trash2, X } from 'lucide-react';

export default function OrderDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onProceedToReserve,
}) {
  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.numericPrice * item.qty, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tasting Order Bag"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'rgba(8,6,5,0.72)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(100vw, 420px)',
          height: '100%',
          background: '#15100e',
          borderLeft: '1px solid rgba(247,241,231,0.14)',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: '1rem',
              borderBottom: '1px solid rgba(247,241,231,0.12)',
            }}
          >
            <h2 className="font-display" style={{ margin: 0, fontSize: '1.35rem' }}>
              Your Tasting Selection
            </h2>
            <button
              type="button"
              aria-label="Close drawer"
              onClick={onClose}
              style={{
                width: 36,
                height: 36,
                borderRadius: '999px',
                border: '1px solid rgba(247,241,231,0.2)',
                background: 'transparent',
                color: '#f7f1e7',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
              }}
            >
              <X size={17} />
            </button>
          </div>

          {items.length === 0 ? (
            <p style={{ color: 'rgba(247,241,231,0.65)', marginTop: '2rem', lineHeight: 1.6 }}>
              No dishes selected yet. Swipe through our signature dishes and tap &ldquo;Add to
              Order&rdquo; to build your tasting table.
            </p>
          ) : (
            <ul
              style={{
                listStyle: 'none',
                margin: '1.2rem 0 0',
                padding: 0,
                display: 'grid',
                gap: '0.9rem',
                maxHeight: '62vh',
                overflowY: 'auto',
              }}
            >
              {items.map((item) => (
                <li
                  key={`${item.id}-${item.portion}`}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '56px 1fr auto',
                    gap: '0.85rem',
                    alignItems: 'center',
                    padding: '0.75rem',
                    borderRadius: '1rem',
                    background: '#1e1613',
                    border: '1px solid rgba(247,241,231,0.08)',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: 56, height: 68, objectFit: 'contain' }}
                  />
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.name}</div>
                    <div style={{ fontSize: '0.76rem', color: 'rgba(247,241,231,0.6)' }}>
                      {item.portion} · {item.price}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => onUpdateQty(item.id, item.portion, -1)}
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: '999px',
                        border: '1px solid rgba(247,241,231,0.2)',
                        background: 'transparent',
                        color: '#fff',
                        display: 'grid',
                        placeItems: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ minWidth: 18, textAlign: 'center', fontSize: '0.84rem' }}>
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => onUpdateQty(item.id, item.portion, 1)}
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: '999px',
                        border: '1px solid rgba(247,241,231,0.2)',
                        background: 'transparent',
                        color: '#fff',
                        display: 'grid',
                        placeItems: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Plus size={12} />
                    </button>
                    <button
                      type="button"
                      aria-label="Remove item"
                      onClick={() => onRemove(item.id, item.portion)}
                      style={{
                        width: 26,
                        height: 26,
                        border: 'none',
                        background: 'transparent',
                        color: 'rgba(247,241,231,0.55)',
                        display: 'grid',
                        placeItems: 'center',
                        cursor: 'pointer',
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div style={{ borderTop: '1px solid rgba(247,241,231,0.12)', paddingTop: '1rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1rem',
              }}
            >
              <span style={{ color: 'rgba(247,241,231,0.72)' }}>Estimated Tasting Total</span>
              <span className="font-display" style={{ fontSize: '1.4rem', color: '#e6a84c' }}>
                ${subtotal}
              </span>
            </div>
            <button
              type="button"
              onClick={onProceedToReserve}
              style={{
                width: '100%',
                padding: '0.95rem',
                borderRadius: '999px',
                border: 'none',
                background: '#e6a84c',
                color: '#1b1005',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              Attach Selection to Reservation
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
