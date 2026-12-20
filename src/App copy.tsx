import { useRef, useState } from 'react'

const assetPathPrefix = '/assets'
const cafeArtwork = `${assetPathPrefix}/5852afebc2b1f1bb.png`
const navigation = ['Home', 'Drinks', 'Small Hunger', 'Suggestions', 'Photos', 'About Us', 'Contact Us'] as const
type Page = (typeof navigation)[number]

const drinkMenu = [
  { name: 'Beers Bottle', items: ['Belgian blond', 'Trappist dubbel', 'Fruit beer'] },
  { name: 'Aperitifs/Digestives', items: ['Aperitif spritz', 'Port', 'Whisky'] },
  { name: 'Draft Beers', items: ['House pilsner', 'Belgian wheat beer', 'Seasonal draft'] },
  { name: 'Soft Drinks', items: ['Sparkling water', 'Cola', 'Tonic'] },
]

// Coordinates are relative to the 1024px-wide rendering of the supplied artwork.
const photos = [
  { name: 'At the bar', crop: [315, 448, 197, 68] },
  { name: 'A drink with lime', crop: [78, 353, 114, 148] },
  { name: 'An aperitif being poured', crop: [544, 111, 124, 171] },
  { name: 'A berry cocktail', crop: [870, 422, 85, 135] },
  { name: 'A purple cocktail', crop: [870, 568, 85, 135] },
] as const

const navSlots = [[255, 43], [298, 47], [345, 82], [427, 72], [499, 54], [553, 56], [609, 73]]
const prose = 'text-sm leading-relaxed text-[#ddd2c5]'
const control = 'min-h-11 rounded-sm border border-[#6c5c4d] px-3 py-2 text-sm text-[#f6e9d6] hover:border-[#ebca8d] hover:bg-[#3c2d23]'

function Hotspot({ label, x, y, width, height = 44, onClick }: {
  label: string
  x: number
  y: number
  width: number
  height?: number
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="absolute hidden cursor-pointer rounded-sm border border-transparent hover:border-[#f4d59c]/70 hover:bg-white/10 focus-visible:bg-black/30 focus-visible:text-[#f4d59c] min-[700px]:block"
      style={{ left: `${x / 10.24}%`, top: `${y / (943 / 1200 * 10.24)}%`, width: `${width / 10.24}%`, minHeight: 44, height }}
    />
  )
}

function GalleryPhoto({ index }: { index: number }) {
  const [failed, setFailed] = useState(false)
  const { name, crop: [x, y, width, height] } = photos[index]

  return (
    <figure>
      <div className="flex h-60 items-center justify-center bg-[#100d0b] sm:h-80">
        {failed ? <p className={prose}>Photo unavailable.</p> : (
          <div
            className="relative isolate overflow-hidden"
            style={{ width: `min(100%, calc(var(--spacing) * 60 * ${width / height}))`, aspectRatio: width / height }}
          >
            <img
              alt={name}
              src={cafeArtwork}
              onError={() => setFailed(true)}
              className="absolute max-w-none"
              style={{ width: `${1024 / width * 100}%`, left: `${-x / width * 100}%`, top: `${-y / height * 100}%` }}
            />
          </div>
        )}
      </div>
      <figcaption className={`mt-3 text-center ${prose}`}>{name}</figcaption>
    </figure>
  )
}

export default function App() {
  const [page, setPage] = useState<Exclude<Page, 'Home'>>('Drinks')
  const [category, setCategory] = useState(0)
  const [photo, setPhoto] = useState(0)
  const [artworkFailed, setArtworkFailed] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const close = useRef<HTMLButtonElement>(null)

  function navigate(next: Page, index = 0) {
    if (next === 'Home') {
      window.scrollTo(0, 0)
      return
    }
    setPage(next)
    if (next === 'Drinks') setCategory(index)
    if (next === 'Photos') setPhoto(index)
    if (!dialog.current?.open) {
      trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
      dialog.current?.showModal()
      close.current?.focus()
    }
  }

  const turnPhoto = (step: number) => setPhoto((index) => (index + step + photos.length) % photos.length)

  return (
    <main className="min-h-dvh bg-black text-[#f6e9d6]" data-node-id="5009:2">
      <h1 className="sr-only">Café Regina — Geniet Van Een Gezellige Tijd Bij Café Regina</h1>
      {!artworkFailed && (
        <div className="mx-auto max-w-[1200px] overflow-hidden">
          <div className="relative -ml-[3.14%] w-[146.29%] min-[700px]:ml-0 min-[700px]:w-full" data-node-id="5009:3">
            <img
              src={cafeArtwork}
              alt=""
              width={2400}
              height={1886}
              onError={() => setArtworkFailed(true)}
              className="block h-auto w-full select-none"
            />
            <nav aria-label="Café Regina">
              {navigation.map((label, i) => (
                <Hotspot key={label} label={label} x={navSlots[i][0]} y={32} width={navSlots[i][1]} onClick={() => navigate(label)} />
              ))}
            </nav>
            <Hotspot label="Café Regina home" x={69} y={38} width={58} height={56} onClick={() => navigate('Home')} />
            <Hotspot label="Contact Café Regina" x={548} y={481} width={130} onClick={() => navigate('Contact Us')} />
            {photos.map(({ name }, i) => (
              <Hotspot
                key={name}
                label={`Photo ${i + 1}: ${name}`}
                x={[225, 416, 441, 466, 491][i]}
                y={515}
                width={i === 0 ? 188 : 24}
                onClick={() => navigate('Photos', i)}
              />
            ))}
            <section aria-label="Extensive Drinks">
              {drinkMenu.map(({ name }, i) => (
                <Hotspot key={name} label={name} x={470} y={634 + i * 32} width={164} onClick={() => navigate('Drinks', i)} />
              ))}
              <Hotspot label="All menu" x={470} y={762} width={136} onClick={() => navigate('Drinks')} />
            </section>
          </div>
        </div>
      )}

      <section className={`mx-auto max-w-xl bg-[#17120f] px-5 py-6 ${artworkFailed ? '' : 'min-[700px]:hidden'}`}>
        <p className="font-serif text-2xl">Café Regina</p>
        <p className={`mt-1 ${prose}`}>Grote Markt 15, 9060 Zelzate</p>
        {artworkFailed && <p className={`mt-2 ${prose}`}>The café artwork couldn’t be loaded. You can still explore the café below.</p>}
        <nav aria-label="Explore Café Regina" className="mt-5 grid grid-cols-2 gap-2">
          {navigation.filter((label) => label !== 'Home').map((label) => (
            <button type="button" key={label} className={control} onClick={() => navigate(label)}>{label}</button>
          ))}
        </nav>
      </section>

      <dialog
        ref={dialog}
        aria-labelledby="cafe-panel-title"
        onClose={() => trigger.current?.focus()}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}
        onKeyDown={(event) => {
          if (page === 'Photos' && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
            event.preventDefault()
            turnPhoto(event.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
        className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-md border border-[#6c5c4d] bg-[#201914] text-[#fff6e8] shadow-2xl backdrop:bg-black/75"
      >
        <div className="p-5 sm:p-7">
          <header className="mb-5 flex items-start justify-between gap-4 border-b border-[#6c5c4d] pb-4">
            <div>
              <p className="mb-1 text-sm font-medium tracking-[0.17em] text-[#ebca8d] uppercase">Café Regina</p>
              <h2 id="cafe-panel-title" className="font-serif text-3xl">{page}</h2>
            </div>
            <button ref={close} type="button" className={control} onClick={() => dialog.current?.close()}>Close</button>
          </header>

          {page === 'Drinks' && (
            <>
              <p className={prose}>Explore a sample drinks menu. Ask at the café for current selections.</p>
              <div className="mt-4 grid grid-cols-2 gap-2" role="group" aria-label="Drink categories">
                {drinkMenu.map(({ name }, i) => (
                  <button
                    type="button"
                    key={name}
                    aria-pressed={category === i}
                    className={`${control} aria-pressed:border-[#ebca8d] aria-pressed:bg-[#ebca8d] aria-pressed:text-[#201914]`}
                    onClick={() => setCategory(i)}
                  >{name}</button>
                ))}
              </div>
              <ul aria-label={drinkMenu[category].name} aria-live="polite" className="mt-4 divide-y divide-[#6c5c4d]">
                {drinkMenu[category].items.map((item) => <li key={item} className="py-3 text-sm">{item}</li>)}
              </ul>
            </>
          )}
          {page === 'Small Hunger' && <p className={prose}>Stopping by for something small? Ask the café what bites are available on the day.</p>}
          {page === 'Suggestions' && (
            <>
              <p className={prose}>Not sure where to start? Browse the draft beers or try something from the aperitif selection.</p>
              <button type="button" className={`mt-4 ${control}`} onClick={() => { navigate('Drinks', 1); close.current?.focus() }}>Explore aperitifs</button>
            </>
          )}
          {page === 'Photos' && (
            <>
              <div aria-live="polite"><GalleryPhoto key={photo} index={photo} /></div>
              <div className="mt-4 flex items-center justify-between gap-2">
                <button type="button" className={control} onClick={() => turnPhoto(-1)}>Previous</button>
                <span className={prose}>{photo + 1} / {photos.length}</span>
                <button type="button" className={control} onClick={() => turnPhoto(1)}>Next</button>
              </div>
            </>
          )}
          {page === 'About Us' && (
            <p className={prose}>Café Regina is not only the oldest, but also the nicest café in Zelzate and the surrounding area. So be sure to come by and enjoy a good time!</p>
          )}
          {page === 'Contact Us' && (
            <>
              <address className={`${prose} not-italic`}>Café Regina<br />Grote Markt 15<br />9060 Zelzate, Belgium</address>
              <a
                className={`mt-4 inline-flex items-center ${control}`}
                href="https://www.google.com/maps/search/?api=1&query=Caf%C3%A9+Regina%2C+Grote+Markt+15%2C+9060+Zelzate"
                target="_blank"
                rel="noreferrer"
              >Get directions (opens in a new tab)</a>
            </>
          )}
        </div>
      </dialog>
    </main>
  )
}
