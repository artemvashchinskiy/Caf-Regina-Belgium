
import { Link } from 'react-router-dom'

function ComeAndEnjoy() {
  return (
    <section className="px-6 py-20 text-center md:py-24">

      <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-cafe-gold">
        There is always a reason to visit
      </p>

      <h2 className="font-cafe text-3xl text-cafe-cream md:text-4xl">
        Come and enjoy a good time.
      </h2>

      <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-cafe-muted/70">
        Discover Café Regina, find your favourite drink and enjoy
        a welcoming moment in Zelzate.
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-4">

        <Link
          to="/drinks"
          className="inline-flex min-h-12 items-center justify-center border border-cafe-gold px-7 py-3 text-xs uppercase tracking-[0.15em] text-cafe-gold transition hover:bg-cafe-gold hover:text-cafe-dark"
        >
          Explore drinks
        </Link>

        <Link
          to="/contact-us"
          className="inline-flex min-h-12 items-center justify-center border border-cafe-cream/20 px-7 py-3 text-xs uppercase tracking-[0.15em] text-cafe-cream transition hover:border-cafe-gold hover:text-cafe-gold"
        >
          Find us
        </Link>

      </div>

    </section>
  )
}

export default ComeAndEnjoy
