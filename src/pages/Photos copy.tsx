
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { cafeArtwork, photos, prose, control } from '../data/cafe'

function GalleryPhoto({ index }: { index: number }) {
  const [failed, setFailed] = useState(false)

  const {
    name,
    crop: [x, y, width, height],
  } = photos[index]

  return (
    <figure>
      <div className="flex min-h-64 items-center justify-center overflow-hidden rounded-sm bg-[#100d0b] p-4 sm:min-h-96">
        {failed ? (
          <p className={prose}>Photo unavailable.</p>
        ) : (
          <div
            className="relative isolate overflow-hidden"
            style={{
              width: `min(100%, calc(var(--spacing) * 60 * ${width / height}))`,
              aspectRatio: width / height,
            }}
          >
            <img
              src={cafeArtwork}
              alt={name}
              onError={() => setFailed(true)}
              className="absolute max-w-none"
              style={{
                width: `${(1024 / width) * 100}%`,
                left: `${(-x / width) * 100}%`,
                top: `${(-y / height) * 100}%`,
              }}
            />
          </div>
        )}
      </div>

      <figcaption className="mt-4 text-center text-cafe-muted">
        {name}
      </figcaption>
    </figure>
  )
}

export default function Photos() {
  const [searchParams, setSearchParams] = useSearchParams()

  const requestedPhoto = Number(searchParams.get('photo') ?? 0)

  const [photo, setPhoto] = useState(() =>
    Number.isInteger(requestedPhoto) &&
    requestedPhoto >= 0 &&
    requestedPhoto < photos.length
      ? requestedPhoto
      : 0,
  )

  function selectPhoto(index: number) {
    setPhoto(index)
    setSearchParams({ photo: String(index) })
  }

  function turnPhoto(step: number) {
    const next = (photo + step + photos.length) % photos.length
    selectPhoto(next)
  }

  return (
    <main className="min-h-dvh bg-cafe-dark text-cafe-cream">

      {/* Original Café Regina artwork */}
      <section className="mx-auto max-w-6xl px-6 pt-16 sm:pt-20">
        <h1 className="text-center font-cafe text-5xl text-cafe-gold">
          Our Photos
        </h1>

        <p className="mt-4 text-center text-cafe-muted">
          A glimpse into the atmosphere of Café Regina.
        </p>

        <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-sm">
          <img
            src={cafeArtwork}
            alt="Café Regina interior and atmosphere"
            className="h-auto w-full"
          />
        </div>
      </section>

      {/* Interactive photo slider */}
      <section
        className="mx-auto max-w-5xl px-6 pb-20 pt-20 sm:pt-28"
        aria-label="Photo gallery"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') {
            event.preventDefault()
            turnPhoto(-1)
          }

          if (event.key === 'ArrowRight') {
            event.preventDefault()
            turnPhoto(1)
          }
        }}
      >
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cafe-gold">
            Gallery
          </p>

          <h2 className="mt-3 font-cafe text-4xl text-cafe-cream sm:text-5xl">
            Moments at Café Regina
          </h2>

          <p className="mt-4 text-cafe-muted">
            Take a closer look at our café and drinks.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <div aria-live="polite" aria-atomic="true">
            <GalleryPhoto key={photo} index={photo} />
          </div>

          {/* Slider controls */}
          <div className="mt-7 flex items-center justify-between gap-3">
            <button
              type="button"
              className={control}
              onClick={() => turnPhoto(-1)}
              aria-label="Previous photo"
            >
              <span aria-hidden="true">←</span>
              <span className="ml-2">Previous</span>
            </button>

            <span className="text-sm tabular-nums text-cafe-muted">
              {String(photo + 1).padStart(2, '0')} /{' '}
              {String(photos.length).padStart(2, '0')}
            </span>

            <button
              type="button"
              className={control}
              onClick={() => turnPhoto(1)}
              aria-label="Next photo"
            >
              <span className="mr-2">Next</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          {/* Slide indicators */}
          <div className="mt-7 flex justify-center gap-3">
            {photos.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Show photo ${index + 1}: ${item.name}`}
                aria-pressed={photo === index}
                onClick={() => selectPhoto(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  photo === index
                    ? 'w-8 bg-cafe-gold'
                    : 'w-2.5 bg-[#6c5c4d] hover:bg-cafe-muted'
                }`}
              />
            ))}
          </div>

          {/* Photo names */}
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {photos.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => selectPhoto(index)}
                className={`rounded-sm px-3 py-2 text-xs transition ${
                  photo === index
                    ? 'bg-[#ebca8d]/10 text-cafe-gold'
                    : 'text-cafe-muted hover:text-cafe-gold'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
