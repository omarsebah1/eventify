# Eventify

Eventify is a collaborative React frontend application for discovering curated events, viewing event details, reserving tickets, and managing bookings.

## Technology Stack

- **React** (ES6+ JavaScript)
- **Vite**
- **Tailwind CSS**
- **React Router DOM**
- **React Context API**
- **Browser Local Storage**

## Installation

1. Install dependencies:

   ```bash
   npm install
   ```

## Development Server

Start the local development server on port 3000:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## Available Routes

| Route | Page Component | Purpose |
| --- | --- | --- |
| `/` | `HomePage` | Event discovery, search, categories, and featured events |
| `/events/:eventId` | `EventDetailsPage` | Event information and booking navigation |
| `/booking/:eventId` | `BookingPage` | Attendee form, ticket selection, validation, and confirmation |
| `/my-bookings` | `MyBookingsPage` | Booking listing, status filtering, and cancellation |
| `*` | `NotFoundPage` | 404 fallback page |

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── common/
│   │   └── Loading.jsx
│   └── layout/
│       ├── Footer.jsx
│       ├── MainLayout.jsx
│       └── Navbar.jsx
├── context/
│   └── BookingContext.jsx
├── data/
│   └── events.js
├── hooks/
│   └── useBookings.js
├── pages/
│   ├── BookingPage.jsx
│   ├── EventDetailsPage.jsx
│   ├── HomePage.jsx
│   ├── MyBookingsPage.jsx
│   └── NotFoundPage.jsx
├── routes/
│   └── AppRouter.jsx
├── utils/
├── App.jsx
├── index.css
└── main.jsx
```

## Team Development Notes

- **UI References**: Reference the HTML files inside `design/` (`Eventify___Homepage__Desktop_.html`, `Eventify___Event_Details.html`, `Eventify___Booking_Flow.html`, `Eventify___My_Bookings.html`) when implementing each page. Do not modify files in `design/`.
- **Design Tokens**: Brand color CSS variables (`--color-limestone`, `--color-deep-petrol`, `--color-terracotta`, `--color-eucalyptus`, `--color-charcoal`) are defined in `src/index.css` and available both as CSS variables and Tailwind theme tokens.
- **State & Persistence**: Use the `useBookings()` hook from `src/hooks/useBookings.js` to read `bookings` and call `addBooking()` or `cancelBooking()`. Changes automatically sync with `localStorage`.
- **Sample Data**: Import `{ events }` from `src/data/events.js` so all pages reference consistent event IDs and metadata.
- **Collaboration**: Keep page implementations isolated inside their respective files under `src/pages/` to avoid merge conflicts.
