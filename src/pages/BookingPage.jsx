
import { useState, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Minus,
  Plus,
  Check,
  ImageOff,
  AlertCircle,
} from 'lucide-react';

import { events } from '../data/events';
import { useBookings } from '../hooks/useBookings';

// Event image with fallback
function EventImage({ event }) {
  const [imageError, setImageError] = useState(false);

  return imageError ? (
    <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-sm bg-eucalyptus text-deep-petrol">
      <ImageOff size={28} />
    </div>
  ) : (
    <img
      src={event.image}
      alt={event.title}
      onError={() => setImageError(true)}
      className="h-24 w-24 shrink-0 rounded-sm border border-charcoal/20 object-cover"
    />
  );
}

// Ticket quantity selector
function TicketSelector({ quantity, setQuantity, price }) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="border-b border-charcoal/20 pb-3 font-display text-[22px]">
        Ticket selection
      </h2>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-semibold">
            General Admission
          </p>

          <p className="text-sm text-charcoal/70">
            ${price} per ticket · Min 1, Max 5
          </p>
        </div>

        <div className="inline-flex items-center rounded-sm border border-charcoal/20">
          <button
            type="button"
            aria-label="Decrease ticket quantity"
            disabled={quantity <= 1}
            onClick={() =>
              setQuantity((prev) => Math.max(1, prev - 1))
            }
            className="flex h-10 w-10 items-center justify-center hover:bg-eucalyptus disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus size={18} />
          </button>

          <span
            aria-live="polite"
            className="w-10 text-center font-semibold"
          >
            {quantity}
          </span>

          <button
            type="button"
            aria-label="Increase ticket quantity"
            disabled={quantity >= 5}
            onClick={() =>
              setQuantity((prev) => Math.min(5, prev + 1))
            }
            className="flex h-10 w-10 items-center justify-center hover:bg-eucalyptus disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

// Booking summary component
function BookingSummary({ event, quantity }) {
  const totalPrice = event.price * quantity;

  return (
    <aside className="lg:pl-6">
      <div className="flex flex-col gap-4 rounded-sm border border-charcoal/20 bg-white p-6">

        <div className="flex items-start gap-4">
          <EventImage event={event} />

          <div className="min-w-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#97472D]">
              {event.category}
            </span>

            <h2 className="mt-1 font-display text-[22px]">
              {event.title}
            </h2>

            <p className="mt-1 text-sm text-charcoal/70">
              {event.date} · {event.time}
            </p>

            <p className="text-sm text-charcoal/70">
              {event.location}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-charcoal/20 pt-4">
          <div className="flex justify-between gap-4 text-sm">
            <span>Ticket quantity</span>
            <span>{quantity}</span>
          </div>

          <div className="flex justify-between gap-4 text-sm">
            <span>Price per ticket</span>
            <span>${event.price}</span>
          </div>

          <div className="flex items-center justify-between border-t border-charcoal/20 pt-3">
            <span className="text-lg font-semibold">
              Total price
            </span>

            <span
              aria-live="polite"
              className="font-display text-[26px]"
            >
              ${totalPrice}
            </span>
          </div>
        </div>

      </div>
    </aside>
  );
}

// Successful booking confirmation
function BookingConfirmation({ event, booking }) {
  const details = [
    { label: 'Event', value: event.title },
    { label: 'Booking reference', value: booking.id },
    { label: 'Number of tickets', value: booking.quantity },
    { label: 'Event date', value: `${event.date} · ${event.time}` },
    { label: 'Total price', value: `$${booking.totalPrice}` },
  ];

  return (
    <section className="mx-auto flex max-w-2xl flex-col gap-6 rounded-sm border border-charcoal/20 bg-white p-6 md:p-8">

      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-sm bg-eucalyptus text-deep-petrol">
          <Check size={22} />
        </span>

        <span className="text-xs font-semibold uppercase tracking-wider">
          Reservation Confirmed
        </span>
      </div>

      <div>
        <h1 className="font-display text-3xl md:text-[44px] leading-tight">
          Your spot is confirmed!
        </h1>

        <p className="mt-3 text-sm text-charcoal/70">
          Your reservation has been created successfully.
          You can view it in My Bookings.
        </p>
      </div>

      <dl className="divide-y divide-charcoal/20 border-y border-charcoal/20">
        {details.map((detail) => (
          <div
            key={detail.label}
            className="flex flex-wrap items-center justify-between gap-3 py-3.5"
          >
            <dt className="text-xs font-semibold text-charcoal/70">
              {detail.label}
            </dt>

            <dd className="break-all text-sm font-medium">
              {detail.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/my-bookings"
          className="rounded-sm bg-deep-petrol px-6 py-3 text-center text-sm font-semibold text-white"
        >
          View My Bookings
        </Link>

        <Link
          to="/"
          className="rounded-sm border border-charcoal/20 px-6 py-3 text-center text-sm font-semibold"
        >
          Back to Discover
        </Link>
      </div>

    </section>
  );
}

// Booking form and business logic
function BookingContent({ event }) {
  const { addBooking } = useBookings();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [errors, setErrors] = useState({});
  const [bookingError, setBookingError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const submittedRef = useRef(false);

  function validateForm() {
    const newErrors = {};

    if (fullName.trim().length < 2) {
      newErrors.fullName =
        'Please enter your full name (at least 2 characters).';
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      newErrors.email =
        'Please enter a valid email address.';
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 5) {
      newErrors.quantity =
        'Ticket quantity must be between 1 and 5.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (submittedRef.current) return;

    setBookingError('');

    if (!validateForm()) return;

    submittedRef.current = true;

    try {
      const booking = addBooking({
        eventId: event.id,
        eventTitle: event.title,
        attendeeName: fullName.trim(),
        attendeeEmail: email.trim(),
        quantity,
        price: event.price,
        totalPrice: event.price * quantity,
      });

      setConfirmedBooking(booking);
    } catch {
      submittedRef.current = false;

      setBookingError(
        'We could not complete your reservation. Please try again.'
      );
    }
  }

  if (confirmedBooking) {
    return (
      <BookingConfirmation
        event={event}
        booking={confirmedBooking}
      />
    );
  }

  return (
    <section className="pb-10">

      {/* Back navigation */}
      <Link
        to={`/events/${event.id}`}
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-charcoal/70 hover:text-deep-petrol"
      >
        <ArrowLeft size={18} />
        Back to Event Details
      </Link>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

        {/* Left column */}
        <div className="flex flex-col gap-8 lg:col-span-7">

          <div>
            <h1 className="font-display text-3xl md:text-[44px] leading-tight">
              Complete Your Booking
            </h1>

            <p className="mt-3 text-[15px] text-charcoal/70">
              Enter your details below to reserve your seat.
              No payment card is required at this step.
            </p>
          </div>

          {/* Booking error */}
          {bookingError && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-sm border border-[#97472D] bg-white p-4 text-[#97472D]"
            >
              <AlertCircle size={22} className="shrink-0" />
              <p className="text-sm">{bookingError}</p>
            </div>
          )}

          {/* Booking form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-8 rounded-sm border border-charcoal/20 bg-white p-6 md:p-8"
          >

            <div className="flex flex-col gap-6">
              <h2 className="border-b border-charcoal/20 pb-3 font-display text-[22px]">
                Attendee details
              </h2>

              {/* Full name */}
              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold">
                  Full Name
                </span>

                <input
                  type="text"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);

                    setErrors((prev) => ({
                      ...prev,
                      fullName: '',
                    }));
                  }}
                  placeholder="Full Name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={
                    errors.fullName ? 'name-error' : undefined
                  }
                  className={`w-full rounded-sm border px-3.5 py-2.5 text-[15px] outline-none focus:ring-1 focus:ring-deep-petrol ${
                    errors.fullName
                      ? 'border-[#97472D]'
                      : 'border-charcoal/30'
                  }`}
                />

                {errors.fullName && (
                  <span
                    id="name-error"
                    role="alert"
                    className="text-sm text-[#97472D]"
                  >
                    {errors.fullName}
                  </span>
                )}
              </label>

              {/* Email */}
              <label className="flex flex-col gap-2">
                <span className="text-xs font-semibold">
                  Email Address
                </span>

                <input
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);

                    setErrors((prev) => ({
                      ...prev,
                      email: '',
                    }));
                  }}
                  placeholder="name@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? 'email-error' : undefined
                  }
                  className={`w-full rounded-sm border px-3.5 py-2.5 text-[15px] outline-none focus:ring-1 focus:ring-deep-petrol ${
                    errors.email
                      ? 'border-[#97472D]'
                      : 'border-charcoal/30'
                  }`}
                />

                {errors.email && (
                  <span
                    id="email-error"
                    role="alert"
                    className="text-sm text-[#97472D]"
                  >
                    {errors.email}
                  </span>
                )}
              </label>
            </div>

            {/* Ticket quantity */}
            <TicketSelector
              quantity={quantity}
              setQuantity={setQuantity}
              price={event.price}
            />

            {errors.quantity && (
              <p role="alert" className="text-sm text-[#97472D]">
                {errors.quantity}
              </p>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="w-full rounded-sm bg-terracotta px-6 py-3.5 text-center text-sm font-semibold text-charcoal transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-deep-petrol"
            >
              Confirm Booking
            </button>

          </form>
        </div>

        {/* Right column */}
        <div className="lg:col-span-5">
          <BookingSummary
            event={event}
            quantity={quantity}
          />
        </div>

      </div>
    </section>
  );
}

// Main booking page
export default function BookingPage() {
  const { eventId } = useParams();

  const event = events.find(
    (event) => event.id === eventId
  );

  if (!event) {
    return (
      <section className="py-12 text-center">
        <h1 className="font-display text-3xl">
          Event Not Found
        </h1>

        <p className="mt-3 text-charcoal/70">
          The event you want to book does not exist.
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
    <BookingContent
      key={event.id}
      event={event}
    />
  );
}
