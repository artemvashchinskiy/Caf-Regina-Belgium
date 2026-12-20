
import { useState } from 'react'
import { prose } from '../data/cafe'

const address = 'Grote Markt 15, 9060 Zelzate, Belgium'

const mapsUrl =
  'https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Regina%2C+Grote+Markt+15%2C+9060+Zelzate'

const embedUrl =
  'https://www.google.com/maps?q=Caf%C3%A9+Regina%2C+Grote+Markt+15%2C+9060+Zelzate&output=embed'

function MapPinIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  )
}

function ClockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

export default function PracticalInfoSection() {
  const [showMap, setShowMap] = useState(false)

  return (
    <section className="relative overflow-hidden bg-[#17120f] px-5 py-16 sm:py-20 md:py-24">
      {/* Ambient decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[#9b6c3f]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-start gap-12 md:grid-cols-2 md:gap-16">

        {/* Left: Practical information */}
        <div>
          <div className="mb-5">
            <span className="inline-block border border-[#ebca8d]/40 bg-[#ebca8d]/10 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.2em] text-[#ebca8d]">
              Practical information
            </span>
          </div>

          <h2 className="font-serif text-3xl font-semibold leading-[1.08] tracking-tight text-[#f6e9d6] sm:text-4xl lg:text-5xl">
            Opening hours &amp;{' '}
            <span className="italic text-[#ebca8d]">location.</span>
          </h2>

          <p className="mt-5 max-w-md font-serif text-[16px] italic leading-relaxed text-[#ddd2c5]/70">
            Planning a visit? Find us in the heart of Zelzate.
            We look forward to welcoming you at Café Regina.
          </p>

          <div className="mb-6 mt-7 h-px w-16 bg-[#ebca8d]/60" />

          {/* Opening hours */}
          <div className="mb-9">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-[#ebca8d]/80">
                <ClockIcon />
              </span>
              <h3 className="font-serif text-xl text-[#f6e9d6]">
                Opening hours
              </h3>
            </div>

            <div className="border-l border-[#6c5c4d] pl-5">
              <p className={prose}>
                Please check directly with the café for the latest
                opening hours, as we don't yet have confirmed
                opening times to display here.
              </p>
            </div>
          </div>

          {/* Information tiles */}
          <div className="grid max-w-lg grid-cols-1 gap-4 sm:grid-cols-2">

            {/* Address */}
            <div className="border border-[#6c5c4d]/70 bg-[#201914] p-5 transition hover:border-[#ebca8d]/50">
              <div className="mb-4 flex items-center gap-3">
                <span className="text-[#ebca8d]">
                  <MapPinIcon />
                </span>
                <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#ddd2c5]/60">
                  Address
                </span>
              </div>

              <p className="font-serif text-[15px] leading-relaxed text-[#f6e9d6]">
                Café Regina
                <br />
                Grote Markt 15
                <br />
                9060 Zelzate
                <br />
                Belgium
              </p>
            </div>

            {/* Location */}
            <div className="border border-[#6c5c4d]/70 bg-[#201914] p-5 transition hover:border-[#ebca8d]/50">
              <div className="mb-4 flex items-center gap-3">
                <span className="text-[#ebca8d]">
                  <MapPinIcon />
                </span>
                <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#ddd2c5]/60">
                  Find us
                </span>
              </div>

              <p className="font-serif text-[15px] leading-relaxed text-[#f6e9d6]">
                In the heart of
                <br />
                Zelzate, Belgium.
              </p>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-xs text-[#ebca8d] transition hover:text-[#f6e9d6]"
              >
                Get directions
                <ArrowIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Right: Interactive map */}
        <div className="relative mt-3 md:mt-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 border border-[#ebca8d]/25 sm:-inset-3"
          />

          <div className="relative aspect-[4/3] overflow-hidden border border-[#6c5c4d]/70 bg-[#100d0b] shadow-2xl">

            {showMap ? (
              <iframe
                title="Map showing Café Regina in Zelzate"
                src={embedUrl}
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-[#30251c] to-[#100d0b] px-6 text-center">
                <div className="mb-5 text-[#ebca8d]">
                  <MapPinIcon />
                </div>

                <h3 className="font-serif text-2xl text-[#f6e9d6]">
                  Find Café Regina
                </h3>

                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#ddd2c5]/65">
                  Grote Markt 15, 9060 Zelzate, Belgium
                </p>

                <button
                  type="button"
                  onClick={() => setShowMap(true)}
                  className="mt-6 inline-flex min-h-11 items-center gap-3 border border-[#ebca8d]/60 px-5 py-3 text-sm text-[#ebca8d] transition hover:bg-[#ebca8d] hover:text-[#201914]"
                >
                  <MapPinIcon />
                  Show map
                </button>

                <p className="mt-4 max-w-xs text-[11px] leading-relaxed text-[#ddd2c5]/45">
                  Loading the map connects to Google Maps.
                  Alternatively, open directions directly.
                </p>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 text-xs text-[#ebca8d]/80 underline underline-offset-4 hover:text-[#f6e9d6]"
                >
                  Open in Google Maps
                </a>
              </div>
            )}
          </div>

          {/* Map address label */}
          <div className="relative mt-5 flex items-center justify-between gap-3 border border-[#6c5c4d]/60 bg-[#201914] p-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="shrink-0 text-[#ebca8d]">
                <MapPinIcon />
              </span>

              <div className="min-w-0">
                <p className="font-serif text-[15px] font-semibold text-[#f6e9d6]">
                  Café Regina
                </p>
                <p className="mt-1 truncate font-sans text-[10px] uppercase tracking-[0.12em] text-[#ddd2c5]/60">
                  Grote Markt 15 · Zelzate
                </p>
              </div>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Café Regina in Google Maps"
              className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#ebca8d]/40 text-[#ebca8d] transition hover:bg-[#ebca8d] hover:text-[#201914]"
            >
              <ArrowIcon />
            </a>
          </div>

          <div className="mt-5 flex items-center justify-end gap-3">
            <span className="h-px w-8 bg-[#ebca8d]/50" />
            <span className="font-serif text-[13px] italic text-[#ddd2c5]/60">
              We look forward to seeing you
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
