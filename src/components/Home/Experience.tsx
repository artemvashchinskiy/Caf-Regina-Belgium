
import { Link } from 'react-router-dom'

const cafeExperience = [
  {
    number: '01',
    title: 'A familiar address',
    description:
      'Located at Grote Markt 15 in Zelzate, Café Regina welcomes everyone looking for a pleasant place to spend some time.',
  },
  {
    number: '02',
    title: 'A place to meet',
    description:
      'Meet friends, catch up, share conversations and enjoy the relaxed atmosphere of a traditional café.',
  },
  {
    number: '03',
    title: 'Something to enjoy',
    description:
      'Discover our selection of beers, aperitifs, digestives and refreshing soft drinks.',
  },
  {
    number: '04',
    title: 'A gezellig time',
    description:
      'Sometimes the best moments are the simplest ones: good company, a favourite drink and nowhere else to be.',
  },
]

function Experience() {
  return (
    <section className="relative isolate overflow-hidden bg-cafe-panel py-20 text-cafe-cream md:py-28">

      {/* Decorative ambient lights */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-32 -z-10 hidden h-[420px] w-[420px] rounded-full bg-cafe-gold/10 blur-[100px] md:block"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -right-20 -z-10 hidden h-[350px] w-[350px] rounded-full bg-[#a36d40]/15 blur-[100px] md:block"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 md:grid-cols-2 md:gap-20">

        {/* LEFT COLUMN */}

        <div>
          <span className="inline-block border border-cafe-gold/40 px-4 py-2 text-[10px] font-semibold tracking-[0.3em] text-cafe-gold uppercase">
            A place to enjoy
          </span>

          <h2 className="mt-7 font-cafe text-4xl font-medium leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            More than
            <br />
            just a{' '}
            <span className="italic text-cafe-gold">
              café.
            </span>
          </h2>

          <p className="mt-7 max-w-md font-cafe text-base leading-[1.8] text-cafe-muted md:text-lg">
            Some places are more than just an address.
            They are places to meet, to talk, to relax
            and to enjoy the little moments of life.
          </p>

          <p className="mt-5 max-w-md font-cafe text-base leading-[1.8] text-cafe-muted md:text-lg">
            Café Regina is a familiar part of Zelzate.
            Whether you stop by for a drink, meet friends
            or simply want to enjoy a pleasant moment,
            you are welcome here.
          </p>

          <div className="mt-9 flex items-center gap-4">
            <span className="h-px w-9 bg-cafe-gold" />

            <span className="text-[10px] font-semibold tracking-[0.3em] text-cafe-gold uppercase">
              Grote Markt 15 · Zelzate
            </span>
          </div>

          <Link
            to="/about-us"
            className="mt-9 inline-flex items-center gap-3 border-b border-cafe-gold/50 pb-2 text-sm text-cafe-cream transition hover:border-cafe-gold hover:text-cafe-gold"
          >
            Discover our story
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* RIGHT COLUMN - EXPERIENCE TIMELINE */}

        <div className="relative">

          <div className="mb-6 flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.3em] text-cafe-gold uppercase">
              The Café Regina experience
            </span>

            <span className="text-xs text-cafe-muted/50">
              01 — 04
            </span>
          </div>

          <div
            className="relative max-h-[420px] overflow-y-auto overscroll-contain pr-3 scrollbar-thin scrollbar-thumb-cafe-gold/50 scrollbar-track-transparent"
            tabIndex={0}
            role="group"
            aria-label="The Café Regina experience"
          >

            {/* TIMELINE LINE */}

            <div
              aria-hidden="true"
              className="absolute bottom-6 left-[65px] top-6 w-px bg-gradient-to-b from-cafe-gold/70 via-cafe-gold/30 to-transparent"
            />

            <div className="pb-6">
              {cafeExperience.map((item, index) => (
                <article
                  key={item.number}
                  className="relative grid grid-cols-[66px_1fr] gap-5 py-6 md:gap-7"
                >

                  {/* NUMBER */}

                  <div className="relative z-10 flex flex-col items-center">
                    <span className="font-cafe text-2xl font-semibold tracking-tight text-cafe-gold">
                      {item.number}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`absolute top-10 h-3 w-3 rounded-full border-2 border-cafe-gold ${
                        index === 0
                          ? 'bg-cafe-gold shadow-[0_0_12px_rgba(235,202,141,0.35)]'
                          : 'bg-cafe-panel'
                      }`}
                    />
                  </div>

                  {/* TIMELINE CONTENT */}

                  <div className="border-b border-white/10 pb-6">
                    <h3 className="mb-3 font-cafe text-xl text-cafe-cream md:text-2xl">
                      {item.title}
                    </h3>

                    <p className="max-w-sm text-sm leading-[1.8] text-cafe-muted">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <p className="mt-4 text-[10px] font-semibold tracking-[0.25em] text-cafe-gold/60 uppercase">
            Good drinks · Good company · Good moments
          </p>
        </div>
      </div>
    </section>
  )
}

export default Experience
