
import { Link } from 'react-router-dom'
import { navigation } from '../data/cafe'

const address = 'Grote Markt 15, 9060 Zelzate, Belgium'

const mapUrl =
  'https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Regina%2C+Grote+Markt+15%2C+9060+Zelzate'

function MapPinIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-1 h-4 w-4 shrink-0 text-[#ebca8d]/70"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-[#f6e9d6]/10 bg-[#17120f] text-[#f6e9d6]">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-0 md:px-10 md:pb-12">
        <div
          className="mx-auto mb-8 h-0.5 w-16 bg-[#ebca8d]/60"
          aria-hidden="true"
        />

        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-12">

          {/* Brand */}
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-[#ebca8d]">
              Café · Zelzate
            </p>

            <p className="mb-4 font-serif text-[1.75rem] font-bold leading-none tracking-tight text-[#f6e9d6] md:text-[2rem]">
              Café Regina
            </p>

            <p className="max-w-[360px] font-serif text-[15px] italic leading-[1.7] text-[#ddd2c5]/70">
              Café Regina is not only the oldest, but also the nicest café
              in Zelzate and the surrounding area. Come by and enjoy a
              good time!
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-[#ebca8d]">
              Contact
            </p>

            <div className="space-y-3 font-serif text-[13.5px] text-[#f6e9d6]/80">
              <div className="flex items-start gap-3">
                <MapPinIcon />

                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#ebca8d]"
                >
                  {address}
                </a>
              </div>
            </div>
          </div>

          {/* Opening hours */}
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-[#ebca8d]">
              Opening hours
            </p>

            <p className="max-w-[240px] font-serif text-[13.5px] leading-relaxed text-[#ddd2c5]/70">
              Please contact the café directly for the latest opening hours.
              We will publish the schedule here once it has been confirmed.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-[#ebca8d]">
              Explore
            </p>

            <nav
              className="grid grid-cols-2 gap-x-4 gap-y-2 font-serif text-[13.5px] text-[#f6e9d6]/80"
              aria-label="Footer navigation"
            >
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="transition-colors hover:text-[#ebca8d]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#f6e9d6]/10 pt-6 font-sans text-[10px] uppercase tracking-[0.18em] text-[#f6e9d6]/40 sm:flex-row">
          <p className="text-center sm:text-left">
            © {currentYear} Café Regina, Zelzate. All rights reserved.
          </p>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#f6e9d6]"
          >
            Find us in Zelzate
          </a>
        </div>
      </div>
    </footer>
  )
}
