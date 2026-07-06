import {
  BarChart3,
  Calculator,
  Languages,
  PhoneCall,
  QrCode,
  Eye,
  RefreshCw,
  Wallet,
  Zap,
} from 'lucide-react'
import Logo from '../components/Logo'
import Navbar from '../components/Navbar'

const legalLinks = [
  { label: 'Confidentialité', href: 'https://pro.rideli.fr/privacy' },
  { label: 'CGU', href: 'https://pro.rideli.fr/cgu' },
  { label: 'Mentions légales', href: 'https://pro.rideli.fr/mentions-legales' },
]

const steps = [
  {
    number: '01',
    title: 'Configure ta page',
    description:
      'Tarifs au km, à la minute, forfait de base. Photo, véhicule, langues parlées.',
  },
  {
    number: '02',
    title: 'Pose ton QR code',
    description:
      'Fixe la plaque sur le dossier du siège passager, imprime-la, affiche-la où tu veux.',
  },
  {
    number: '03',
    title: 'Récupère tes clients',
    description:
      'Ils scannent, estiment, réservent. Et gardent ton lien pour la prochaine course.',
  },
]

const benefits = [
  {
    icon: Wallet,
    title: '0 % de commission',
    description:
      'Ce que le client paie, tu le gardes. Pas de plateforme qui prélève, pas de surprise en fin de mois. 100 % pour toi, à chaque course.',
  },
  {
    icon: RefreshCw,
    title: 'Tes clients reviennent directement',
    description:
      "Ta plaque devient ta carte de visite permanente. Le client qui t'a aimé te retrouve en un scan, sans appli, sans intermédiaire, sans commission.",
  },
  {
    icon: Zap,
    title: 'Bon de commande instantané',
    description:
      'Ton client scanne, entre son trajet, voit le prix et envoie sa réservation en moins de 30 secondes. Tu reçois un bon de commande complet. Prêt à confirmer.',
  },
]

const features = [
  { icon: Calculator, title: 'Estimation instantanée' },
  { icon: PhoneCall, title: 'Appel et WhatsApp directs' },
  { icon: QrCode, title: 'QR code unique' },
  { icon: Eye, title: 'Tarifs transparents' },
  { icon: BarChart3, title: 'Stats en temps réel' },
  { icon: Languages, title: 'Multi-langues' },
]

function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="flex-1 flex items-center bg-[#F2F6FF] px-4 py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center w-full">
          <div>
            <span className="inline-block bg-eco-light text-eco-dark border border-eco/30 rounded-full px-4 py-1 text-xs font-sans font-semibold tracking-wide">
              0% DE COMMISSION
            </span>

            <h1 className="font-heading font-black text-4xl md:text-6xl text-gray-900 mt-6">
              Tes clients, Tes{' '}
              <span
                className="italic font-bold"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                tarifs.
              </span>
            </h1>

            <p className="font-sans text-gray-600 text-lg mt-6">
              Les clients réservent directement sur ta page personnalisée, sans
              intermédiaire.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-8">
              <a href="https://pro.rideli.fr/shop" className="btn-primary">
                Commencer maintenant
              </a>
              <a href="https://pro.rideli.fr/auth" className="btn-ghost">
                Se connecter
              </a>
            </div>
          </div>

          <div className="hidden md:block">
            <img
              src={`${import.meta.env.BASE_URL}hero-image.png`}
              alt="Aperçu de l'application Rideli"
              draggable={false}
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-black text-3xl md:text-4xl text-gray-900 text-center">
            Tout reste dans ta poche
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {benefits.map(({ icon: Icon, title, description }) => (
              <div key={title} className="card p-8">
                <div className="w-12 h-12 rounded-lg bg-[#EEF2FA] flex items-center justify-center">
                  <Icon size={24} className="text-[#0B3B83]" />
                </div>
                <h3 className="font-heading font-bold text-xl text-gray-900 mt-5">
                  {title}
                </h3>
                <p className="font-sans text-gray-600 mt-3 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#003366] px-4 py-20">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="font-heading font-black text-3xl md:text-4xl text-white">
            Ton business en 3 étapes
          </h2>
          <p className="font-sans text-[#ADBFEB] text-lg mt-4">
            5 minutes pour configurer. 0 € pour commencer.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-12 text-left">
            {steps.map(({ number, title, description }) => (
              <div key={number} className="relative overflow-hidden p-8">
                <span className="font-heading font-black text-8xl text-white/10 leading-none">
                  {number}
                </span>
                <h3 className="font-heading font-bold text-xl text-white mt-4">
                  {title}
                </h3>
                <p className="font-sans text-[#ADBFEB] mt-3 leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-50 px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-black text-3xl md:text-4xl text-gray-900 text-center">
            Tout ce qu'il te faut, rien de plus
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
            {features.map(({ icon: Icon, title }) => (
              <div key={title} className="card p-6 flex items-center gap-4">
                <div className="w-12 h-12 shrink-0 rounded-lg bg-[#EEF2FA] flex items-center justify-center">
                  <Icon size={22} className="text-[#0B3B83]" />
                </div>
                <h3 className="font-heading font-bold text-lg text-gray-900">
                  {title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#003366] px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading font-black text-3xl md:text-4xl text-white">
            Reprends le contrôle de ta clientèle
          </h2>
          <p className="font-sans text-[#ADBFEB] text-lg mt-4">
            Rejoins les chauffeurs qui fidélisent leurs clients et augmentent
            leurs revenus sans commission, sans engagement.
          </p>

          <a
            href="https://pro.rideli.fr/shop"
            className="btn-primary inline-block mt-8"
          >
            Commander ma plaque
          </a>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 mt-8 font-sans text-sm text-[#ADBFEB]">
            <span>Indépendant</span>
            <span className="text-white/30">·</span>
            <span>Sans commission</span>
            <span className="text-white/30">·</span>
            <span>Sans engagement</span>
          </div>
        </div>
      </section>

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
    </div>
  )
}

export default Landing
