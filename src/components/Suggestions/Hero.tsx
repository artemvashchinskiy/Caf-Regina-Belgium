
import heroImage from '../../../assets/environment/interior_hero.jpg'

function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-6 pb-20 pt-24 text-center md:pb-28 md:pt-32">

      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 -z-10 bg-black/65"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute left-1/2 top-10 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-cafe-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-3xl">

        <p className="mb-5 text-[10px] uppercase tracking-[0.35em] text-cafe-gold">
          A little inspiration from Café Regina
        </p>

        <h1 className="font-cafe text-5xl leading-tight text-cafe-cream md:text-7xl">
          Our Suggestions
        </h1>

        <div className="mx-auto my-7 h-px w-16 bg-cafe-gold/60" />

        <p className="mx-auto max-w-xl font-cafe text-lg italic leading-relaxed text-cafe-cream/80 md:text-xl">
          Good drinks, something delicious and even better company.
          Let us give you a little inspiration for your next visit.
        </p>

        <a
          href="#menu-book"
          className="mt-9 inline-flex min-h-12 items-center justify-center gap-3 border border-cafe-gold px-7 py-3 text-xs uppercase tracking-[0.18em] text-cafe-gold transition duration-300 hover:bg-cafe-gold hover:text-cafe-dark"
        >
          Discover the menu
          <span aria-hidden="true">↓</span>
        </a>

      </div>
    </section>
  )
}

export default Hero
