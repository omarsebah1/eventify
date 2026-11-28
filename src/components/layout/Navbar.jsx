import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="border-b border-black/10 bg-[var(--color-limestone)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
        <Link
          to="/"
          className="font-[family-name:var(--font-display)] text-2xl tracking-tight text-[var(--color-charcoal)]"
        >
          Eventify
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-6 text-sm font-semibold">
          <Link
            to="/"
            className="text-[var(--color-charcoal)] hover:text-[var(--color-deep-petrol)]"
          >
            Discover
          </Link>
          <Link
            to="/#categories"
            className="text-[var(--color-charcoal)] hover:text-[var(--color-deep-petrol)]"
          >
            Categories
          </Link>
          <Link
            to="/my-bookings"
            className="text-[var(--color-charcoal)] hover:text-[var(--color-deep-petrol)]"
          >
            My Bookings
          </Link>
        </nav>
      </div>
    </header>
  );
}
