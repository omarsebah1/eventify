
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

        <h1 className="font-display text-3xl md:text-[44px] leading-tight text-charcoal">
          {event.title}
        </h1>

        <p className="text-[17px] leading-relaxed text-charcoal/80">
          {event.description}
        </p>
      </div>

      {/* Organizer Information */}
      <div className="border-t border-charcoal/20 pt-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-charcoal/70">
          Organizer
        </span>

        <p className="mt-2 font-semibold">
          {event.organizer}
        </p>
      </div>

    </div>
  );
}

// Booking Panel Component
function BookingPanel({ event }) {
  const details = [
    { label: 'Date', value: event.date },
    { label: 'Time', value: event.time },
    { label: 'Location', value: event.location },
    { label: 'Availability', value: 'Not specified' },
  ];

  return (
    <aside className="lg:pl-6">
      <div className="flex flex-col gap-6 rounded-sm border border-charcoal/20 bg-white p-6 md:p-8">

        {/* Ticket Price */}
        <div className="border-b border-charcoal/20 pb-4">
          <span className="block text-xs text-charcoal/70">
            Ticket price
          </span>

          <span className="font-display text-[34px]">
            ${event.price}
          </span>

          <span className="ml-2 text-sm text-charcoal/70">
            per ticket
          </span>
        </div>

        {/* Event Details */}
        <dl className="divide-y divide-charcoal/20">
          {details.map((detail) => (
            <div
              key={detail.label}
              className="flex items-center justify-between gap-4 py-3.5"
            >
              <dt className="text-xs font-semibold text-charcoal/70">
                {detail.label}
              </dt>

              <dd className="text-right text-[15px]">
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Booking Button */}
        <div className="flex flex-col gap-2">
          <Link
            to={`/booking/${event.id}`}
            className="w-full rounded-sm bg-terracotta px-6 py-3.5 text-center text-sm font-semibold text-charcoal transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-deep-petrol"
          >
            Book Your Spot
          </Link>

          <p className="text-center text-xs text-charcoal/70">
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
      <section className="py-12 text-center">
        <h1 className="font-display text-3xl">
          Event Not Found
        </h1>

        <p className="mt-3 text-charcoal/70">
          The event you are looking for does not exist.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block rounded-sm bg-deep-petrol px-6 py-3 text-white"
        >
          Back to Discover
        </Link>
      </section>
    );
  }

  return (
    <section className="pb-10">

      {/* Back Navigation */}
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-charcoal/70 hover:text-deep-petrol"
      >
        <ArrowLeft size={18} />
        Back to Discover
      </Link>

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
