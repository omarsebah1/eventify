import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { events } from '../data/events';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80';

const CATEGORIES = [
  { id: 'all', label: 'All Events' },
  { id: 'technology', label: 'Technology' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'business', label: 'Business' },
  { id: 'art', label: 'Art & Culture' },
];

function normalizeCategory(cat = '') {
  const lower = cat.toLowerCase();
  if (lower.includes('art') || lower.includes('culture')) return 'art';
  if (lower.includes('tech')) return 'technology';
  if (lower.includes('workshop')) return 'workshops';
  if (lower.includes('business')) return 'business';
  return lower;
}

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const [activeQuery, setActiveQuery] = useState('');

  const filteredEvents = useMemo(() => {
    const q = activeQuery.trim().toLowerCase();
    return events.filter((event) => {
      const catKey = normalizeCategory(event.category);
      const matchesCategory =
        selectedCategory === 'all' || catKey === selectedCategory;
      const matchesSearch =
        !q ||
        event.title?.toLowerCase().includes(q) ||
        event.description?.toLowerCase().includes(q) ||
        event.category?.toLowerCase().includes(q) ||
        event.location?.toLowerCase().includes(q) ||
        event.date?.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, activeQuery]);

  const featuredEvents = filteredEvents.slice(0, 3);
  const upcomingEvents = filteredEvents.slice(3);

  const handleSearch = (e) => {
    e.preventDefault();
    setActiveQuery(searchInput);
  };

  let feedbackText = `${events.length} curated events open for booking in December 2026.`;
  if (activeQuery.trim()) {
    feedbackText = `${filteredEvents.length} result${
      filteredEvents.length === 1 ? '' : 's'
    } matching "${activeQuery.trim()}".`;
  } else if (selectedCategory !== 'all') {
    feedbackText = `${filteredEvents.length} curated event${
      filteredEvents.length === 1 ? '' : 's'
    } shown.`;
  }

  return (
    <div className="bg-[#F3F0E8] text-[#272B29] font-[family-name:var(--font-body,'Manrope',sans-serif)] antialiased">
      {/* HERO */}
      <section className="pt-12 pb-20">
        <div className="grid grid-cols-12 gap-6 items-center">
          <div className="col-span-12 lg:col-span-7 lg:pr-8 flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <h1 className="font-[family-name:var(--font-display,'DM_Serif_Display',serif)] text-[32px] leading-[38px] md:text-[64px] md:leading-[68px] tracking-[-0.4px] md:tracking-[-0.75px] font-normal text-[#272B29] text-balance">
                Find your next experience.
              </h1>
              <p className="text-[17px] leading-[27px] text-[#474741] text-pretty max-w-prose">
                Discover gatherings, ideas, and experiences worth showing up for.
              </p>
            </div>

            <form
              onSubmit={handleSearch}
              className="mt-2 bg-white border border-[#C9C6BF] rounded-[4px] p-2 grid grid-cols-12 gap-2 items-center"
            >
              <label className="col-span-12 sm:col-span-9 flex items-center gap-2.5 px-3 py-2">
                <svg
                  className="w-4 h-4 text-[#787771] shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    if (e.target.value === '') setActiveQuery('');
                  }}
                  placeholder="Search events, workshops, or cities..."
                  aria-label="Search events"
                  className="w-full bg-transparent border-0 p-0 text-[#272B29] placeholder:text-[#787771] text-[15px] leading-[23px] focus:ring-0 focus:outline-none"
                />
              </label>

              <div className="col-span-12 sm:col-span-3 flex justify-end">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-5 py-3 bg-[#C66B4E] text-[#1C1C17] rounded-[4px] text-[14px] leading-[20px] font-semibold tracking-[0.15px] whitespace-nowrap transition-colors duration-150 ease-out hover:opacity-90 cursor-pointer"
                >
                  Search
                </button>
              </div>
            </form>

            <p
              aria-live="polite"
              className="text-[13px] leading-[20px] tracking-[0.1px] text-[#474741]"
            >
              {feedbackText}
            </p>
          </div>

          <div className="col-span-12 lg:col-span-5">
            <figure className="flex flex-col gap-2">
              <div className="overflow-hidden rounded-[2px] bg-[#E5E2DA] border border-[#C9C6BF]">
                <img
                  src={HERO_IMAGE}
                  alt="Diverse young professionals conversing at an evening design and technology salon"
                  className="w-full aspect-[3/4] max-h-[520px] object-cover object-center block"
                />
              </div>
              <figcaption className="flex items-center justify-between pt-1">
                <span className="text-[13px] leading-[20px] text-[#474741]">
                  Evening Design &amp; Tech Salon
                </span>
                <span className="text-[12px] leading-[16px] font-semibold tracking-[0.4px] text-[#272B29] tabular-nums whitespace-nowrap">
                  December 2026
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="scroll-mt-6 pb-12">
        <div
          role="tablist"
          aria-label="Event categories"
          className="flex items-center gap-8 border-b border-[#C9C6BF] overflow-x-auto"
        >
          {CATEGORIES.map((tab, index) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setSelectedCategory(tab.id)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                    e.preventDefault();
                    const nextIndex =
                      e.key === 'ArrowRight'
                        ? (index + 1) % CATEGORIES.length
                        : (index - 1 + CATEGORIES.length) % CATEGORIES.length;
                    setSelectedCategory(CATEGORIES[nextIndex].id);
                  }
                }}
                className={`pb-3.5 border-b-2 text-[14px] leading-[20px] font-semibold tracking-[0.15px] whitespace-nowrap transition-colors duration-150 ease-out cursor-pointer ${
                  isActive
                    ? 'border-[#C66B4E] text-[#272B29]'
                    : 'border-transparent text-[#474741] hover:text-[#272B29]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section className="pb-20">
        <div className="grid grid-cols-12 items-center gap-4 md:gap-6 mb-8">
          <div className="col-span-12 md:col-span-8">
            <h2 className="font-[family-name:var(--font-display,'DM_Serif_Display',serif)] text-[26px] leading-[32px] md:text-[34px] md:leading-[40px] tracking-[-0.25px] font-normal text-[#272B29]">
              Events worth your time
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:text-right">
            <span className="text-[13px] leading-[20px] text-[#474741]">
              {featuredEvents.length === 3
                ? 'Three featured gatherings'
                : `${featuredEvents.length} featured gathering${
                    featuredEvents.length === 1 ? '' : 's'
                  }`}
            </span>
          </div>
        </div>

        {filteredEvents.length === 0 ? (
          <div className="py-16 text-center border-y border-[#C9C6BF]">
            <p className="text-[17px] text-[#272B29]">
              No events match your current search or category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchInput('');
                setActiveQuery('');
              }}
              className="mt-4 px-5 py-2.5 bg-[#203B3A] text-[#F3F0E8] rounded-[4px] text-[14px] font-semibold cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-6 items-start">
            {featuredEvents[0] && (
              <article className="col-span-12 lg:col-span-6 flex flex-col gap-4 group">
                <Link
                  to={`/events/${featuredEvents[0].id}`}
                  className="block overflow-hidden rounded-[2px] bg-[#E5E2DA] border border-[#C9C6BF]"
                >
                  <img
                    src={featuredEvents[0].image}
                    alt={featuredEvents[0].title}
                    className="w-full aspect-[4/3] object-cover block transition-transform duration-200 ease-out group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] leading-[16px] font-semibold text-[#97472D] uppercase tracking-wider">
                      {featuredEvents[0].category}
                    </span>
                    <span className="text-[12px] leading-[16px] font-semibold text-[#474741] tabular-nums">
                      {featuredEvents[0].date}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display,'DM_Serif_Display',serif)] text-[26px] leading-[32px] tracking-[-0.15px] font-normal text-[#272B29]">
                    <Link
                      to={`/events/${featuredEvents[0].id}`}
                      className="hover:text-[#203B3A] transition-colors duration-150"
                    >
                      {featuredEvents[0].title}
                    </Link>
                  </h3>
                  <p className="text-[15px] leading-[23px] text-[#474741] text-pretty max-w-prose">
                    {featuredEvents[0].description}
                  </p>
                  <div className="pt-2 flex items-center justify-between border-t border-[#C9C6BF]">
                    <span className="text-[13px] leading-[20px] text-[#474741]">
                      {featuredEvents[0].location}
                    </span>
                    <span className="text-[14px] leading-[20px] font-semibold text-[#272B29] tabular-nums">
                      {featuredEvents[0].price === 0
                        ? 'Free'
                        : `$${featuredEvents[0].price}`}
                    </span>
                  </div>
                </div>
              </article>
            )}

            {featuredEvents[1] && (
              <article className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col gap-4 group">
                <Link
                  to={`/events/${featuredEvents[1].id}`}
                  className="block overflow-hidden rounded-[2px] bg-[#E5E2DA] border border-[#C9C6BF]"
                >
                  <img
                    src={featuredEvents[1].image}
                    alt={featuredEvents[1].title}
                    className="w-full aspect-[3/4] object-cover block transition-transform duration-200 ease-out group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-col gap-2">
                  <span className="text-[12px] leading-[16px] font-semibold text-[#97472D] uppercase tracking-wider">
                    {featuredEvents[1].category}
                  </span>
                  <h3 className="font-[family-name:var(--font-display,'DM_Serif_Display',serif)] text-[22px] leading-[28px] font-normal text-[#272B29]">
                    <Link
                      to={`/events/${featuredEvents[1].id}`}
                      className="hover:text-[#203B3A] transition-colors duration-150"
                    >
                      {featuredEvents[1].title}
                    </Link>
                  </h3>
                  <span className="text-[13px] leading-[20px] text-[#474741] tabular-nums">
                    {featuredEvents[1].date}
                  </span>
                  <div className="pt-2 flex items-center justify-between border-t border-[#C9C6BF]">
                    <span className="text-[13px] leading-[20px] text-[#474741]">
                      {featuredEvents[1].location}
                    </span>
                    <span className="text-[14px] leading-[20px] font-semibold text-[#272B29] tabular-nums">
                      {featuredEvents[1].price === 0
                        ? 'Free'
                        : `$${featuredEvents[1].price}`}
                    </span>
                  </div>
                </div>
              </article>
            )}

            {featuredEvents[2] && (
              <article className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col gap-4 group">
                <Link
                  to={`/events/${featuredEvents[2].id}`}
                  className="block overflow-hidden rounded-[2px] bg-[#E5E2DA] border border-[#C9C6BF]"
                >
                  <img
                    src={featuredEvents[2].image}
                    alt={featuredEvents[2].title}
                    className="w-full aspect-[16/9] object-cover block transition-transform duration-200 ease-out group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-col gap-2 bg-[#C7D0C2] p-4 rounded-[2px]">
                  <span className="text-[12px] leading-[16px] font-semibold text-[#203B3A] uppercase tracking-wider">
                    {featuredEvents[2].category}
                  </span>
                  <h3 className="font-[family-name:var(--font-display,'DM_Serif_Display',serif)] text-[22px] leading-[28px] font-normal text-[#203B3A]">
                    <Link
                      to={`/events/${featuredEvents[2].id}`}
                      className="hover:underline"
                    >
                      {featuredEvents[2].title}
                    </Link>
                  </h3>
                  <span className="text-[13px] leading-[20px] text-[#203B3A] tabular-nums">
                    {featuredEvents[2].date}
                  </span>
                  <div className="pt-2 mt-1 flex items-center justify-between border-t border-[#C9C6BF]">
                    <span className="text-[13px] leading-[20px] text-[#203B3A]">
                      {featuredEvents[2].location}
                    </span>
                    <span className="text-[14px] leading-[20px] font-semibold text-[#203B3A] tabular-nums">
                      {featuredEvents[2].price === 0
                        ? 'Free'
                        : `$${featuredEvents[2].price}`}
                    </span>
                  </div>
                </div>
              </article>
            )}
          </div>
        )}
      </section>

      {/* UPCOMING EVENTS */}
      {upcomingEvents.length > 0 && (
        <section className="pb-20">
          <div className="grid grid-cols-12 items-center gap-4 md:gap-6 mb-6">
            <div className="col-span-12 md:col-span-8">
              <h2 className="font-[family-name:var(--font-display,'DM_Serif_Display',serif)] text-[26px] leading-[32px] md:text-[34px] md:leading-[40px] tracking-[-0.25px] font-normal text-[#272B29]">
                Upcoming events
              </h2>
            </div>
            <div className="col-span-12 md:col-span-4 md:text-right">
              <span className="text-[12px] leading-[16px] font-semibold tracking-[0.4px] text-[#474741] tabular-nums">
                December 2026 – January 2027
              </span>
            </div>
          </div>

          <ul className="divide-y divide-[#C9C6BF] border-y border-[#C9C6BF]">
            {upcomingEvents.map((event) => (
              <li
                key={event.id}
                className="py-5 grid grid-cols-12 items-center gap-4 md:gap-6 hover:bg-white transition-colors duration-150 px-2 -mx-2"
              >
                <div className="col-span-6 md:col-span-3">
                  <span className="text-[12px] leading-[16px] font-semibold tracking-[0.4px] text-[#272B29] tabular-nums">
                    {event.date}
                  </span>
                </div>
                <div className="col-span-12 md:col-span-4 order-first md:order-none">
                  <Link
                    to={`/events/${event.id}`}
                    className="text-[18px] leading-[26px] tracking-[-0.1px] font-semibold text-[#272B29] hover:text-[#203B3A]"
                  >
                    {event.title}
                  </Link>
                </div>
                <div className="col-span-6 md:col-span-3">
                  <span className="text-[12px] leading-[16px] font-semibold tracking-[0.4px] text-[#474741]">
                    {event.category}
                  </span>
                </div>
                <div className="col-span-12 md:col-span-2 md:text-right">
                  <span className="text-[13px] leading-[20px] text-[#474741]">
                    {event.location}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}