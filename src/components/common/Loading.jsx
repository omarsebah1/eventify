export default function Loading({ message = 'Loading...' }) {
  return (
    <div className="py-12 text-center text-sm text-[var(--color-charcoal)]">
      {message}
    </div>
  );
}
