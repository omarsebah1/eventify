import { Link } from 'react-router-dom';

// Future responsibility: Fallback route for unmatched URLs.
// TODO: Style the 404 page to match the Eventify editorial design system if desired.

export default function NotFoundPage() {
  return (
    <section className="py-12">
      <h1 className="font-[family-name:var(--font-display)] text-3xl text-[var(--color-charcoal)]">
        404 — Page Not Found
      </h1>
      <p className="mt-3 text-sm text-[var(--color-charcoal)]/80">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block text-sm font-semibold text-[var(--color-deep-petrol)] underline"
      >
        Back to Discover
      </Link>
    </section>
  );
}
