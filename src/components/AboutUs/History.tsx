
import aboutUsImage from '../../../assets/environment/AboutUs.jpg'

export default function History() {
  return (
    <section className="relative overflow-hidden border-y border-[#806342]/25 bg-cafe-dark px-6 py-16 md:py-24">

      <div className="relative mx-auto max-w-7xl">

        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-14">

          {/* Historical story */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cafe-gold">
              Centuries of stories
            </p>

            <h2 className="mt-4 font-cafe text-3xl font-semibold leading-tight text-cafe-cream md:text-4xl">
              First a toll house, now a place at the table
            </h2>

            <div className="my-6 h-px w-16 bg-cafe-gold/70" />

            <p className="mb-5 max-w-prose font-serif text-[15px] leading-[1.8] text-cafe-cream/85 first-letter:float-left first-letter:mr-2 first-letter:font-cafe first-letter:text-5xl first-letter:leading-none first-letter:text-cafe-gold">
              Long before it became a place to meet, eat and enjoy good
              company, this corner was home to the Tolkamer, a toll house
              where the Duke's tolls were collected. It was already
              mentioned in historical records in 1399. The building
              suffered two fires, the last during the Furie of Tienen
              on 9 June 1635.
            </p>

            <p className="mb-5 max-w-prose font-serif text-[15px] leading-[1.8] text-cafe-muted">
              In 1666, Frans Goossens bought the ruins and built an
              entirely new house. He named it 't Land van Belofte
              (The Promised Land), a name under which the building
              is still listed in the city's heritage inventory.
              In 1839, its façade was raised to match the height
              of the neighbouring town hall, and further decorative
              details were added in 1920.
            </p>

            <p className="mb-5 max-w-prose font-serif text-[15px] leading-[1.8] text-cafe-muted">
              In 1950, Jacques Gerard opened an inn here, naming it
              Gambrinus after the legendary king of beer. On
              1 October 1980, Theo Struys took over the establishment.
              Since 2003, Koen Quintens has been at the helm.
              More than six centuries of people, stories and changing
              times have passed through this address.
            </p>

            <p className="mb-5 max-w-prose font-serif text-[15px] leading-[1.8] text-cafe-muted">
              Today, the atmosphere of a traditional Belgian brasserie
              remains at the heart of the experience. Whether you come
              for a relaxed meal for two or a gathering with friends,
              there is always room for good company.
            </p>

            <p className="mb-6 max-w-prose font-serif text-[15px] leading-[1.8] text-cafe-muted">
              The kitchen follows the traditions of French-Belgian
              cuisine, with dishes prepared to order and ingredients
              sourced from regional suppliers. Seasonal favourites
              bring something different throughout the year, while
              familiar classics remain on the menu.
            </p>

            {/* Historical sources */}
            <div className="max-w-prose border-t border-white/10 pt-5">
              <p className="text-[11px] leading-relaxed text-cafe-muted/70">
                Historical sources: Tiense Sprokkel 19,
                {' '}
                <a
                  href="https://kempeneers.org/1993/09/30/tiense-sprokkel-19-het-land-van-belofte/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 transition-colors hover:text-cafe-gold"
                >
                  Het Land van Belofte
                </a>
                , and the architectural heritage inventory
                of the city of Tienen, Grote Markt 22.
              </p>
            </div>
          </div>

          {/* Historical photograph */}
          <div className="mx-auto w-full max-w-[480px]">

            <div className="group relative aspect-[4/5] overflow-hidden border border-cafe-gold/30 bg-cafe-panel p-2 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">

              {/* Image */}
              <div className="absolute inset-2 overflow-hidden">
                <img
                  src={aboutUsImage}
                  alt="The atmosphere and interior of Café Regina"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                />

                {/* Image vignette */}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#21170f]/50 via-transparent to-[#21170f]/10"
                  aria-hidden="true"
                />
              </div>

              {/* Inner decorative frame */}
              <div
                className="pointer-events-none absolute inset-5 border border-cafe-gold/30"
                aria-hidden="true"
              />

              {/* Corner decoration */}
              <div
                className="pointer-events-none absolute bottom-5 left-5 h-10 w-10 border-b border-l border-cafe-gold/60"
                aria-hidden="true"
              />

              <div
                className="pointer-events-none absolute right-5 top-5 h-10 w-10 border-r border-t border-cafe-gold/60"
                aria-hidden="true"
              />

            </div>

            {/* Caption */}
            <p className="mt-5 text-center font-cafe text-sm italic tracking-wide text-cafe-gold/70">
              A place where stories meet.
            </p>

          </div>

        </div>
      </div>
    </section>
  )
}
