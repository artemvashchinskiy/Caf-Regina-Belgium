
import { Link } from 'react-router-dom'
import { prose } from '../../data/cafe'

export default function CafeStorySection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#201914] px-5 py-16 sm:py-20 md:py-24">
      {/* Ambient background details */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-[#9b6c3f]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#ebca8d]/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-14">

        {/* Left: Story */}
        <div>
          <div className="mb-5">
            <span className="inline-block border border-[#ebca8d]/40 bg-[#ebca8d]/10 px-3 py-1 font-sans text-[10px] uppercase tracking-[0.2em] text-[#ebca8d]">
              Our story
            </span>
          </div>

          <h2 className="max-w-xl font-serif text-3xl font-semibold leading-[1.08] tracking-tight text-[#f6e9d6] sm:text-4xl lg:text-5xl">
            A familiar place on the heart of Zelzate.
          </h2>

          <div className="mb-7 mt-5 h-px w-16 bg-[#ebca8d]" />

          <p className="mb-4 max-w-prose font-serif text-[15px] leading-[1.8] text-[#ddd2c5]">
            Café Regina is not only the oldest, but also the nicest café
            in Zelzate and the surrounding area. A welcoming place where
            people can meet, relax and enjoy a good time together.
          </p>

          <p className="mb-7 max-w-prose font-serif text-[15px] leading-[1.8] text-[#ddd2c5]/80">
            Whether you are stopping by for a refreshing drink, discovering
            something from our selection or simply meeting friends, we
            invite you to take a seat and enjoy the atmosphere.
          </p>

          {/* Café details */}
          <div className="mb-9 flex flex-wrap gap-x-8 gap-y-6">
            <div>
              <span className="font-serif text-4xl leading-none text-[#ebca8d] sm:text-5xl">
                15
              </span>
              <p className="mt-2 font-sans text-[10px] uppercase tracking-[0.16em] text-[#ddd2c5]/65">
                Grote Markt
              </p>
            </div>

            <div>
              <span className="font-serif text-4xl leading-none text-[#ebca8d] sm:text-5xl">
                9060
              </span>
              <p className="mt-2 font-sans text-[10px] uppercase tracking-[0.16em] text-[#ddd2c5]/65">
                Postal code
              </p>
            </div>

            <div>
              <span className="font-serif text-4xl leading-none text-[#ebca8d] sm:text-5xl">
                Zelzate
              </span>
              <p className="mt-2 font-sans text-[10px] uppercase tracking-[0.16em] text-[#ddd2c5]/65">
                Belgium
              </p>
            </div>
          </div>

          <Link
            to="/about-us"
            className="group inline-flex min-h-11 items-center gap-3 rounded-sm border border-[#ebca8d] px-5 py-3 text-sm text-[#ebca8d] transition duration-300 hover:bg-[#ebca8d] hover:text-[#201914]"
          >
            Discover our story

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
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* Right: Exterior photograph */}
        <div className="group relative mx-auto w-full max-w-md">
          {/* Small top labels */}
          <div className="absolute -top-3 left-6 z-10 border border-[#ebca8d]/40 bg-[#201914]/90 px-3 py-1 backdrop-blur-sm">
            <span className="font-serif text-[11px] uppercase tracking-[0.18em] text-[#ebca8d]">
              Café Regina
            </span>
          </div>

          <div className="absolute -top-3 right-5 z-10 hidden items-center gap-2 md:flex">
            <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#ddd2c5]/70">
              Grote Markt 15
            </span>
            <span className="h-px w-6 bg-[#ebca8d]/50" />
          </div>

          {/* Decorative outer frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 border border-[#ebca8d]/25 sm:-inset-3"
          />

          {/* Image */}
          <div className="relative aspect-[4/5] max-h-[500px] overflow-hidden bg-[#100d0b]">
            <img
              src="/assets/environment/exterior.jpg"
              alt="Exterior façade of Café Regina in Zelzate"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />

            {/* Image overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 border border-[#ebca8d]/20"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10"
            />
          </div>

          {/* Image caption */}
          <div className="mt-5 flex items-center justify-end gap-3">
            <span className="h-px w-8 bg-[#ebca8d]/50" />
            <span className="font-serif text-[13px] italic text-[#ddd2c5]/65">
              A place to enjoy a good time
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
