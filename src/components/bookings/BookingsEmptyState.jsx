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
    <div className="my-8 flex flex-col items-center justify-center rounded-[4px] border border-[#C9C6BF] bg-white px-6 py-12 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C9C6BF] bg-[#F3F0E8] text-[#474741]">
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

      <h2 className="mt-4 font-[family-name:var(--font-display)] text-[26px] leading-[32px] font-normal text-[#272B29]">
        {isFilteredEmpty ? `No ${filterLabel}` : 'No bookings here yet'}
      </h2>

      <p className="mt-2 max-w-md text-[15px] leading-[23px] text-[#474741] text-pretty">
        {isFilteredEmpty
          ? `You don't have any ${filterLabel} right now. Try switching tabs or explore more events.`
          : 'You have no reservations matching this view. Explore upcoming workshops, meetups, and cultural gatherings.'}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {isFilteredEmpty && onResetFilter ? (
          <button
            type="button"
            onClick={onResetFilter}
            className="cursor-pointer rounded-[4px] border border-[#C9C6BF] bg-white px-5 py-3 text-[14px] leading-[20px] font-semibold tracking-[0.15px] text-[#272B29] transition-colors hover:border-[#203B3A]"
          >
            Show All Bookings
          </button>
        ) : null}

        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-[4px] bg-[#203B3A] px-6 py-3 text-[14px] leading-[20px] font-semibold tracking-[0.15px] text-[#F3F0E8] transition-colors hover:bg-[#272B29]"
        >
          Explore Events
        </Link>
      </div>
    </div>
  );
}
