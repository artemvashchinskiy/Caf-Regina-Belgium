
import { drinkMenu } from '../data/cafe'
import interiorEnv from '../../assets/environment/interior_env1.jpg'

export default function Drinks() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-cafe-dark text-cafe-cream">

      {/* Top background image with fading effect */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${interiorEnv})` }}
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cafe-dark/30 via-cafe-dark/60 to-cafe-dark" />
      </div>

      <section className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">

        {/* Page heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-cafe-gold">
            Something to enjoy
          </p>

          <h1 className="font-cafe text-5xl text-cafe-gold md:text-6xl">
            Our Drinks
          </h1>

          <p className="mt-5 text-sm leading-relaxed text-cafe-muted md:text-base">
            Discover our selection of drinks, from Belgian beers and
            refreshing aperitifs to soft drinks. There is something
            for every moment.
          </p>
        </div>

        {/* Drink categories */}
        <div className="mt-20 space-y-20">
          {drinkMenu.map((category, index) => (
            <section key={category.name}>

              {/* Category heading */}
              <div className="mb-8 flex items-center gap-5">
                <span className="font-cafe text-2xl text-cafe-gold/50">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="flex-1">
                  <h2 className="font-cafe text-3xl text-cafe-gold md:text-4xl">
                    {category.name}
                  </h2>

                  <p className="mt-2 text-sm text-cafe-muted">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Drink cards */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => (
                  <article
                    key={item.name}
                    className="group overflow-hidden border border-white/10 bg-cafe-panel transition-colors duration-300 hover:border-cafe-gold/40"
                  >
                    {/* Drink photo */}
                    <div className="aspect-[4/3] overflow-hidden bg-[#2b211b]">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    {/* Drink information */}
                    <div className="p-6">
                      <h3 className="font-cafe text-2xl text-cafe-gold">
                        {item.name}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-cafe-muted">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Closing note */}
        <div className="mt-20 border-t border-white/10 pt-8 text-center">
          <p className="font-cafe text-xl italic text-cafe-gold">
            Something for every taste.
          </p>

          <p className="mt-3 text-sm text-cafe-muted">
            Ask at the café for current selections and availability.
          </p>
        </div>
      </section>
    </main>
  )
}
