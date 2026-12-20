
import { Link } from 'react-router-dom'
import { drinkMenu } from '../../data/cafe'

const suggestions = [
  {
    number: '01',
    category: 'For the beer lover',
    title: 'A taste of Belgium',
    description:
      'Discover Belgian blond beers, rich Trappist flavours and refreshing fruit beers. There is always something interesting to try.',
    menuIndex: 0,
    link: '/drinks',
    linkLabel: 'Explore the drinks',
    icon: '✳',
  },
  {
    number: '02',
    category: 'For a relaxed evening',
    title: 'Make it an aperitif',
    description:
      'Slow down, enjoy a good conversation and start your evening with a classic aperitif.',
    menuIndex: 1,
    link: '/drinks',
    linkLabel: 'See the drinks menu',
    icon: '◒',
  },
  {
    number: '03',
    category: 'For a refreshing break',
    title: 'Something refreshing',
    description:
      'Sometimes a cold, refreshing drink is all you need. Find a familiar favourite or try something different.',
    menuIndex: 3,
    link: '/drinks',
    linkLabel: 'Browse the drinks',
    icon: '❋',
  },
  {
    number: '04',
    category: 'When you feel hungry',
    title: 'A little something to eat',
    description:
      'Make your visit even better with something tasty alongside your drink.',
    link: '/small-hunger',
    linkLabel: 'Explore the food',
    icon: '⌁',
  },
]

function YourMood() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24 md:px-10">

      <div className="mb-12 text-center">

        <p className="mb-3 text-[10px] uppercase tracking-[0.3em] text-cafe-gold">
          A good place to start
        </p>

        <h2 className="font-cafe text-3xl text-cafe-cream md:text-4xl">
          What are you in the mood for?
        </h2>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-cafe-muted/70">
          Whether you fancy a Belgian beer, a relaxed aperitif or a little
          bite, there is something to explore.
        </p>

      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

        {suggestions.map((suggestion) => {
          const drinkCategory =
            suggestion.menuIndex !== undefined
              ? drinkMenu[suggestion.menuIndex]
              : undefined

          return (
            <article
              key={suggestion.number}
              className="group relative flex min-h-[330px] flex-col border border-cafe-cream/10 bg-cafe-panel p-7 transition duration-500 hover:-translate-y-1 hover:border-cafe-gold/50"
            >

              <div className="mb-8 flex items-center justify-between">

                <span className="text-[10px] tracking-[0.2em] text-cafe-gold/60">
                  {suggestion.number}
                </span>

                <span
                  className="font-cafe text-3xl text-cafe-gold/70 transition duration-500 group-hover:scale-110 group-hover:text-cafe-gold"
                  aria-hidden="true"
                >
                  {suggestion.icon}
                </span>

              </div>

              <p className="mb-3 text-[9px] uppercase tracking-[0.22em] text-cafe-gold">
                {suggestion.category}
              </p>

              <h3 className="font-cafe text-2xl leading-tight text-cafe-cream">
                {suggestion.title}
              </h3>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-cafe-muted/70">
                {suggestion.description}
              </p>

              <div className="mt-7 border-t border-cafe-cream/10 pt-5">

                <p className="mb-4 font-cafe text-sm italic text-cafe-gold/80">
                  {drinkCategory?.name ?? 'Discover our Small Hunger selection'}
                </p>

                <Link
                  to={suggestion.link}
                  className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.15em] text-cafe-cream transition-colors hover:text-cafe-gold"
                >
                  {suggestion.linkLabel}

                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>

              </div>
            </article>
          )
        })}

      </div>
    </section>
  )
}

export default YourMood
