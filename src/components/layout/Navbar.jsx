import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
const isDiscoverActive = location.pathname === '/' && !location.hash;
  const isCategoriesActive = location.pathname === '/' && location.hash === '#categories';  const isBookingsActive = location.pathname === '/my-bookings';

  return (
    <header className="border-b border-[#C9C6BF] bg-[#F3F0E8]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12 py-5 grid grid-cols-12 items-center gap-4 md:gap-6">
        {/* Logo */}
        <div className="col-span-6 md:col-span-4 flex items-center">
          <Link
            to="/"
className="font-[family-name:var(--font-display,'DM_Serif_Display',serif)] text-[26px] leading-[32px] tracking-[-0.15px] text-[#272B29] min-w-0">            Eventify
          </Link>
        </div>

        {/* Center Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex md:col-span-5 justify-center">
          <ul className="flex items-center gap-8">
            <li>
              <Link
                to="/"
                className={`text-[14px] leading-[20px] font-semibold tracking-[0.15px] pb-1.5 border-b-2 transition-colors duration-150 ease-out ${
                  isDiscoverActive
                    ? 'text-[#272B29] border-[#C66B4E]'
                    : 'text-[#474741] border-transparent hover:text-[#272B29]'
                }`}
              >
                Discover
              </Link>
            </li>
            <li>
              <a
                href="/#categories"
                className={`text-[14px] leading-[20px] font-semibold tracking-[0.15px] pb-1.5 border-b-2 transition-colors duration-150 ease-out ${
                  isCategoriesActive
                    ? 'text-[#272B29] border-[#C66B4E]'
                    : 'text-[#474741] border-transparent hover:text-[#272B29]'
                }`}
              >
                Categories
              </a>
            </li>
            <li>
              <Link
                to="/my-bookings"
                className={`text-[14px] leading-[20px] font-semibold tracking-[0.15px] pb-1.5 border-b-2 transition-colors duration-150 ease-out ${
                  isBookingsActive
                    ? 'text-[#272B29] border-[#C66B4E]'
                    : 'text-[#474741] border-transparent hover:text-[#272B29]'
                }`}
              >
                My Bookings
              </Link>
            </li>
          </ul>
        </nav>

        {/* Right Meta (Dec 2026) */}
        <div className="col-span-6 md:col-span-3 flex items-center justify-end gap-4">
          <Link
            to="/my-bookings"
            className="md:hidden text-[12px] leading-[16px] font-semibold text-[#474741]"
          >
            My Bookings
          </Link>
          <span className="hidden md:inline text-[12px] leading-[16px] font-semibold tracking-[0.4px] text-[#474741] tabular-nums whitespace-nowrap">
            Dec 2026
          </span>
        </div>
      </div>
    </header>
  );
}