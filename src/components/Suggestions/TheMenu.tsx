
import { useCallback, useEffect, useState } from 'react'
import type { PointerEvent } from 'react'
import { drinkMenu, smallHungerMenu } from '../../data/cafe'

type MenuItem = {
  name: string
  description: string
}

type MenuPhoto = {
  id: string
  image: string
  title: string
  description: string
}

type MenuPage = {
  eyebrow: string
  title: string
  subtitle: string
  items?: MenuItem[]
  photos?: MenuPhoto[]
}

// Generate drink pages from cafe.ts
const drinkPages: MenuPage[] = drinkMenu.map((category, index) => ({
  eyebrow: `${String(index + 1).padStart(2, '0')} · Café Regina`,
  title: category.name,
  subtitle: category.description,
  items: category.items.map((item) => ({
    name: item.name,
    description: item.description,
  })),
}))

// Generate food photographs from cafe.ts
const smallHungerPhotos: MenuPhoto[] = smallHungerMenu.map((item) => ({
  id: item.id,
  image: item.image,
  title: item.title,
  description: item.description,
}))

// Divide food photographs into groups of four
const photoPages: MenuPage[] = []

for (let index = 0; index < smallHungerPhotos.length; index += 4) {
  photoPages.push({
    eyebrow: `Small Hunger · ${String(index / 4 + 1).padStart(2, '0')}`,
    title: 'Small Hunger',
    subtitle: 'A little something to enjoy with your drink.',
    photos: smallHungerPhotos.slice(index, index + 4),
  })
}

const menuPages: MenuPage[] = [
  ...drinkPages,
  ...photoPages,
]

// Paper menu page

function MenuPaper({ page }: { page: MenuPage }) {
  return (
    <div className="relative box-border flex h-full min-h-0 w-full flex-col overflow-hidden bg-[#f6eddf] px-5 py-5 text-[#49382b] sm:px-7 sm:py-6 md:px-8 md:py-7">
      {/* Paper texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(110,80,45,0.08) 4px)',
        }}
        aria-hidden="true"
      />

      {/* Inner page edge */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-[#b8a183]/25 to-transparent"
        aria-hidden="true"
      />

      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
        {/* Page heading */}
        <div className="mb-4 shrink-0 border-b border-[#b9a588]/60 pb-3">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-[9px] uppercase tracking-[0.22em] text-[#917653]">
              {page.eyebrow}
            </p>

            <span className="font-cafe text-sm italic text-[#917653]">
              Regina
            </span>
          </div>

          <h3 className="truncate font-cafe text-2xl leading-tight text-[#49382b] sm:text-3xl md:text-4xl">
            {page.title}
          </h3>

          <p className="mt-1 line-clamp-2 font-cafe text-xs italic leading-relaxed text-[#917653] sm:text-sm">
            {page.subtitle}
          </p>
        </div>

        {/* Drink menu items */}
        {page.items && (
          <div className="min-h-0 flex-1 space-y-4 overflow-hidden">
            {page.items.map((item) => (
              <div key={item.name} className="min-w-0">
                <div className="flex min-w-0 items-baseline gap-2">
                  <h4 className="min-w-0 font-cafe text-sm font-semibold text-[#49382b] sm:text-base">
                    {item.name}
                  </h4>

                  <div className="min-w-3 flex-1 border-b border-dotted border-[#b9a588]" />

                  <span className="shrink-0 font-cafe text-xs italic text-[#917653]">
                    Ask us
                  </span>
                </div>

                <p className="mt-1 text-xs leading-relaxed text-[#88765f]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Small Hunger photographs */}
        {page.photos && (
          <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-[repeat(2,minmax(0,1fr))] gap-2 overflow-hidden sm:gap-3">
            {page.photos.map((photo, index) => (
              <article
                key={`${photo.title}-${index}`}
                className="flex min-h-0 min-w-0 flex-col overflow-hidden"
              >
                {/* Image area */}
                <div className="relative min-h-0 flex-1 overflow-hidden bg-[#e4d6c1]">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    draggable={false}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>

                {/* Text area */}
                <div className="h-[58px] shrink-0 overflow-hidden pt-1.5 sm:h-[66px] sm:pt-2">
                  <h4 className="truncate font-cafe text-xs font-semibold text-[#49382b] sm:text-sm">
                    {photo.title}
                  </h4>

                  <p className="mt-0.5 line-clamp-2 overflow-hidden text-[9px] leading-snug text-[#88765f] sm:text-[10px]">
                    {photo.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Page footer */}
        <div className="mt-3 flex shrink-0 items-center justify-between border-t border-[#b9a588]/60 pt-2">
          <span className="text-[7px] uppercase tracking-[0.15em] text-[#a18a68] sm:text-[8px]">
            Café Regina · Zelzate
          </span>

          <span className="font-cafe text-[10px] italic text-[#917653] sm:text-xs">
            Enjoy your moment
          </span>
        </div>
      </div>
    </div>
  )
}


function TheMenu() {
  const [pageIndex, setPageIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const [dragStart, setDragStart] = useState<number | null>(null)

  const lastPageIndex = menuPages.length - 1
  const spreadStart = Math.floor(pageIndex / 2) * 2

  const previousPage = useCallback(() => {
    setPageIndex((current) =>
      Math.max(0, current - (isMobile ? 1 : 2))
    )
  }, [isMobile])

  const nextPage = useCallback(() => {
    setPageIndex((current) =>
      Math.min(lastPageIndex, current + (isMobile ? 1 : 2))
    )
  }, [isMobile, lastPageIndex])

  // Detect mobile screen
  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')

    const updateScreenSize = () => {
      setIsMobile(mediaQuery.matches)
    }

    updateScreenSize()

    mediaQuery.addEventListener('change', updateScreenSize)

    return () => {
      mediaQuery.removeEventListener('change', updateScreenSize)
    }
  }, [])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement

      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return
      }

      if (event.key === 'ArrowRight') {
        nextPage()
      }

      if (event.key === 'ArrowLeft') {
        previousPage()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [nextPage, previousPage])

  // Swipe navigation
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    setDragStart(event.clientX)
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (dragStart === null) return

    const distance = event.clientX - dragStart

    if (distance < -50) {
      nextPage()
    } else if (distance > 50) {
      previousPage()
    }

    setDragStart(null)
  }

  const handlePointerCancel = () => {
    setDragStart(null)
  }

  const pageCount = isMobile
    ? menuPages.length
    : Math.ceil(menuPages.length / 2)

  const activePage = isMobile
    ? pageIndex
    : Math.floor(pageIndex / 2)

  const canGoNext = isMobile
    ? pageIndex < lastPageIndex
    : spreadStart + 2 < menuPages.length

  return (
    <section
      id="menu-book"
      className="relative border-y border-cafe-cream/10 bg-[#1c1612] px-6 py-20 md:py-24"
    >

      {/* Section introduction */}
      <div className="mx-auto max-w-3xl text-center">

        <p className="mb-4 text-[10px] uppercase tracking-[0.3em] text-cafe-gold">
          Take a closer look
        </p>

        <h2 className="font-cafe text-4xl text-cafe-cream md:text-5xl">
          The Menu
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-cafe-muted/70">
          Open the menu and explore our selection. Turn the pages to
          discover drinks and something delicious.
        </p>

      </div>

      {/* Menu book */}
      <div className="mx-auto mt-14 max-w-5xl">

        <div className="relative mx-auto max-w-4xl">

          {/* Book shadow */}
          <div
            className="absolute -inset-3 translate-y-3 rounded-sm bg-black/40 blur-xl"
            aria-hidden="true"
          />

          {/* Desktop: two facing pages */}
          <div
            className="relative hidden h-[640px] min-h-0 min-w-0 select-none grid-cols-2 overflow-hidden rounded-sm bg-[#d8c5a6] shadow-2xl md:grid"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >

            <div className="relative h-full min-h-0 min-w-0 overflow-hidden border-r border-[#a48f72]/60">
              {menuPages[spreadStart] && (
                <MenuPaper page={menuPages[spreadStart]} />
              )}
            </div>

            <div className="relative h-full min-h-0 min-w-0 overflow-hidden">
              {menuPages[spreadStart + 1] ? (
                <MenuPaper page={menuPages[spreadStart + 1]} />
              ) : (
                <div className="flex h-full items-center justify-center bg-[#f6eddf] p-10 text-center text-[#917653]">
                  <p className="font-cafe text-2xl italic">
                    Thank you for visiting Café Regina.
                  </p>
                </div>
              )}
            </div>

            {/* Book spine */}
            <div
              className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-10 w-5 -translate-x-1/2 bg-gradient-to-r from-black/10 via-[#806b50]/20 to-black/10"
              aria-hidden="true"
            />

            {/* Page edge controls */}
            <button
              type="button"
              onClick={previousPage}
              disabled={spreadStart === 0}
              aria-label="Previous menu spread"
              className="absolute bottom-0 left-0 top-0 z-20 w-8 cursor-w-resize bg-transparent transition hover:bg-black/5 disabled:cursor-default"
            />

            <button
              type="button"
              onClick={nextPage}
              disabled={!canGoNext}
              aria-label="Next menu spread"
              className="absolute bottom-0 right-0 top-0 z-20 w-8 cursor-e-resize bg-transparent transition hover:bg-black/5 disabled:cursor-default"
            />

          </div>

          {/* Mobile: one page at a time */}
          <div
            className="relative h-[600px] min-h-0 min-w-0 select-none overflow-hidden rounded-sm bg-[#f6eddf] shadow-2xl md:hidden"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerCancel}
          >

            <MenuPaper page={menuPages[pageIndex]} />

            <button
              type="button"
              onClick={previousPage}
              disabled={pageIndex === 0}
              aria-label="Previous menu page"
              className="absolute bottom-0 left-0 top-0 z-20 w-7 cursor-w-resize bg-transparent transition hover:bg-black/5 disabled:cursor-default"
            />

            <button
              type="button"
              onClick={nextPage}
              disabled={!canGoNext}
              aria-label="Next menu page"
              className="absolute bottom-0 right-0 top-0 z-20 w-7 cursor-e-resize bg-transparent transition hover:bg-black/5 disabled:cursor-default"
            />

          </div>

        </div>

        {/* Page navigation */}
        <div className="mt-8 flex flex-col items-center justify-center gap-5">

          <div className="flex items-center gap-5">

            <button
              type="button"
              onClick={previousPage}
              disabled={pageIndex === 0}
              aria-label="Previous menu page"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cafe-gold/40 text-xl text-cafe-gold transition hover:bg-cafe-gold hover:text-cafe-dark disabled:cursor-not-allowed disabled:opacity-30"
            >
              ←
            </button>

            {/* Page indicators */}
            <div className="flex items-center gap-2">

              {Array.from({ length: pageCount }, (_, index) => {
                const active = activePage === index

                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() =>
                      setPageIndex(isMobile ? index : index * 2)
                    }
                    aria-label={
                      isMobile
                        ? `Go to page ${index + 1}`
                        : `Go to spread ${index + 1}`
                    }
                    aria-current={active ? 'page' : undefined}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      active
                        ? 'w-8 bg-cafe-gold'
                        : 'w-2 bg-cafe-cream/30 hover:bg-cafe-gold/60'
                    }`}
                  />
                )
              })}

            </div>

            <button
              type="button"
              onClick={nextPage}
              disabled={!canGoNext}
              aria-label="Next menu page"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-cafe-gold/40 text-xl text-cafe-gold transition hover:bg-cafe-gold hover:text-cafe-dark disabled:cursor-not-allowed disabled:opacity-30"
            >
              →
            </button>

          </div>

          <p className="text-[9px] uppercase tracking-[0.2em] text-cafe-muted/50">
            {isMobile
              ? `Page ${pageIndex + 1} of ${menuPages.length}`
              : `Spread ${activePage + 1} of ${pageCount}`}
            {' · '}Use ← and → keys
          </p>

        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-cafe-muted/50">
          Prices and availability can vary. Please ask at Café Regina
          for the current selection and prices.
        </p>

      </div>
    </section>
  )
}

export default TheMenu
