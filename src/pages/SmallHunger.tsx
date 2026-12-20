
import { Link } from 'react-router-dom'
import { smallHungerMenu } from '../data/cafe'
import interiorEnv from '../../assets/environment/interior_env5.jpg'

function SmallHunger() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-cafe-dark text-cafe-cream">

      {/* Hero background with gradual fade */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${interiorEnv})` }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cafe-dark/30 via-cafe-dark/65 to-cafe-dark" />
      </div>

      {/* Introduction */}
      <section className="relative z-10 mx-auto flex min-h-[540px] max-w-4xl flex-col items-center justify-center px-6 pb-16 pt-28 text-center">

        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-cafe-gold">
          Something delicious
        </p>

        <h1 className="font-cafe text-5xl text-cafe-gold md:text-6xl">
          Small Hunger
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-cafe-muted md:text-base">
          Stopping by for something small? Discover a selection of tasty
          treats and little bites to make your visit to Café Regina even
          more enjoyable.
        </p>

        <p className="mt-6 font-cafe text-lg italic text-cafe-gold/80">
          A little something for every occasion.
        </p>

        <div className="mt-8 h-px w-24 bg-cafe-gold/50" />
      </section>

      {/* Small Hunger Menu */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pb-24 md:px-10">

        <div className="mb-12 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-cafe-gold/70">
            Discover our selection
          </p>

          <h2 className="font-cafe text-3xl text-cafe-gold md:text-4xl">
            Something to savour
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-cafe-muted">
            From delicious starters and fresh salads to comforting pasta
            and sweet desserts, find something to enjoy.
          </p>
        </div>

        {/* Food cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

          {smallHungerMenu.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-cafe-cream/10 bg-cafe-panel transition duration-300 hover:-translate-y-1 hover:border-cafe-gold/40"
            >

              {/* Food image */}
              <div className="aspect-[4/3] overflow-hidden bg-[#2b211b]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Food information */}
              <div className="flex flex-1 flex-col p-6">

                <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-cafe-gold/70">
                  Café Regina · {item.category}
                </p>

                <h3 className="font-cafe text-2xl text-cafe-gold">
                  {item.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-cafe-muted">
                  {item.description}
                </p>

                {/* Card actions */}
                <div className="mt-7 grid grid-cols-2 gap-3">

                  <Link
                    to="/contact-us"
                    className="inline-flex min-h-11 items-center justify-center border border-cafe-gold/60 px-3 py-3 text-center text-[10px] uppercase tracking-[0.12em] text-cafe-gold transition duration-300 hover:bg-cafe-gold hover:text-cafe-dark"
                  >
                    Book a Table
                  </Link>

                  <Link
                    to="/contact-us"
                    className="inline-flex min-h-11 items-center justify-center bg-cafe-gold px-3 py-3 text-center text-[10px] uppercase tracking-[0.12em] text-cafe-dark transition duration-300 hover:bg-cafe-cream"
                  >
                    Buy / Order
                  </Link>

                </div>
              </div>
            </article>
          ))}

        </div>
      </section>

      {/* Closing section */}
      <section className="relative z-10 border-t border-cafe-cream/10 bg-cafe-panel px-6 py-16 text-center">

        <p className="font-cafe text-2xl italic text-cafe-cream md:text-3xl">
          Good company, good moments, and something tasty.
        </p>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-cafe-muted">
          Make yourself comfortable and enjoy your time at Café Regina.
        </p>

        <Link
          to="/contact-us"
          className="mt-8 inline-flex min-h-11 items-center justify-center border border-cafe-gold/60 px-7 py-3 text-xs uppercase tracking-[0.2em] text-cafe-gold transition hover:bg-cafe-gold hover:text-cafe-dark"
        >
          Visit Café Regina
        </Link>

      </section>
    </main>
  )
}

export default SmallHunger
