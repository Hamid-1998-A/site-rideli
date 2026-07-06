import Logo from './Logo'

function Navbar() {
  return (
    <header className="bg-white border-b border-gray-100 h-16 px-4 flex items-center justify-between">
      <a href="/">
        <Logo size="md" />
      </a>
      <nav className="flex items-center gap-4">
        <a
          href="https://pro.rideli.fr/auth"
          className="font-sans font-semibold text-sm text-[#333333] hover:text-brand transition-all duration-300 ease-in-out"
        >
          Se connecter
        </a>
        <a href="https://pro.rideli.fr/shop" className="btn-primary text-sm px-4 py-2">
          Commencer maintenant
        </a>
      </nav>
    </header>
  )
}

export default Navbar
