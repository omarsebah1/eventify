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
    <section className="pt-12 pb-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="font-[family-name:var(--font-display)] text-[30px] leading-[36px] md:text-[44px] md:leading-[50px] tracking-[-0.25px] md:tracking-[-0.5px] font-normal text-[#272B29]">
            My Bookings
          </h1>
          <p className="text-[17px] leading-[27px] text-[#474741]">
            Keep track of the experiences you&apos;ve booked.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPreviewEmpty((prev) => !prev)}
          className="self-start cursor-pointer rounded-[4px] border border-[#C9C6BF] bg-white px-3.5 py-2 text-[12px] leading-[16px] font-semibold tracking-[0.4px] text-[#474741] transition-colors hover:text-[#272B29] hover:border-[#203B3A] sm:self-auto"
        >
          {previewEmpty ? 'Back to Bookings' : 'Preview Empty State'}
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Filter bookings by status"
        className="mt-8 flex items-center gap-8 overflow-x-auto border-b border-[#C9C6BF]"
      >
        {FILTERS.map((filter, index) => {
          const isActive = activeFilter === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => {
                setActiveFilter(filter.key);
                if (previewEmpty) {
                  setPreviewEmpty(false);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                  e.preventDefault();
                  const nextIndex =
                    e.key === 'ArrowRight'
                      ? (index + 1) % FILTERS.length
                      : (index - 1 + FILTERS.length) % FILTERS.length;
                  setActiveFilter(FILTERS[nextIndex].key);
                  if (previewEmpty) {
                    setPreviewEmpty(false);
                  }
                }
              }}
              className={`-mb-px cursor-pointer whitespace-nowrap border-b-2 pb-3.5 text-[14px] leading-[20px] font-semibold tracking-[0.15px] transition-colors ${
                isActive
                  ? 'border-[#C66B4E] text-[#272B29]'
                  : 'border-transparent text-[#474741] hover:text-[#272B29]'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {filteredBookings.length > 0 ? (
        <ul className="mt-8 divide-y divide-[#C9C6BF] border-y border-[#C9C6BF]">
          {filteredBookings.map((booking) => (
            <li key={booking.id}>
              <BookingCard
                booking={booking}
                onRequestCancel={setBookingToCancel}
              />
            </li>
          ))}
        </ul>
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
