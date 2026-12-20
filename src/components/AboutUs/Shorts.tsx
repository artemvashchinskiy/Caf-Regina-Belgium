
import { useState } from 'react'
import { Link } from 'react-router-dom'

type CardIconName = 'food' | 'drink' | 'camera' | 'location'

type ShortCard = {
  title: string
  description: string
  linkText: string
  href: string
  icon: CardIconName
  accent: string
}

const cards: ShortCard[] = [
  {
    title: 'Something to enjoy',
    description:
      'Discover our selection of dishes and little treats, prepared to make your visit even more enjoyable.',
    linkText: 'Explore the menu',
    href: '/small-hunger',
    icon: 'food',
    accent: 'rgba(190, 125, 65, 0.22)',
  },
  {
    title: 'A drink for the moment',
    description:
      'Take a look at our drinks selection, from refreshing favourites to something special.',
    linkText: 'Discover our drinks',
    href: '/drinks',
    icon: 'drink',
    accent: 'rgba(145, 125, 85, 0.24)',
  },
  {
    title: 'A place to enjoy',
    description:
      'Get a closer look at our café, its atmosphere and the moments that make it special.',
    linkText: 'Explore the gallery',
    href: '/photos',
    icon: 'camera',
    accent: 'rgba(125, 95, 75, 0.26)',
  },
  {
    title: 'Come and say hello',
    description:
      'Have a question or want to know more? Find our contact details and get in touch.',
    linkText: 'Contact us',
    href: '/contact-us',
    icon: 'location',
    accent: 'rgba(175, 145, 85, 0.22)',
  },
]

function CardIcon({ name }: { name: CardIconName }) {
  const commonProps = {
    className: 'h-6 w-6',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    viewBox: '0 0 24 24',
    'aria-hidden': true as const,
  }

  switch (name) {
    case 'food':
      return (
        <svg {...commonProps}>
          <path d="M3 2v7a4 4 0 0 0 4 4h1" />
          <path d="M7 2v6" />
          <path d="M11 2v6a4 4 0 0 1-4 4v10" />
          <path d="M17 2v20" />
          <path d="M17 2c3 2 4 5 4 9h-4" />
        </svg>
      )

    case 'drink':
      return (
        <svg {...commonProps}>
          <path d="M8 22h8" />
          <path d="M12 15v7" />
          <path d="M7 3h10l-1 9a4 4 0 0 1-8 0L7 3Z" />
          <path d="M9 7h6" />
        </svg>
      )

    case 'camera':
      return (
        <svg {...commonProps}>
          <path d="M14 4h-4l-2 3H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2-3Z" />
          <circle cx="12" cy="13" r="3.5" />
        </svg>
      )

    case 'location':
      return (
        <svg {...commonProps}>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      )
  }
}

function ShortCard({
  card,
  index,
}: {
  card: ShortCard
  index: number
}) {
  const [position, setPosition] = useState({ x: 50, y: 50 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    const rect = event.currentTarget.getBoundingClientRect()

    setPosition({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <Link
      to={card.href}
      aria-label={`${card.linkText}: ${card.title}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      className="group relative isolate flex h-full flex-col overflow-hidden rounded-sm border border-[#806342]/45 bg-gradient-to-b from-[#302319] to-[#21170f] p-7 text-center shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-cafe-gold/70 hover:shadow-[0_16px_35px_rgba(0,0,0,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cafe-gold sm:p-8"
      style={
        {
          '--card-accent': card.accent,
        } as React.CSSProperties
      }
    >
      {/* Cursor-following gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(
            circle 230px at ${position.x}% ${position.y}%,
            var(--card-accent),
            transparent 75%
          )`,
        }}
      />

      {/* Soft background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full blur-3xl transition-opacity duration-500"
        style={{
          backgroundColor: card.accent,
          opacity: isHovered ? 0.16 : 0.04,
        }}
      />

      {/* Decorative top line */}
      <span
        className="absolute left-0 top-0 h-[2px] w-full origin-left scale-x-0 bg-cafe-gold transition-transform duration-500 group-hover:scale-x-100"
        aria-hidden="true"
      />

      {/* Icon */}
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-cafe-gold/30 bg-cafe-gold/10 text-cafe-gold transition-all duration-300 group-hover:border-cafe-gold group-hover:bg-cafe-gold group-hover:text-[#21170f]">
        <CardIcon name={card.icon} />
      </div>

      {/* Card content */}
      <h3 className="mt-6 font-cafe text-xl text-cafe-cream transition-colors duration-300 group-hover:text-cafe-gold">
        {card.title}
      </h3>

      <div className="mx-auto my-4 h-px w-9 bg-cafe-gold/60 transition-all duration-300 group-hover:w-16" />

      <p className="flex-1 text-sm leading-7 text-cafe-muted">
        {card.description}
      </p>

      {/* Link label */}
      <span className="mt-7 inline-flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-cafe-gold">
        {card.linkText}

        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </span>

      {/* Card number */}
      <span className="pointer-events-none absolute right-4 top-4 text-[9px] tracking-widest text-cafe-gold/30">
        0{index + 1}
      </span>
    </Link>
  )
}

export default function Shorts() {
  return (
    <section className="relative overflow-hidden border-y border-[#806342]/25 bg-[#21170f] px-6 py-20 sm:py-24">
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-cafe-gold/5 blur-[100px]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-cafe-gold/5 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl">
        <header className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cafe-gold">
            Discover Café Regina
          </p>

          <h2 className="mt-4 font-cafe text-3xl text-cafe-cream sm:text-4xl">
            A little more to discover
          </h2>

          <div className="mx-auto mt-6 h-px w-20 bg-cafe-gold/60" />

          <p className="mt-6 text-sm leading-7 text-cafe-muted sm:text-base">
            Good moments come in many forms. Explore our menu, discover
            our drinks, take a look around or simply get in touch.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <ShortCard
              key={card.title}
              card={card}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
