
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ImageOff } from 'lucide-react';
import { events } from '../data/events';

// Event Information Component
function EventInformation({ event }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="flex flex-col gap-8">

      {/* Event Image */}
      <div className="overflow-hidden rounded-sm border border-charcoal/20">
        {imageError ? (
          <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 bg-eucalyptus text-deep-petrol">
            <ImageOff size={48} />

            <p className="text-sm font-medium">
              Image unavailable
            </p>
          </div>
        ) : (
          <img
            src={event.image}
            alt={event.title}
            onError={() => setImageError(true)}
            className="block w-full aspect-[16/10] object-cover"
          />
        )}
      </div>

      {/* Event Information */}
      <div className="flex flex-col gap-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#97472D]">
          {event.category}
        </span>

        <h1 className="font-display text-[30px] leading-[36px] md:text-[44px] md:leading-[50px] tracking-[-0.25px] md:tracking-[-0.5px] font-normal text-[#272B29] text-balance">
          {event.title}
        </h1>

        <p className="text-[17px] leading-[27px] text-[#474741] text-pretty max-w-prose">
          {event.description}
        </p>
      </div>

      {/* Program & Organizer Context */}
      <div className="border-t border-[#C9C6BF] pt-6 grid grid-cols-12 gap-6">
        <div className="col-span-12 md:col-span-6 flex flex-col gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#474741]">
            Organizer
          </span>
          <p className="text-[16px] leading-[24px] font-semibold text-[#272B29]">
            {event.organizer}
          </p>
          {event.organizerBio && (
            <p className="text-[13px] leading-[20px] tracking-[0.1px] text-[#474741] text-pretty">
              {event.organizerBio}
            </p>
          )}
        </div>

        {event.whatToExpect && (
          <div className="col-span-12 md:col-span-6 flex flex-col gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#474741]">
              What to expect
            </span>
            <p className="text-[13px] leading-[20px] tracking-[0.1px] text-[#474741] text-pretty">
              {event.whatToExpect}
            </p>
          </div>
        )}
      </div>

    </div>
  );
}

// Booking Panel Component
function BookingPanel({ event }) {
  const hasCapacity =
    typeof event.spotsRemaining === 'number' && typeof event.capacity === 'number';
  const availabilityText = hasCapacity
    ? `${event.spotsRemaining} of ${event.capacity} remaining`
    : 'Not specified';

  const details = [
    { label: 'Date', value: event.date, tabular: true },
    { label: 'Time', value: event.time, tabular: true },
    { label: 'Location', value: event.location, tabular: false },
    { label: 'Availability', value: availabilityText, tabular: true },
  ];

  return (
    <aside className="lg:pl-6">
      <div className="flex flex-col gap-6 rounded-[4px] border border-[#C9C6BF] bg-white p-6 md:p-8">

        {/* Ticket Price */}
        <div className="flex items-baseline justify-between gap-4 border-b border-[#C9C6BF] pb-4">
          <div>
            <span className="block text-xs font-semibold tracking-[0.4px] text-[#474741]">
              Ticket price
            </span>

            <span className="font-display text-[34px] leading-[40px] tracking-[-0.25px] text-[#272B29] tabular-nums">
              {event.price === 0 ? 'Free' : `$${event.price}`}
            </span>

            {event.price > 0 && (
              <span className="ml-2 text-[13px] leading-[20px] text-[#474741]">
                per ticket
              </span>
            )}
          </div>

          {hasCapacity && (
            <span className="px-2.5 py-1 bg-[#C7D0C2] text-[#203B3A] rounded-[2px] text-xs font-semibold tracking-[0.4px] tabular-nums whitespace-nowrap">
              {event.spotsRemaining} spots left
            </span>
          )}
        </div>

        {/* Event Details */}
        <dl className="divide-y divide-[#C9C6BF]">
          {details.map((detail) => (
            <div
              key={detail.label}
              className="flex items-center justify-between gap-4 py-3.5"
            >
              <dt className="text-xs font-semibold tracking-[0.4px] text-[#474741]">
                {detail.label}
              </dt>

              <dd
                className={`text-right text-[15px] leading-[23px] text-[#272B29] ${
                  detail.tabular ? 'tabular-nums' : ''
                }`}
              >
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Booking Button */}
        <div className="flex flex-col gap-2 pt-1">
          <Link
            to={`/booking/${event.id}`}
            className="w-full rounded-[4px] bg-[#C66B4E] px-6 py-3.5 text-center text-[14px] leading-[20px] font-semibold tracking-[0.15px] text-[#1C1C17] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#203B3A]"
          >
            Book Your Spot
          </Link>

          <p className="text-center text-[13px] leading-[20px] tracking-[0.1px] text-[#474741]">
            Instant confirmation · Up to 5 tickets per reservation
          </p>
        </div>

      </div>
    </aside>
  );
}

// Main Event Details Page
export default function EventDetailsPage() {
  const { eventId } = useParams();

  const event = events.find(
    (event) => event.id === eventId
  );

  // Event Not Found
  if (!event) {
    return (
      <section className="py-20 text-center">
        <h1 className="font-display text-3xl text-[#272B29]">
          Event Not Found
        </h1>

        <p className="mt-3 text-[#474741]">
          The event you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block rounded-[4px] bg-[#203B3A] px-6 py-3 text-sm font-semibold text-[#F3F0E8]"
        >
          Back to Discover
        </Link>
      </section>
    );
  }

  return (
    <section className="pt-8 pb-20">

      {/* Back Navigation */}
      <div className="mb-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[14px] leading-[20px] font-semibold tracking-[0.15px] text-[#474741] transition-colors duration-150 hover:text-[#272B29]"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Back to Discover
        </Link>
      </div>

      {/* Page Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

        <div className="lg:col-span-7">
          <EventInformation
            key={event.id}
            event={event}
          />
        </div>

        <div className="lg:col-span-5">
          <BookingPanel event={event} />
        </div>

      </div>

    </section>
  );
}
