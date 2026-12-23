import { Link } from 'react-router-dom';

const STATUS_STYLES = {
  upcoming: {
    label: 'Upcoming',
    badgeClass: 'bg-[#C7D0C2] text-[#203B3A]',
  },
  past: {
    label: 'Past',
    badgeClass: 'bg-[#E5E2DA] text-[#474741]',
  },
  cancelled: {
    label: 'Cancelled',
    badgeClass: 'border border-[#C9C6BF] text-[#97472D]',
  },
};

export default function BookingCard({ booking, onRequestCancel }) {
  const statusConfig = STATUS_STYLES[booking.status] || STATUS_STYLES.upcoming;
  const isCancelled = booking.status === 'cancelled';
  const ticketLabel = booking.tickets === 1 ? '1 ticket' : `${booking.tickets} tickets`;
  const metaLine = [booking.date, booking.time, booking.location].filter(Boolean).join(' · ');

  return (
    <article className="flex flex-col gap-5 py-6 md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-4 sm:items-center sm:gap-5">
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[2px] border border-[#C9C6BF] bg-[#E5E2DA]">
          {booking.image ? (
            <img
              src={booking.image}
              alt={booking.title}
              className={`h-full w-full object-cover ${isCancelled ? 'opacity-75' : ''}`}
              loading="lazy"
            />
          ) : null}
        </div>

        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center rounded-[2px] px-2 py-0.5 text-[12px] leading-[16px] font-semibold tracking-[0.4px] ${statusConfig.badgeClass}`}
            >
              {statusConfig.label}
            </span>
            <span className="text-[12px] leading-[16px] font-semibold tracking-[0.4px] text-[#474741] tabular-nums">
              {booking.id}
            </span>
          </div>

          <h2
            className={`font-[family-name:var(--font-display)] text-[22px] leading-[28px] font-normal ${
              isCancelled ? 'text-[#474741]' : 'text-[#272B29]'
            }`}
          >
            {booking.title}
          </h2>

          {metaLine ? (
            <p className="text-[13px] leading-[20px] tracking-[0.1px] text-[#474741] tabular-nums">
              {metaLine}
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#C9C6BF]/50 pt-4 md:border-t-0 md:pt-0 md:gap-10">
        <div className="text-left md:min-w-[90px]">
          <p className="text-[12px] leading-[16px] font-semibold tracking-[0.4px] text-[#474741]">
            {ticketLabel}
          </p>
          <p
            className={`text-[14px] leading-[20px] font-semibold tabular-nums ${
              isCancelled ? 'text-[#474741]' : 'text-[#272B29]'
            }`}
          >
            {booking.totalPrice === 0 ? 'Free' : `$${booking.totalPrice}`}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to={booking.eventId ? `/events/${booking.eventId}` : '/'}
            className="inline-flex items-center justify-center rounded-[4px] border border-[#C9C6BF] bg-white px-4 py-2 text-[14px] leading-[20px] font-semibold tracking-[0.15px] text-[#272B29] whitespace-nowrap transition-colors hover:border-[#203B3A]"
          >
            View Event
          </Link>

          {booking.status === 'upcoming' ? (
            <button
              type="button"
              onClick={() => onRequestCancel(booking)}
              className="inline-flex cursor-pointer items-center justify-center rounded-[4px] border border-[#C9C6BF] bg-transparent px-4 py-2 text-[14px] leading-[20px] font-semibold tracking-[0.15px] text-[#97472D] whitespace-nowrap transition-colors hover:border-[#97472D]"
            >
              Cancel Booking
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
