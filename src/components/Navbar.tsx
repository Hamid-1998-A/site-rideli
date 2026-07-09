import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header className="bg-white border-b border-gray-100 h-16 px-4 flex items-center justify-between">
      <a href="/">
        <Logo size="xs" />
      </a>
      <nav className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-6 mr-3">
          <Link
            to="/"
            className="font-sans font-semibold text-sm text-[#333333] hover:text-brand transition-all duration-300 ease-in-out"
          >
            Accueil
          </Link>
          <Link
            to="/blog"
            className="font-sans font-semibold text-sm text-[#333333] hover:text-brand transition-all duration-300 ease-in-out"
          >
            Blog
          </Link>
          <Link
            to="/comment-ca-marche"
            className="font-sans font-semibold text-sm text-[#333333] hover:text-brand transition-all duration-300 ease-in-out"
          >
            Comment ça marche ?
          </Link>
          <Link
            to="/notre-histoire"
            className="font-sans font-semibold text-sm text-[#333333] hover:text-brand transition-all duration-300 ease-in-out"
          >
            Notre histoire
          </Link>
          <a
            href="https://pro.rideli.fr/aide"
            className="font-sans font-semibold text-sm text-[#333333] hover:text-brand transition-all duration-300 ease-in-out"
          >
            Aide
          </a>
        </div>
        <a
          href="https://pro.rideli.fr/auth"
          className="hidden sm:inline-block font-sans font-semibold text-sm text-[#333333] hover:text-brand transition-all duration-300 ease-in-out"
        >
          Se connecter
        </a>
        <a
          href="https://pro.rideli.fr/shop"
          className="hidden sm:inline-block btn-primary text-sm px-4 py-2"
        >
          Commencer maintenant
        </a>

        <a
          href="https://pro.rideli.fr/auth"
          className="btn-primary text-sm px-4 py-2 whitespace-nowrap sm:hidden"
        >
          Se connecter
        </a>
        <div className="relative sm:hidden" ref={menuRef}>
          <button
            type="button"
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-lg py-2 z-50">
              <Link
                to="/"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2.5 font-sans text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-brand transition-all duration-300 ease-in-out"
              >
                Accueil
              </Link>
              <Link
                to="/blog"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2.5 font-sans text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-brand transition-all duration-300 ease-in-out"
              >
                Blog
              </Link>
              <Link
                to="/comment-ca-marche"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2.5 font-sans text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-brand transition-all duration-300 ease-in-out"
              >
                Comment ça marche ?
              </Link>
              <Link
                to="/notre-histoire"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2.5 font-sans text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-brand transition-all duration-300 ease-in-out"
              >
                Notre histoire
              </Link>
              <a
                href="https://pro.rideli.fr/aide"
                className="block px-4 py-2.5 font-sans text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-brand transition-all duration-300 ease-in-out"
              >
                Aide
              </a>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
