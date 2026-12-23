import { Link } from 'react-router-dom';

const STATUS_STYLES = {
  upcoming: {
    label: 'Upcoming',
    badgeClass: 'bg-[var(--color-eucalyptus)]/65 text-[var(--color-deep-petrol)]',
  },
  past: {
    label: 'Past',
    badgeClass: 'bg-black/[0.06] text-[var(--color-charcoal)]/75',
  },
  cancelled: {
    label: 'Cancelled',
    badgeClass:
      'border border-[var(--color-terracotta)]/35 bg-[var(--color-terracotta)]/10 text-[var(--color-terracotta)]',
  },
};

export default function BookingCard({ booking, onRequestCancel }) {
  const statusConfig = STATUS_STYLES[booking.status] || STATUS_STYLES.upcoming;
  const ticketLabel = booking.tickets === 1 ? '1 ticket' : `${booking.tickets} tickets`;
  const metaLine = [booking.date, booking.time, booking.location].filter(Boolean).join(' · ');

  return (
    <article className="flex flex-col gap-5 border-b border-black/10 py-6 md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-4 sm:items-center sm:gap-5">
        <div className="h-20 w-20 shrink-0 overflow-hidden rounded-sm border border-black/10 bg-black/[0.04]">
          {booking.image ? (
            <img
              src={booking.image}
              alt={booking.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : null}
        </div>

        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center rounded-sm px-2.5 py-0.5 text-xs font-semibold ${statusConfig.badgeClass}`}
            >
              {statusConfig.label}
            </span>
            <span className="text-xs font-medium tracking-wide text-[var(--color-charcoal)]/60">
              {booking.id}
            </span>
          </div>

          <h2 className="font-[family-name:var(--font-display)] text-xl leading-snug text-[var(--color-charcoal)]">
            {booking.title}
          </h2>

          {metaLine ? (
            <p className="text-xs text-[var(--color-charcoal)]/65 sm:text-sm">{metaLine}</p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/5 pt-4 md:border-t-0 md:pt-0 md:gap-10">
        <div className="text-left md:min-w-[90px]">
          <p className="text-xs text-[var(--color-charcoal)]/65">{ticketLabel}</p>
          <p className="text-sm font-semibold text-[var(--color-charcoal)]">
            ${booking.totalPrice}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {booking.eventId ? (
            <Link
              to={`/events/${booking.eventId}`}
              className="inline-flex items-center justify-center rounded-sm border border-black/15 bg-white/75 px-4 py-2 text-xs font-semibold text-[var(--color-charcoal)] transition-colors hover:bg-white"
            >
              View Event
            </Link>
          ) : (
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-sm border border-black/15 bg-white/75 px-4 py-2 text-xs font-semibold text-[var(--color-charcoal)] transition-colors hover:bg-white"
            >
              View Event
            </Link>
          )}

          {booking.status === 'upcoming' ? (
            <button
              type="button"
              onClick={() => onRequestCancel(booking)}
              className="inline-flex cursor-pointer items-center justify-center rounded-sm border border-[var(--color-terracotta)]/40 bg-[var(--color-terracotta)]/5 px-4 py-2 text-xs font-semibold text-[var(--color-terracotta)] transition-colors hover:bg-[var(--color-terracotta)]/15"
            >
              Cancel Booking
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
