
import Shorts from '../components/AboutUs/Shorts'
import History from '../components/AboutUs/History'

export default function AboutUs() {
  return (
    <main className="bg-[#17110d] text-cafe-cream">
      {/* About introduction */}
      <section className="relative isolate min-h-[560px] overflow-hidden">
        {/* Background photograph */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[620px]"
          aria-hidden="true"
        >
          <img
            src="/assets/environment/interior_env3.jpg"
            alt=""
            className="h-full w-full object-cover object-center opacity-50"
          />

          {/* Fade the photograph into the dark background */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#17110d]/35 via-[#17110d]/60 to-[#17110d]" />
        </div>

        {/* Subtle golden atmosphere */}
        <div
          className="pointer-events-none absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-cafe-gold/10 blur-[100px]"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex min-h-[560px] max-w-4xl flex-col items-center justify-center px-6 pb-20 pt-28 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cafe-gold">
            A little about us
          </p>

          <h1 className="mt-5 font-cafe text-5xl text-cafe-cream sm:text-6xl">
            About Café Regina
          </h1>

          <div className="mx-auto mt-7 h-px w-24 bg-cafe-gold/70" />

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#eee2d2] sm:text-lg sm:leading-9">
            Café Regina is not only the oldest, but also the nicest café in
            Zelzate and the surrounding area.

            <span className="mt-5 block">
              Come by, enjoy a drink, meet friends and have a gezellig time!
            </span>
          </p>
        </div>
      </section>

      {/* What makes Café Regina worth discovering */}
      <Shorts />
      <History />
    </main>
  )
}
