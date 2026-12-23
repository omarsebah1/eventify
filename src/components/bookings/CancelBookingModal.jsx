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
        className="w-full max-w-md rounded-[4px] border border-[#C9C6BF] bg-white p-8 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#97472D]">
              Cancel Reservation
            </p>
            <h2
              id="cancel-booking-title"
              className="mt-1 font-[family-name:var(--font-display)] text-[26px] leading-[32px] font-normal text-[#272B29]"
            >
              Cancel this booking?
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="cursor-pointer rounded-[4px] p-1 text-[#474741] transition-colors hover:bg-[#E5E2DA] hover:text-[#272B29]"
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

        <p className="mt-3 text-[15px] leading-[23px] text-[#474741] text-pretty">
          Your reserved spot for{' '}
          <span className="font-semibold text-[#272B29]">{booking.title}</span>{' '}
          (<span className="font-medium tabular-nums">{booking.id}</span>) will be released and cannot be undone.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-[4px] border border-[#C9C6BF] bg-white px-4 py-2.5 text-[14px] leading-[20px] font-semibold tracking-[0.15px] text-[#272B29] transition-colors hover:border-[#203B3A]"
          >
            Keep Booking
          </button>
          <button
            type="button"
            onClick={() => onConfirm(booking.id)}
            className="cursor-pointer rounded-[4px] bg-[#C66B4E] px-5 py-2.5 text-[14px] leading-[20px] font-semibold tracking-[0.15px] text-[#1C1C17] transition-opacity hover:opacity-90"
          >
            Confirm Cancellation
          </button>
        </div>
      </div>
    </div>
  );
}
