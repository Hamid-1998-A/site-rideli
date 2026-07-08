import Logo from './Logo'

const legalLinks = [
  { label: 'Confidentialité', href: 'https://pro.rideli.fr/privacy' },
  { label: 'CGU', href: 'https://pro.rideli.fr/cgu' },
  { label: 'Mentions légales', href: 'https://pro.rideli.fr/mentions-legales' },
]

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 px-4 py-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <Logo size="sm" />

        <p className="font-sans text-sm text-gray-500 order-last md:order-none">
          © {new Date().getFullYear()} Rideli. Tous droits réservés.
        </p>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {legalLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-sans text-sm text-gray-500 hover:text-brand transition-all duration-300 ease-in-out"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}

export default Footer
