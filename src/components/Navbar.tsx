import { Menu } from 'lucide-react'
import Logo from './Logo'

function Navbar() {
  return (
    <header className="bg-white border-b border-gray-100 h-16 px-4 flex items-center justify-between">
      <a href="/">
        <Logo size="xs" />
      </a>
      <nav className="flex items-center gap-3">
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
        <button
          type="button"
          aria-label="Ouvrir le menu"
          className="sm:hidden w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-600"
        >
          <Menu size={18} />
        </button>
      </nav>
    </header>
  )
}

export default Navbar
