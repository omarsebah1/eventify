import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDiscoverActive =
    (location.pathname === '/' && !location.hash) ||
    location.pathname.startsWith('/events/') ||
    location.pathname.startsWith('/booking/');
  const isCategoriesActive = location.pathname === '/' && location.hash === '#categories';
  const isBookingsActive = location.pathname === '/my-bookings';

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className="border-b border-[#C9C6BF] bg-[#F3F0E8]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12 py-5 grid grid-cols-12 items-center gap-4 md:gap-6">
        {/* Logo */}
        <div className="col-span-6 md:col-span-4 flex items-center">
          <Link
            to="/"
            className="font-[family-name:var(--font-display,'DM_Serif_Display',serif)] text-[26px] leading-[32px] tracking-[-0.15px] text-[#272B29] min-w-0"
          >
            Eventify
          </Link>
        </div>

        {/* Center Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex md:col-span-5 justify-center">
          <ul className="flex items-center gap-8">
            <li>
              <Link
                to="/"
                aria-current={isDiscoverActive ? 'page' : undefined}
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
              <Link
                to="/#categories"
                aria-current={isCategoriesActive ? 'location' : undefined}
                className={`text-[14px] leading-[20px] font-semibold tracking-[0.15px] pb-1.5 border-b-2 transition-colors duration-150 ease-out ${
                  isCategoriesActive
                    ? 'text-[#272B29] border-[#C66B4E]'
                    : 'text-[#474741] border-transparent hover:text-[#272B29]'
                }`}
              >
                Categories
              </Link>
            </li>
            <li>
              <Link
                to="/my-bookings"
                aria-current={isBookingsActive ? 'page' : undefined}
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

        {/* Right Meta (Dec 2026) & Mobile Menu Toggle */}
        <div className="col-span-6 md:col-span-3 flex items-center justify-end gap-4">
          <Link
            to={isBookingsActive ? '/' : '/my-bookings'}
            className="md:hidden text-[12px] leading-[16px] font-semibold text-[#474741] hover:text-[#272B29] whitespace-nowrap"
          >
            {isBookingsActive ? 'Discover' : 'My Bookings'}
          </Link>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 bg-white text-[#272B29] border border-[#C9C6BF] rounded-[4px] cursor-pointer hover:border-[#203B3A] transition-colors"
          >
            {mobileMenuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
          <span className="hidden md:inline text-[12px] leading-[16px] font-semibold tracking-[0.4px] text-[#474741] tabular-nums whitespace-nowrap">
            Dec 2026
          </span>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#C9C6BF] px-5 py-4 bg-white"
        >
          <ul className="flex flex-col gap-2">
            <li>
              <Link
                to="/"
                aria-current={isDiscoverActive ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-1.5 text-[14px] leading-[20px] font-semibold pl-3 border-l-2 transition-colors ${
                  isDiscoverActive
                    ? 'text-[#272B29] border-[#C66B4E]'
                    : 'text-[#474741] border-transparent hover:text-[#272B29]'
                }`}
              >
                Discover
              </Link>
            </li>
            <li>
              <Link
                to="/#categories"
                aria-current={isCategoriesActive ? 'location' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-1.5 text-[14px] leading-[20px] font-semibold pl-3 border-l-2 transition-colors ${
                  isCategoriesActive
                    ? 'text-[#272B29] border-[#C66B4E]'
                    : 'text-[#474741] border-transparent hover:text-[#272B29]'
                }`}
              >
                Categories
              </Link>
            </li>
            <li>
              <Link
                to="/my-bookings"
                aria-current={isBookingsActive ? 'page' : undefined}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-1.5 text-[14px] leading-[20px] font-semibold pl-3 border-l-2 transition-colors ${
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
      )}
    </header>
  );
}