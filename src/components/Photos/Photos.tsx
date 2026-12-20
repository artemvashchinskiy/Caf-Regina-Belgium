
import { useCallback, useEffect, useRef, useState } from 'react'
import { drinkMenu, smallHungerMenu } from '../../data/cafe'

type GalleryPhoto = {
  src: string
  title: string
  category: string
  description?: string
}

const environmentPhotos: GalleryPhoto[] = [
  {
    src: '/assets/environment/event_presentation.jpg',
    title: 'Special Occasions',
    category: 'Café & Events',
  },
  {
    src: '/assets/environment/event_presentation1.jpg',
    title: 'Time Together',
    category: 'Café & Events',
  },
  {
    src: '/assets/environment/event_presentation2.jpg',
    title: 'Celebrations at Café Regina',
    category: 'Café & Events',
  },
  {
    src: '/assets/environment/exterior.jpg',
    title: 'A Warm Welcome',
    category: 'Our Café',
  },
  {
    src: '/assets/environment/façade.jpg',
    title: 'The Café Regina Façade',
    category: 'Our Café',
  },
  {
    src: '/assets/environment/interior_env1.jpg',
    title: 'Inside Café Regina',
    category: 'Our Interior',
  },
  {
    src: '/assets/environment/interior_env2.jpg',
    title: 'A Welcoming Atmosphere',
    category: 'Our Interior',
  },
  {
    src: '/assets/environment/interior_env3.jpg',
    title: 'The Café Atmosphere',
    category: 'Our Interior',
  },
  {
    src: '/assets/environment/interior_env4.jpg',
    title: 'The Little Details',
    category: 'Our Interior',
  },
  {
    src: '/assets/environment/interior_env5.jpg',
    title: 'A Place to Enjoy',
    category: 'Our Interior',
  },
]

const drinkPhotos: GalleryPhoto[] = drinkMenu.flatMap((category) =>
  category.items.map((item) => ({
    src: item.image,
    title: item.name,
    category: category.name,
    description: item.description,
  })),
)

const smallHungerPhotos: GalleryPhoto[] = smallHungerMenu.map((item) => ({
  src: item.image,
  title: item.title,
  category: item.category,
  description: item.description,
}))

const galleryPhotos: GalleryPhoto[] = [
  ...environmentPhotos,
  ...drinkPhotos,
  ...smallHungerPhotos,
]

function AntiqueFrame({
  photo,
  onClick,
}: {
  photo: GalleryPhoto
  onClick: () => void
}) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className="group">
      <button
        type="button"
        onClick={onClick}
        aria-label={`View photograph: ${photo.title}`}
        className="block w-full cursor-zoom-in text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cafe-gold"
      >
        {/* Outer antique frame */}
        <div className="relative bg-gradient-to-br from-[#a98550] via-[#4b2e1c] to-[#b18a53] p-2 shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_18px_38px_rgba(0,0,0,0.55)] sm:p-3">
          {/* Decorative inner frame */}
          <div className="border border-[#d7b77e]/70 bg-[#d7c09a] p-2 sm:p-3">
            {/* Photograph mount */}
            <div className="flex aspect-[4/3] items-center justify-center overflow-hidden border border-[#6d5034]/50 bg-[#17110d] p-2 sm:p-3">
              {failed ? (
                <div className="flex h-full w-full items-center justify-center text-center">
                  <p className="px-4 text-xs text-[#c7b99f]">
                    Photograph unavailable
                  </p>
                </div>
              ) : (
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  onError={() => setFailed(true)}
                  className="h-full w-full object-contain transition duration-700 group-hover:scale-[1.03]"
                />
              )}
            </div>
          </div>

          {/* Decorative corner details */}
          <span className="pointer-events-none absolute left-1 top-1 h-3 w-3 border-l border-t border-[#e1c38e]" />
          <span className="pointer-events-none absolute right-1 top-1 h-3 w-3 border-r border-t border-[#e1c38e]" />
          <span className="pointer-events-none absolute bottom-1 left-1 h-3 w-3 border-b border-l border-[#e1c38e]" />
          <span className="pointer-events-none absolute bottom-1 right-1 h-3 w-3 border-b border-r border-[#e1c38e]" />

          {/* Hover hint */}
          <span className="pointer-events-none absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e1c38e]/70 bg-[#17110d]/80 text-lg text-[#e1c38e] opacity-0 transition group-hover:opacity-100">
            +
          </span>
        </div>
      </button>

      <figcaption className="mt-4 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-cafe-gold">
          {photo.category}
        </p>

        <h3 className="mt-2 font-cafe text-lg text-cafe-cream transition group-hover:text-cafe-gold">
          {photo.title}
        </h3>
      </figcaption>
    </figure>
  )
}

function ViewerImage({ photo }: { photo: GalleryPhoto }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="relative flex h-[min(65vh,720px)] w-full items-center justify-center overflow-hidden bg-[#100c09]">
      {!failed && (
        <img
          src={photo.src}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl"
        />
      )}

      {failed ? (
        <p className="relative px-6 text-center text-sm text-[#c7b99f]">
          This photograph could not be loaded.
        </p>
      ) : (
        <img
          src={photo.src}
          alt={photo.title}
          onError={() => setFailed(true)}
          className="relative z-10 h-full w-full object-contain"
        />
      )}

      <div className="pointer-events-none absolute inset-0 z-20 border border-white/10 shadow-[inset_0_0_70px_rgba(0,0,0,0.35)]" />
    </div>
  )
}


function PhotoViewer({
  photos,
  initialIndex,
  onClose,
}: {
  photos: GalleryPhoto[]
  initialIndex: number
  onClose: () => void
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex)
  const [isPaused, setIsPaused] = useState(false)
  const pauseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  const currentPhoto = photos[currentIndex]

  const pauseSlideshow = useCallback(() => {
    setIsPaused(true)

    if (pauseTimeout.current) {
      clearTimeout(pauseTimeout.current)
    }

    pauseTimeout.current = setTimeout(() => {
      setIsPaused(false)
      pauseTimeout.current = null
    }, 12000)
  }, [])

  const goToPhoto = useCallback(
    (index: number) => {
      pauseSlideshow()
      setCurrentIndex((index + photos.length) % photos.length)
    },
    [pauseSlideshow, photos.length],
  )

  const showPrevious = useCallback(() => {
    goToPhoto(currentIndex - 1)
  }, [currentIndex, goToPhoto])

  const showNext = useCallback(() => {
    goToPhoto(currentIndex + 1)
  }, [currentIndex, goToPhoto])

  // Automatic slideshow.
  useEffect(() => {
    if (isPaused || photos.length <= 1) return

    const timer = setTimeout(() => {
      setCurrentIndex((previous) => (previous + 1) % photos.length)
    }, 5000)

    return () => clearTimeout(timer)
  }, [currentIndex, isPaused, photos.length])

  // Keyboard navigation.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') showPrevious()
      if (event.key === 'ArrowRight') showNext()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose, showNext, showPrevious])

  // Prevent background scrolling.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  // Clean up pause timer.
  useEffect(() => {
    return () => {
      if (pauseTimeout.current) {
        clearTimeout(pauseTimeout.current)
      }
    }
  }, [])

  if (!currentPhoto) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/95 px-3 py-5 backdrop-blur-md sm:px-6 sm:py-8"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Photo gallery viewer"
        className="my-auto w-full max-w-6xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Heading and close button */}
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-cafe-gold">
              {currentPhoto.category}
            </p>

            <h2 className="mt-2 font-cafe text-2xl text-cafe-cream sm:text-3xl">
              {currentPhoto.title}
            </h2>

            {currentPhoto.description && (
              <p className="mt-2 max-w-2xl text-sm leading-6 text-cafe-muted">
                {currentPhoto.description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="cursor-pointer group flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#806342] bg-[#21170f] text-[#e1c38e] shadow-md transition-colors duration-200 hover:border-cafe-gold hover:bg-[#a98550] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cafe-gold"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Photograph frame - no controls over the image */}
        <div className="bg-gradient-to-br from-[#a98550] via-[#4b2e1c] to-[#b18a53] p-2 shadow-[0_20px_70px_rgba(0,0,0,0.6)] sm:p-3">
          <div className="border border-[#d7b77e]/70 bg-[#d7c09a] p-2 sm:p-3">
            <div className="overflow-hidden border border-[#6d5034]/50">
              <ViewerImage
                key={currentPhoto.src}
                photo={currentPhoto}
              />
            </div>
          </div>
        </div>

        {/* Navigation controls - separate from photograph */}
        {/* Navigation controls */}
        <div className="mt-6 flex items-center justify-between gap-4">

          {/* Previous */}
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous photograph"
            className="cursor-pointer group inline-flex h-12 items-center justify-center gap-3 rounded-sm border border-[#806342] bg-[#21170f] px-4 text-[#e1c38e] transition-colors duration-200 hover:border-cafe-gold hover:bg-[#3b2a1c] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cafe-gold sm:min-w-36"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:-translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>

            <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
              Previous
            </span>
          </button>

          {/* Photo counter */}
          <div className="flex flex-col items-center">
            <p className="text-sm tracking-widest text-cafe-cream">
              <span className="text-cafe-gold">
                {String(currentIndex + 1).padStart(2, '0')}
              </span>
              <span className="mx-2 text-[#806342]">/</span>
              {String(photos.length).padStart(2, '0')}
            </p>

            <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-cafe-muted">
              {isPaused ? 'Paused' : 'Now viewing'}
            </p>
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={showNext}
            aria-label="Next photograph"
            className="cursor-pointer group inline-flex h-12 items-center justify-center gap-3 rounded-sm border border-[#806342] bg-[#21170f] px-4 text-[#e1c38e] transition-colors duration-200 hover:border-cafe-gold hover:bg-[#3b2a1c] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cafe-gold sm:min-w-36"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
              Next
            </span>

            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>

        </div>

        {/* Progress indicator */}
        <div className="mt-5 h-px overflow-hidden bg-[#49382a]">
          <div
            className="h-full bg-cafe-gold transition-[width] duration-500"
            style={{
              width: `${((currentIndex + 1) / photos.length) * 100}%`,
            }}
          />
        </div>

        <p className="mt-4 text-center text-[10px] uppercase tracking-[0.2em] text-cafe-muted">
          Use navigation buttons or keyboard arrows · Esc to close
        </p>
      </section>
    </div>
  )
}


export default function Photos() {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null)

  const closeViewer = useCallback(() => {
    setSelectedPhoto(null)
  }, [])

  return (
    <section
      id="photo-gallery"
      className="relative overflow-hidden bg-[#17110d] px-6 py-20 sm:py-28"
    >
      {/* Subtle background decoration */}
      <div
        className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-cafe-gold/5 blur-3xl"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-40 bottom-20 h-96 w-96 rounded-full bg-cafe-gold/5 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl">
        <header className="mx-auto mb-16 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cafe-gold">
            A collection of moments
          </p>

          <h2 className="mt-4 font-cafe text-4xl text-cafe-cream sm:text-5xl">
            The Gallery
          </h2>

          <p className="mt-5 leading-7 text-cafe-muted">
            From our welcoming interiors to the drinks and little
            treats we serve, discover more of Café Regina.
          </p>

          <div className="mx-auto mt-7 h-px w-24 bg-cafe-gold/60" />
        </header>

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {galleryPhotos.map((photo, index) => (
            <AntiqueFrame
              key={photo.src}
              photo={photo}
              onClick={() => setSelectedPhoto(index)}
            />
          ))}
        </div>
      </div>

      {/* Open the viewer at the photograph the visitor selected */}
      {selectedPhoto !== null && (
        <PhotoViewer
          photos={galleryPhotos}
          initialIndex={selectedPhoto}
          onClose={closeViewer}
        />
      )}
    </section>
  )
}
