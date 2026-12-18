import { useEffect } from 'react';

export default function CancelBookingModal({ booking, onConfirm, onClose }) {
  useEffect(() => {
    if (!booking) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [booking, onClose]);

  if (!booking) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cancel-booking-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-sm border border-black/15 bg-[var(--color-limestone)] p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-terracotta)]">
              Cancel Reservation
            </p>
            <h2
              id="cancel-booking-title"
              className="mt-1 font-[family-name:var(--font-display)] text-2xl text-[var(--color-charcoal)]"
            >
              Cancel this booking?
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="cursor-pointer rounded-sm p-1 text-[var(--color-charcoal)]/60 transition-colors hover:bg-black/5 hover:text-[var(--color-charcoal)]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--color-charcoal)]/75">
          You are about to cancel your booking for{' '}
          <span className="font-semibold text-[var(--color-charcoal)]">{booking.title}</span>{' '}
          (<span className="font-medium">{booking.id}</span>). This action cannot be undone.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-sm border border-black/15 bg-white/80 px-4 py-2 text-xs font-semibold text-[var(--color-charcoal)] transition-colors hover:bg-white"
          >
            Keep Booking
          </button>
          <button
            type="button"
            onClick={() => onConfirm(booking.id)}
            className="cursor-pointer rounded-sm bg-[var(--color-terracotta)] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            Yes, Cancel Booking
          </button>
        </div>
      </div>
    </div>
  );
}
