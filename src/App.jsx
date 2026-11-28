import { BookingProvider } from './context/BookingContext';
import AppRouter from './routes/AppRouter';

export default function App() {
  return (
    <BookingProvider>
      <AppRouter />
    </BookingProvider>
  );
}
