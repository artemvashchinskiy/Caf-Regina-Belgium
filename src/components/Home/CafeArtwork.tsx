
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cafeArtwork, navigation, drinkMenu } from '../../data/cafe'

type HotspotProps = {
  label: string
  x: number
  y: number
  width: number
  height?: number
  onClick: () => void
}

function Hotspot({
  label,
  x,
  y,
  width,
  height = 44,
  onClick,
}: HotspotProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="absolute hidden cursor-pointer rounded-sm border border-transparent hover:border-[#f4d59c]/70 hover:bg-white/10 focus-visible:bg-black/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f4d59c] min-[700px]:block"
      style={{
        left: `${x / 10.24}%`,
        top: `${y / (943 / 1200 * 10.24)}%`,
        width: `${width / 10.24}%`,
        minHeight: 44,
        height,
      }}
    />
  )
}

export default function CafeArtwork() {
  const navigate = useNavigate()
  const [artworkFailed, setArtworkFailed] = useState(false)

  return (
    <>
      {!artworkFailed && (
        <div className="mx-auto max-w-[1200px] overflow-hidden">
          <div className="relative -ml-[3.14%] w-[146.29%] min-[700px]:ml-0 min-[700px]:w-full">
            <img
              src={cafeArtwork}
              alt="Café Regina"
              width={2400}
              height={1886}
              onError={() => setArtworkFailed(true)}
              className="block h-auto w-full select-none"
            />

            {/* Main navigation hotspots */}
            <nav aria-label="Café Regina navigation">
              {navigation.map((item, index) => {
                const slots = [
                  [255, 43],
                  [298, 47],
                  [345, 82],
                  [427, 72],
                  [499, 54],
                  [553, 56],
                  [609, 73],
                ]

                return (
                  <Hotspot
                    key={item.label}
                    label={item.label}
                    x={slots[index][0]}
                    y={32}
                    width={slots[index][1]}
                    onClick={() => navigate(item.path)}
                  />
                )
              })}
            </nav>

            {/* Logo / Home */}
            <Hotspot
              label="Café Regina home"
              x={69}
              y={38}
              width={58}
              height={56}
              onClick={() => navigate('/')}
            />

            {/* Contact area */}
            <Hotspot
              label="Contact Café Regina"
              x={548}
              y={481}
              width={130}
              onClick={() => navigate('/contact-us')}
            />

            {/* Photo gallery hotspots */}
            {['At the bar', 'A drink with lime', 'An aperitif', 'A berry cocktail', 'A purple cocktail'].map(
              (name, index) => (
                <Hotspot
                  key={name}
                  label={`Photo ${index + 1}: ${name}`}
                  x={[225, 416, 441, 466, 491][index]}
                  y={515}
                  width={index === 0 ? 188 : 24}
                  onClick={() => navigate(`/photos?photo=${index}`)}
                />
              ),
            )}

            {/* Drinks menu hotspots */}
            <section aria-label="Drinks menu">
              {drinkMenu.map((category, index) => (
                <Hotspot
                  key={category.name}
                  label={category.name}
                  x={470}
                  y={634 + index * 32}
                  width={164}
                  onClick={() => navigate(`/drinks?category=${index}`)}
                />
              ))}

              <Hotspot
                label="All drinks"
                x={470}
                y={762}
                width={136}
                onClick={() => navigate('/drinks')}
              />
            </section>
          </div>
        </div>
      )}

      {/* Mobile navigation and artwork fallback */}
      <section className={`mx-auto max-w-xl bg-[#17120f] px-5 py-6 ${artworkFailed ? '' : 'min-[700px]:hidden'}`}>
        <p className="font-serif text-2xl text-[#f6e9d6]">Café Regina</p>
        <p className="mt-1 text-sm text-[#ddd2c5]">
          Grote Markt 15, 9060 Zelzate
        </p>

        {artworkFailed && (
          <p className="mt-2 text-sm text-[#ddd2c5]">
            The café artwork couldn't be loaded. You can still explore the café below.
          </p>
        )}

        <nav
          aria-label="Explore Café Regina"
          className="mt-5 grid grid-cols-2 gap-2"
        >
          {navigation
            .filter((item) => item.label !== 'Home')
            .map((item) => (
              <button
                type="button"
                key={item.label}
                onClick={() => navigate(item.path)}
                className="min-h-11 rounded-sm border border-[#6c5c4d] px-3 py-2 text-sm text-[#f6e9d6] hover:border-[#ebca8d] hover:bg-[#3c2d23]"
              >
                {item.label}
              </button>
            ))}
        </nav>
      </section>
    </>
  )
}
