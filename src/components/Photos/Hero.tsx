
export default function Hero() {
  return (
    <section
      className="relative isolate flex min-h-[65vh] items-center justify-center overflow-hidden bg-[#100d0b] bg-cover bg-center"
      style={{
        backgroundImage: "url('/assets/environment/façade.jpg')",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/55 to-cafe-dark" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-28 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cafe-gold">
          A glimpse inside
        </p>

        <h1 className="mt-5 font-cafe text-5xl text-cafe-cream sm:text-6xl md:text-7xl">
          Our Photos
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
          Discover the atmosphere, the details, and the little moments
          that make Café Regina special.
        </p>

        <a
          href="#cafe-slider"
          className="mt-9 inline-flex items-center gap-3 border border-cafe-gold/70 px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-cafe-gold transition hover:bg-cafe-gold hover:text-[#1b130d]"
        >
          Explore the gallery
          <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  )
}
