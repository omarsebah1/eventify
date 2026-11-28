import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import BookingPage from '../pages/BookingPage';
import EventDetailsPage from '../pages/EventDetailsPage';
import HomePage from '../pages/HomePage';
import MyBookingsPage from '../pages/MyBookingsPage';
import NotFoundPage from '../pages/NotFoundPage';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="events/:eventId" element={<EventDetailsPage />} />
          <Route path="booking/:eventId" element={<BookingPage />} />
          <Route path="my-bookings" element={<MyBookingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
