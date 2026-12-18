import { Link } from 'react-router-dom';

const FILTER_LABELS = {
  all: 'bookings',
  upcoming: 'upcoming bookings',
  past: 'past bookings',
  cancelled: 'cancelled bookings',
};

export default function BookingsEmptyState({ activeFilter, hasAnyBookings, onResetFilter }) {
  const isFilteredEmpty = hasAnyBookings && activeFilter !== 'all';
  const filterLabel = FILTER_LABELS[activeFilter] || 'bookings';

  return (
    <div className="mt-6 flex flex-col items-center justify-center rounded-sm border border-black/10 bg-white/45 px-6 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-[var(--color-limestone)] text-[var(--color-charcoal)]/70">
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8 2v4" />
          <path d="M16 2v4" />
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M3 10h18" />
          <path d="m14 14-4 4" />
          <path d="m10 14 4 4" />
        </svg>
      </div>

      <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl text-[var(--color-charcoal)]">
        {isFilteredEmpty ? `No ${filterLabel}` : 'No bookings yet'}
      </h2>

      <p className="mt-2 max-w-md text-sm text-[var(--color-charcoal)]/65">
        {isFilteredEmpty
          ? `You don't have any ${filterLabel} right now. Try switching tabs or explore more events.`
          : "You haven't booked any experiences yet. Once you reserve tickets, your bookings will appear here."}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {isFilteredEmpty && onResetFilter ? (
          <button
            type="button"
            onClick={onResetFilter}
            className="cursor-pointer rounded-sm border border-black/15 bg-white px-5 py-2.5 text-xs font-semibold text-[var(--color-charcoal)] transition-colors hover:bg-black/5"
          >
            Show All Bookings
          </button>
        ) : null}

        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-sm bg-[var(--color-terracotta)] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
        >
          Discover Events
        </Link>
      </div>
    </div>
  );
}
