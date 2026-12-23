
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
          <p className="font-semibold text-[#272B29]">
            General Admission
          </p>

          <p className="text-[13px] leading-[20px] text-[#474741] tabular-nums">
            {price === 0 ? 'Free admission' : `$${price} per ticket`} · Min 1, Max 5
          </p>
        </div>

        <div className="inline-flex items-center rounded-[4px] border border-[#C9C6BF] bg-white">
          <button
            type="button"
            aria-label="Decrease ticket quantity"
            disabled={quantity <= 1}
            onClick={() =>
              setQuantity((prev) => Math.max(1, prev - 1))
            }
            className="flex h-10 w-10 items-center justify-center text-[#272B29] hover:bg-[#E5E2DA] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <Minus size={18} aria-hidden="true" />
          </button>

          <span
            aria-live="polite"
            className="w-10 text-center text-[14px] font-semibold text-[#272B29] tabular-nums"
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
            className="flex h-10 w-10 items-center justify-center text-[#272B29] hover:bg-[#E5E2DA] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            <Plus size={18} aria-hidden="true" />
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
      <div className="flex flex-col gap-4 rounded-[4px] border border-[#C9C6BF] bg-white p-6">

        <div className="flex items-start gap-4">
          <EventImage event={event} />

          <div className="min-w-0">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#97472D]">
              {event.category}
            </span>

            <h2 className="mt-1 font-display text-[22px] leading-[28px] text-[#272B29]">
              {event.title}
            </h2>

            <p className="mt-1 text-[13px] leading-[20px] text-[#474741] tabular-nums">
              {event.date} · {event.time}
            </p>

            <p className="text-[13px] leading-[20px] text-[#474741]">
              {event.location}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-[#C9C6BF] pt-4">
          <div className="flex justify-between gap-4 text-[15px] leading-[23px]">
            <span className="text-[#474741]">Ticket quantity</span>
            <span className="text-[#272B29] tabular-nums">{quantity}</span>
          </div>

          <div className="flex justify-between gap-4 text-[15px] leading-[23px]">
            <span className="text-[#474741]">Price per ticket</span>
            <span className="text-[#272B29] tabular-nums">
              {event.price === 0 ? 'Free' : `$${event.price}`}
            </span>
          </div>

          <div className="mt-1 flex items-baseline justify-between border-t border-[#C9C6BF] pt-3">
            <span className="text-[18px] leading-[26px] font-semibold text-[#272B29]">
              Total price
            </span>

            <span
              aria-live="polite"
              className="font-display text-[26px] leading-[32px] text-[#272B29] tabular-nums"
            >
              {totalPrice === 0 ? 'Free' : `$${totalPrice}`}
            </span>
          </div>
        </div>

      </div>
    </aside>
  );
}

// Successful booking confirmation
function BookingConfirmation({ event, booking }) {
  const ticketLabel =
    booking.quantity === 1 ? '1 ticket' : `${booking.quantity} tickets`;

  const details = [
    { label: 'Event', value: event.title, tabular: false },
    { label: 'Booking reference', value: booking.id, tabular: true },
    { label: 'Number of tickets', value: ticketLabel, tabular: true },
    { label: 'Event date', value: `${event.date} · ${event.time}`, tabular: true },
    {
      label: 'Total price',
      value: booking.totalPrice === 0 ? 'Free' : `$${booking.totalPrice}`,
      tabular: true,
    },
  ];

  return (
    <section className="pt-8 pb-20">
      <div className="mx-auto flex max-w-2xl flex-col gap-6 rounded-[4px] border border-[#C9C6BF] bg-white p-6 md:p-8">

        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#C7D0C2] text-[#203B3A]">
            <Check size={20} aria-hidden="true" />
          </span>

          <span className="text-xs font-semibold uppercase tracking-wider text-[#474741]">
            Reservation Confirmed
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="font-display text-[30px] leading-[36px] md:text-[44px] md:leading-[50px] tracking-[-0.25px] md:tracking-[-0.5px] font-normal text-[#272B29]">
            Your spot is confirmed!
          </h1>

          <p className="text-[15px] leading-[23px] text-[#474741]">
            We&apos;ve reserved your seats for {event.title}. You can view or manage your reservation anytime in My Bookings.
          </p>
        </div>

        <dl className="divide-y divide-[#C9C6BF] border-y border-[#C9C6BF]">
          {details.map((detail) => (
            <div
              key={detail.label}
              className="flex flex-wrap items-center justify-between gap-3 py-3.5"
            >
              <dt className="text-xs font-semibold tracking-[0.4px] text-[#474741]">
                {detail.label}
              </dt>

              <dd
                className={`break-all text-[15px] leading-[23px] font-medium text-[#272B29] ${
                  detail.tabular ? 'tabular-nums' : ''
                }`}
              >
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <Link
            to="/my-bookings"
            className="inline-flex items-center justify-center rounded-[4px] bg-[#203B3A] px-6 py-3 text-center text-[14px] leading-[20px] font-semibold text-[#F3F0E8] transition-colors hover:bg-[#272B29]"
          >
            View My Bookings
          </Link>

          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-[4px] border border-[#C9C6BF] bg-white px-5 py-3 text-center text-[14px] leading-[20px] font-semibold text-[#272B29] transition-colors hover:border-[#203B3A]"
          >
            Back to Discover
          </Link>
        </div>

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
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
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
    <section className="pt-8 pb-20">

      {/* Back navigation */}
      <div className="mb-8">
        <Link
          to={`/events/${event.id}`}
          className="inline-flex items-center gap-2 text-[14px] leading-[20px] font-semibold tracking-[0.15px] text-[#474741] transition-colors duration-150 hover:text-[#272B29]"
        >
          <ArrowLeft size={18} aria-hidden="true" />
          Back to Event Details
        </Link>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">

        {/* Left column */}
        <div className="flex flex-col gap-8 lg:col-span-7">

          <div className="flex flex-col gap-2">
            <h1 className="font-display text-[30px] leading-[36px] md:text-[44px] md:leading-[50px] tracking-[-0.25px] md:tracking-[-0.5px] font-normal text-[#272B29]">
              Complete Your Booking
            </h1>

            <p className="text-[15px] leading-[23px] text-[#474741]">
              Enter your details below to reserve your seat.
              No payment card is required at this step.
            </p>
          </div>

          {/* Booking error */}
          {bookingError && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-[4px] border border-[#97472D] bg-white p-4 text-[#97472D]"
            >
              <AlertCircle size={22} className="shrink-0" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="text-[16px] leading-[24px] font-semibold text-[#272B29]">
                  We couldn&apos;t complete your reservation
                </span>
                <p className="text-[13px] leading-[20px] text-[#474741]">
                  {bookingError}
                </p>
              </div>
            </div>
          )}

          {/* Booking form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-8 rounded-[4px] border border-[#C9C6BF] bg-white p-6 md:p-8"
          >

            <div className="flex flex-col gap-6">
              <h2 className="border-b border-[#C9C6BF] pb-3 font-display text-[22px] leading-[28px] text-[#272B29]">
                Attendee details
              </h2>

              {/* Full name */}
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold tracking-[0.4px] text-[#272B29]">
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
                  className={`w-full rounded-[4px] border bg-white px-3.5 py-2.5 text-[15px] leading-[23px] text-[#272B29] placeholder:text-[#787771] outline-none focus:border-[#203B3A] focus:ring-1 focus:ring-[#203B3A] ${
                    errors.fullName
                      ? 'border-[#97472D]'
                      : 'border-[#C9C6BF]'
                  }`}
                />

                {errors.fullName && (
                  <span
                    id="name-error"
                    role="alert"
                    className="text-[13px] leading-[20px] text-[#97472D]"
                  >
                    {errors.fullName}
                  </span>
                )}
              </label>

              {/* Email */}
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold tracking-[0.4px] text-[#272B29]">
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
                  className={`w-full rounded-[4px] border bg-white px-3.5 py-2.5 text-[15px] leading-[23px] text-[#272B29] placeholder:text-[#787771] outline-none focus:border-[#203B3A] focus:ring-1 focus:ring-[#203B3A] ${
                    errors.email
                      ? 'border-[#97472D]'
                      : 'border-[#C9C6BF]'
                  }`}
                />

                {errors.email && (
                  <span
                    id="email-error"
                    role="alert"
                    className="text-[13px] leading-[20px] text-[#97472D]"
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
              <p role="alert" className="text-[13px] leading-[20px] text-[#97472D]">
                {errors.quantity}
              </p>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="w-full cursor-pointer rounded-[4px] bg-[#C66B4E] px-6 py-3.5 text-center text-[14px] leading-[20px] font-semibold tracking-[0.15px] text-[#1C1C17] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#203B3A]"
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
      <section className="py-20 text-center">
        <h1 className="font-display text-3xl text-[#272B29]">
          Event Not Found
        </h1>

        <p className="mt-3 text-[#474741]">
          The event you want to book does not exist.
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
    <BookingContent
      key={event.id}
      event={event}
    />
  );
}
