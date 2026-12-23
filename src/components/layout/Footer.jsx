import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-[#C9C6BF] bg-[#F3F0E8]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12 py-8 grid grid-cols-12 items-center gap-4 md:gap-6">
        <div className="col-span-12 md:col-span-4">
          <span className="font-[family-name:var(--font-display,'DM_Serif_Display',serif)] text-[22px] leading-[28px] text-[#272B29]">
            Eventify
          </span>
        </div>

        <div className="col-span-12 md:col-span-4 flex md:justify-center gap-6">
          <Link
            to="/"
            className="text-[13px] leading-[20px] tracking-[0.1px] text-[#474741] hover:text-[#272B29] transition-colors duration-150 ease-out"
          >
            Discover
          </Link>
          <Link
            to="/my-bookings"
            className="text-[13px] leading-[20px] tracking-[0.1px] text-[#474741] hover:text-[#272B29] transition-colors duration-150 ease-out"
          >
            My Bookings
          </Link>
        </div>

        <div className="col-span-12 md:col-span-4 md:text-right">
          <p className="text-[13px] leading-[20px] tracking-[0.1px] text-[#474741]">
            © 2026 Omar Sebah. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}