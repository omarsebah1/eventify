import { createContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'eventify_bookings';

export const BookingContext = createContext(null);

function loadStoredBookings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(loadStoredBookings);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage quota or serialization errors in restricted environments.
    }
  }, [bookings]);

  const addBooking = (newBooking) => {
    const bookingRecord = {
      id: newBooking.id || `EVF-${Date.now()}`,
      status: newBooking.status || 'upcoming',
      createdAt: newBooking.createdAt || new Date().toISOString(),
      ...newBooking,
    };

    setBookings((prevBookings) => [bookingRecord, ...prevBookings]);
    return bookingRecord;
  };

  const cancelBooking = (bookingId) => {
    setBookings((prevBookings) =>
      prevBookings.map((booking) =>
        booking.id === bookingId ? { ...booking, status: 'cancelled' } : booking
      )
    );
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking, cancelBooking }}>
      {children}
    </BookingContext.Provider>
  );
}
