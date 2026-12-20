
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { control } from '../../data/cafe'

const photos = [
  {
    name: 'Special Occasions',
    image: '/assets/environment/event_presentation.jpg',
  },
  {
    name: 'Gatherings',
    image: '/assets/environment/event_presentation1.jpg',
  },
  {
    name: 'Celebrations',
    image: '/assets/environment/event_presentation2.jpg',
  },
  {
    name: 'Café Exterior',
    image: '/assets/environment/exterior.jpg',
  },
  {
    name: 'Our Façade',
    image: '/assets/environment/façade.jpg',
  },
  {
    name: 'Inside Café Regina',
    image: '/assets/environment/interior_env1.jpg',
  },
  {
    name: 'A Comfortable Corner',
    image: '/assets/environment/interior_env2.jpg',
  },
  {
    name: 'Café Atmosphere',
    image: '/assets/environment/interior_env3.jpg',
  },
  {
    name: 'Interior Details',
    image: '/assets/environment/interior_env4.jpg',
  },
  {
    name: 'A Place to Enjoy',
    image: '/assets/environment/interior_env5.jpg',
  },
]

const SLIDE_INTERVAL = 5000
const USER_PAUSE_DURATION = 12000

function GalleryPhoto({ index }: { index: number }) {
  const [failed, setFailed] = useState(false)
  const photo = photos[index]

  return (
    <figure className="w-full">
      {/* Fixed-size presentation stage */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#b18a53]/50 bg-[#100d0b] shadow-[0_25px_70px_rgba(0,0,0,0.45)]">
        {failed ? (
          <div className="flex h-full w-full items-center justify-center">
            <p className="text-sm text-cafe-muted">
              Photo unavailable.
            </p>
          </div>
        ) : (
          <>
            {/* Subtle background fills empty space around the photo */}
            <img
              src={photo.image}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
            />

            {/* Main photograph */}
            <div className="absolute inset-0 flex items-center justify-center p-3 sm:p-5">
              <img
                src={photo.image}
                alt={photo.name}
                onError={() => setFailed(true)}
                className="h-full w-full object-contain drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)]"
              />
            </div>

            {/* Subtle vignette */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />
          </>
        )}

        {/* Decorative frame */}
        <div className="pointer-events-none absolute inset-2 border border-white/10 sm:inset-3" />
      </div>

      <figcaption className="mt-5 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-cafe-gold">
          Café Regina
        </span>

        <h3 className="mt-2 font-cafe text-2xl text-cafe-cream sm:text-3xl">
          {photo.name}
        </h3>
      </figcaption>
    </figure>
  )
}

export default function Slider() {
  const [searchParams, setSearchParams] = useSearchParams()

  const requestedPhoto = Number(searchParams.get('photo') ?? 0)

  const initialPhoto =
    Number.isInteger(requestedPhoto) &&
    requestedPhoto >= 0 &&
    requestedPhoto < photos.length
      ? requestedPhoto
      : 0

  const [photo, setPhoto] = useState(initialPhoto)
  const [isPaused, setIsPaused] = useState(false)

  const pauseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Pause automatic sliding after manual interaction.
  function pauseSlideshow() {
    setIsPaused(true)

    if (pauseTimeout.current) {
      clearTimeout(pauseTimeout.current)
    }

    pauseTimeout.current = setTimeout(() => {
      setIsPaused(false)
      pauseTimeout.current = null
    }, USER_PAUSE_DURATION)
  }

  // Manual selection always pauses autoplay.
  function selectPhoto(index: number) {
    pauseSlideshow()

    const next = (index + photos.length) % photos.length

    setPhoto(next)
    setSearchParams({ photo: String(next) }, { replace: true })
  }

  function turnPhoto(step: number) {
    pauseSlideshow()

    setPhoto((current) => {
      const next = (current + step + photos.length) % photos.length

      return next
    })
  }

  // Automatic slideshow.
  // A new timeout starts after every slide change.
  useEffect(() => {
    if (isPaused) return

    const interval = window.setTimeout(() => {
      setPhoto((current) => (current + 1) % photos.length)
    }, SLIDE_INTERVAL)

    return () => window.clearTimeout(interval)
  }, [photo, isPaused])

  // Keep the URL synchronized with the selected photograph.
  useEffect(() => {
    if (Number(searchParams.get('photo') ?? 0) !== photo) {
      setSearchParams(
        { photo: String(photo) },
        { replace: true },
      )
    }
  }, [photo, searchParams, setSearchParams])

  // Clean up the pause timer when the component unmounts.
  useEffect(() => {
    return () => {
      if (pauseTimeout.current) {
        clearTimeout(pauseTimeout.current)
      }
    }
  }, [])

  return (
    <section
      id="cafe-slider"
      className="bg-cafe-dark px-6 pb-24 pt-20 sm:pb-28 sm:pt-28"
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
      <div className="mx-auto max-w-5xl">
        {/* Section heading */}
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cafe-gold">
            Gallery
          </p>

          <h2 className="mt-3 font-cafe text-4xl text-cafe-cream sm:text-5xl">
            Moments at Café Regina
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-cafe-muted">
            Take a closer look at our café, its atmosphere,
            and the little details that make it special.
          </p>

          <div className="mx-auto mt-7 h-px w-20 bg-cafe-gold/60" />
        </div>

        {/* Main slider */}
        <div className="mx-auto max-w-4xl">
          <div aria-live="polite" aria-atomic="true">
            <GalleryPhoto key={photo} index={photo} />
          </div>

          {/* Navigation controls */}
          <div className="mt-9 flex items-center justify-between gap-3">
            <button
              type="button"
              className={control}
              onClick={() => turnPhoto(-1)}
              aria-label="Previous photo"
            >
              <span aria-hidden="true">←</span>
              <span className="ml-2">Previous</span>
            </button>

            <span className="text-sm tabular-nums tracking-wider text-cafe-muted">
              {String(photo + 1).padStart(2, '0')}
              <span className="mx-2 text-cafe-gold/50">/</span>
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
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {photos.map((item, index) => (
              <button
                key={item.name}
                type="button"
                aria-label={`Show photo ${index + 1}: ${item.name}`}
                aria-pressed={photo === index}
                onClick={() => selectPhoto(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  photo === index
                    ? 'w-9 bg-cafe-gold'
                    : 'w-2 bg-[#6c5c4d] hover:bg-cafe-muted'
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
                aria-pressed={photo === index}
                className={`rounded-sm px-3 py-2 text-xs transition duration-300 ${
                  photo === index
                    ? 'bg-[#ebca8d]/10 text-cafe-gold'
                    : 'text-cafe-muted hover:bg-white/5 hover:text-cafe-gold'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Slideshow status */}
          <p className="mt-8 text-center text-[10px] uppercase tracking-[0.2em] text-cafe-muted/70">
            {isPaused
              ? 'Automatic slideshow will resume shortly'
              : 'Automatic slideshow'}
          </p>
        </div>
      </div>
    </section>
  )
}
