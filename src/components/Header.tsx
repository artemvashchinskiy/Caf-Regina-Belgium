
import { useEffect, useRef, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const navigation = [
  { name: 'Home', path: '/' },
  { name: 'Drinks', path: '/drinks' },
  { name: 'Small Hunger', path: '/small-hunger' },
  { name: 'Suggestions', path: '/suggestions' },
  { name: 'Photos', path: '/photos' },
  { name: 'About Us', path: '/about-us' },
  { name: 'Contact Us', path: '/contact-us' },
]

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => {
    if (!isMenuOpen) return

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        closeMenu()
      }
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu()
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isMenuOpen])

  const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
    `font-cafe text-base leading-none tracking-wide transition-colors duration-300 hover:text-cafe-gold xl:text-lg ${
      isActive ? 'text-cafe-gold' : 'text-cafe-muted'
    }`

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `border-b border-white/5 py-3 font-cafe text-lg tracking-wide transition-colors last:border-b-0 hover:text-cafe-gold ${
      isActive ? 'text-cafe-gold' : 'text-cafe-muted'
    }`

  return (
    <header
      ref={headerRef}
      className="relative z-50 border-b border-white/10 bg-cafe-dark"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="font-cafe text-3xl text-cafe-gold"
        >
          Café Regina
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-7">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={desktopLinkClass}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Mobile burger button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/15 text-cafe-gold transition-colors hover:bg-white/10 lg:hidden"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMenuOpen ? (
            /* Close icon */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 6l12 12M18 6L6 18"
              />
            </svg>
          ) : (
            /* Burger icon */
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          className="flex flex-col border-t border-white/10 bg-cafe-dark px-6 py-4 lg:hidden"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              onClick={closeMenu}
              className={mobileLinkClass}
            >
              {item.name}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}

export default Header
