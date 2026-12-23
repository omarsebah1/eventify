import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="py-20">
      <div className="mx-auto flex max-w-xl flex-col items-center rounded-[4px] border border-[#C9C6BF] bg-white px-6 py-16 text-center">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#97472D]">
          Error 404
        </span>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-[30px] leading-[36px] md:text-[34px] md:leading-[40px] text-[#272B29]">
          Page Not Found
        </h1>
        <p className="mt-3 max-w-md text-[15px] leading-[23px] text-[#474741]">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-[4px] bg-[#203B3A] px-6 py-3 text-[14px] leading-[20px] font-semibold text-[#F3F0E8] transition-colors hover:bg-[#272B29]"
        >
          Back to Discover
        </Link>
      </div>
    </section>
  );
}
