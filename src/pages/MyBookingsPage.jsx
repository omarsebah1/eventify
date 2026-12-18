import { useMemo, useState } from 'react';
import BookingCard from '../components/bookings/BookingCard';
import BookingsEmptyState from '../components/bookings/BookingsEmptyState';
import CancelBookingModal from '../components/bookings/CancelBookingModal';
import { events } from '../data/events';
import { useBookings } from '../hooks/useBookings';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'past', label: 'Past' },
  { key: 'cancelled', label: 'Cancelled' },
];

function normalizeBooking(booking, eventsById) {
  const eventId = booking.eventId || booking.event?.id || '';
  const matchedEvent = eventId ? eventsById.get(eventId) : null;
  const tickets = Number(booking.tickets ?? booking.quantity ?? booking.ticketCount ?? 1);
  const safeTickets = Number.isFinite(tickets) && tickets > 0 ? tickets : 1;

  const unitPrice = Number(booking.price ?? booking.event?.price ?? matchedEvent?.price ?? 0);
  const rawTotal = booking.totalPrice ?? booking.total;
  const totalPrice =
    rawTotal !== undefined && rawTotal !== null && Number.isFinite(Number(rawTotal))
      ? Number(rawTotal)
      : unitPrice * safeTickets;

  const status = ['upcoming', 'past', 'cancelled'].includes(booking.status)
    ? booking.status
    : 'upcoming';

  return {
    id: booking.id || 'EVF-BOOKING',
    eventId,
    title:
      booking.eventTitle ||
      booking.title ||
      booking.event?.title ||
      matchedEvent?.title ||
      'Untitled Event',
    date: booking.eventDate || booking.date || booking.event?.date || matchedEvent?.date || '',
    time: booking.eventTime || booking.time || booking.event?.time || matchedEvent?.time || '',
    location:
      booking.eventLocation ||
      booking.location ||
      booking.event?.location ||
      matchedEvent?.location ||
      '',
    image: booking.eventImage || booking.image || booking.event?.image || matchedEvent?.image || '',
    tickets: safeTickets,
    totalPrice,
    status,
  };
}

export default function MyBookingsPage() {
  const { bookings, cancelBooking } = useBookings();
  const [activeFilter, setActiveFilter] = useState('all');
  const [previewEmpty, setPreviewEmpty] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState(null);

  const eventsById = useMemo(() => {
    const map = new Map();
    for (const item of events) {
      map.set(item.id, item);
    }
    return map;
  }, []);

  const normalizedBookings = useMemo(
    () => bookings.map((booking) => normalizeBooking(booking, eventsById)),
    [bookings, eventsById]
  );

  const filteredBookings = useMemo(() => {
    if (previewEmpty) {
      return [];
    }
    if (activeFilter === 'all') {
      return normalizedBookings;
    }
    return normalizedBookings.filter((booking) => booking.status === activeFilter);
  }, [activeFilter, normalizedBookings, previewEmpty]);

  const handleConfirmCancel = (bookingId) => {
    cancelBooking(bookingId);
    setBookingToCancel(null);
  };

  return (
    <section className="py-2 sm:py-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-3xl tracking-tight text-[var(--color-charcoal)] sm:text-4xl">
            My Bookings
          </h1>
          <p className="mt-1.5 text-sm text-[var(--color-charcoal)]/70">
            Keep track of the experiences you&apos;ve booked.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPreviewEmpty((prev) => !prev)}
          className="self-start cursor-pointer rounded-sm border border-black/15 bg-white/75 px-3.5 py-2 text-xs font-semibold text-[var(--color-charcoal)] transition-colors hover:bg-white sm:self-auto"
        >
          {previewEmpty ? 'Back to Bookings' : 'Preview Empty State'}
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Filter bookings by status"
        className="mt-8 flex items-center gap-6 overflow-x-auto border-b border-black/10"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveFilter(filter.key);
                if (previewEmpty) {
                  setPreviewEmpty(false);
                }
              }}
              className={`-mb-px cursor-pointer whitespace-nowrap border-b-2 pb-3 text-sm transition-colors ${
                isActive
                  ? 'border-[var(--color-terracotta)] font-semibold text-[var(--color-charcoal)]'
                  : 'border-transparent font-medium text-[var(--color-charcoal)]/60 hover:text-[var(--color-charcoal)]'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {filteredBookings.length > 0 ? (
        <div className="divide-y-0">
          {filteredBookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onRequestCancel={setBookingToCancel}
            />
          ))}
        </div>
      ) : (
        <BookingsEmptyState
          activeFilter={activeFilter}
          hasAnyBookings={!previewEmpty && normalizedBookings.length > 0}
          onResetFilter={() => setActiveFilter('all')}
        />
      )}

      <CancelBookingModal
        booking={bookingToCancel}
        onConfirm={handleConfirmCancel}
        onClose={() => setBookingToCancel(null)}
      />
    </section>
  );
}
