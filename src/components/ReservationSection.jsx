import { useState } from 'react';
import { CalendarCheck, CheckCircle2, Clock, Users } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/dishes';

export default function ReservationSection({ cartItems, onClearCart }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    guests: '2 Guests',
    date: '2026-12-18',
    time: '19:30',
    seating: 'Chef Hearth Counter',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted({
      ...form,
      dishes: cartItems,
      code: `SH-${Math.floor(1000 + Math.random() * 9000)}`,
    });
    if (cartItems.length > 0) {
      onClearCart();
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '0.85rem 1rem',
    borderRadius: '0.85rem',
    border: '1px solid rgba(247,241,231,0.18)',
    background: 'rgba(12,9,8,0.65)',
    color: '#f7f1e7',
    fontSize: '0.92rem',
    fontFamily: 'inherit',
  };

  return (
    <section
      id="reserve"
      style={{
        padding: '6rem 1.5rem',
        background: 'radial-gradient(circle at top, #25160e 0%, #0c0908 65%)',
        borderTop: '1px solid rgba(247,241,231,0.1)',
      }}
    >
      <div style={{ maxWidth: 880, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <span
            style={{
              fontSize: '0.74rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#e6a84c',
            }}
          >
            Table Reservations
          </span>
          <h2
            className="font-display"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', margin: '0.45rem 0 0.75rem' }}
          >
            Book Your Evening
          </h2>
          <p style={{ color: 'rgba(247,241,231,0.72)', fontSize: '0.95rem', margin: 0 }}>
            Reserve a seat at the live wood-fire counter or our candlelit dining room in{' '}
            {RESTAURANT_INFO.city}.
          </p>
        </div>

        {submitted ? (
          <div
            style={{
              padding: '2.5rem 2rem',
              borderRadius: '1.5rem',
              background: '#17110e',
              border: '1px solid rgba(230, 168, 76, 0.4)',
              textAlign: 'center',
            }}
          >
            <CheckCircle2 size={44} color="#e6a84c" style={{ marginBottom: '0.75rem' }} />
            <h3 className="font-display" style={{ fontSize: '1.65rem', margin: '0 0 0.5rem' }}>
              Reservation Request Confirmed
            </h3>
            <p style={{ color: 'rgba(247,241,231,0.8)', margin: '0 0 1.2rem' }}>
              Reference <strong>{submitted.code}</strong> · {submitted.guests} on{' '}
              <strong>{submitted.date}</strong> at <strong>{submitted.time}</strong> (
              {submitted.seating})
            </p>
            {submitted.dishes.length > 0 && (
              <p style={{ fontSize: '0.88rem', color: '#f2c777', marginBottom: '1.5rem' }}>
                Pre-selected dishes noted:{' '}
                {submitted.dishes.map((d) => `${d.qty}× ${d.name}`).join(', ')}
              </p>
            )}
            <button
              type="button"
              onClick={() => setSubmitted(null)}
              style={{
                background: '#e6a84c',
                color: '#1b1005',
                border: 'none',
                borderRadius: '999px',
                padding: '0.8rem 1.5rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Modify or Make Another Booking
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              padding: '2rem',
              borderRadius: '1.5rem',
              background: '#16100d',
              border: '1px solid rgba(247,241,231,0.12)',
              display: 'grid',
              gap: '1.15rem',
            }}
          >
            {cartItems.length > 0 && (
              <div
                style={{
                  padding: '0.9rem 1.1rem',
                  borderRadius: '0.95rem',
                  background: 'rgba(230, 168, 76, 0.12)',
                  border: '1px solid rgba(230, 168, 76, 0.3)',
                  fontSize: '0.85rem',
                  color: '#f2c777',
                }}
              >
                <strong>Pre-selected tasting items ({cartItems.reduce((s, i) => s + i.qty, 0)}):</strong>{' '}
                {cartItems.map((i) => `${i.qty}× ${i.name}`).join(' · ')}
              </div>
            )}

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                gap: '1rem',
              }}
            >
              <label style={{ display: 'grid', gap: 6, fontSize: '0.8rem', color: 'rgba(247,241,231,0.75)' }}>
                Full Name
                <input
                  required
                  type="text"
                  placeholder="Guest Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={inputStyle}
                />
              </label>

              <label style={{ display: 'grid', gap: 6, fontSize: '0.8rem', color: 'rgba(247,241,231,0.75)' }}>
                Email Address
                <input
                  required
                  type="email"
                  placeholder="guest@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  style={inputStyle}
                />
              </label>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: '1rem',
              }}
            >
              <label style={{ display: 'grid', gap: 6, fontSize: '0.8rem', color: 'rgba(247,241,231,0.75)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Users size={13} /> Party Size
                </span>
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  style={inputStyle}
                >
                  {['1 Guest', '2 Guests', '3 Guests', '4 Guests', '6 Guests', '8+ Private Table'].map(
                    (g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    )
                  )}
                </select>
              </label>

              <label style={{ display: 'grid', gap: 6, fontSize: '0.8rem', color: 'rgba(247,241,231,0.75)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CalendarCheck size={13} /> Date
                </span>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  style={inputStyle}
                />
              </label>

              <label style={{ display: 'grid', gap: 6, fontSize: '0.8rem', color: 'rgba(247,241,231,0.75)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Clock size={13} /> Seating Time
                </span>
                <select
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  style={inputStyle}
                >
                  {['18:00', '18:45', '19:30', '20:15', '21:00', '21:45'].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <label style={{ display: 'grid', gap: 6, fontSize: '0.8rem', color: 'rgba(247,241,231,0.75)' }}>
                Seating Area
                <select
                  value={form.seating}
                  onChange={(e) => setForm({ ...form, seating: e.target.value })}
                  style={inputStyle}
                >
                  <option>Chef Hearth Counter</option>
                  <option>Terracotta Dining Room</option>
                  <option>Open-Air Courtyard</option>
                  <option>Spice Apothecary Bar</option>
                </select>
              </label>
            </div>

            <label style={{ display: 'grid', gap: 6, fontSize: '0.8rem', color: 'rgba(247,241,231,0.75)' }}>
              Dietary Preferences or Occasion (Optional)
              <textarea
                rows={2}
                placeholder="Allergies, vegetarian tasting preference, anniversary..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                style={inputStyle}
              />
            </label>

            <button
              type="submit"
              style={{
                justifySelf: 'center',
                marginTop: '0.4rem',
                padding: '1rem 2.2rem',
                borderRadius: '999px',
                border: 'none',
                background: '#e6a84c',
                color: '#1b1005',
                fontWeight: 700,
                fontSize: '0.94rem',
                cursor: 'pointer',
                boxShadow: '0 14px 32px rgba(230, 168, 76, 0.25)',
              }}
            >
              Confirm Table Request
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
