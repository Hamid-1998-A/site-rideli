import { useEffect } from 'react'
import type { ReactNode } from 'react'
import {
  ArrowRight,
  Check,
  Clock,
  Flag,
  Heart,
  MessageCircle,
  Quote,
  ShieldCheck,
  TrendingUp,
  UserCircle,
  Wallet,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import TrustBar from '../components/TrustBar'

function Badge({ icon: Icon, label }: { icon: typeof Clock; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-3 py-1.5 text-xs font-sans font-semibold text-gray-700 shadow-sm">
      <Icon size={14} className="text-gray-500" />
      {label}
    </span>
  )
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Clock
  title: string
  description: string
}) {
  return (
    <div className="card p-8">
      <div className="w-12 h-12 rounded-lg bg-[#EEF2FA] flex items-center justify-center">
        <Icon size={24} className="text-[#0B3B83]" />
      </div>
      <h3 className="font-heading font-bold text-xl text-gray-900 mt-5">{title}</h3>
      <p className="font-sans text-gray-600 mt-3 leading-relaxed">{description}</p>
    </div>
  )
}

function MissionItem({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 bg-white/10 rounded-xl px-4 py-3.5">
      <Check size={18} className="shrink-0 mt-0.5 text-eco" strokeWidth={2.5} />
      <span className="font-sans text-[#ADBFEB] leading-relaxed">{children}</span>
    </div>
  )
}

function ValueCard({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof Clock
  title: string
  description: string
}) {
  return (
    <div className="card p-6 flex items-start gap-4">
      <div className="w-12 h-12 shrink-0 rounded-lg bg-[#EEF2FA] flex items-center justify-center">
        <Icon size={22} className="text-[#0B3B83]" />
      </div>
      <div>
        <h3 className="font-heading font-bold text-base text-gray-900">{title}</h3>
        <p className="font-sans text-gray-600 text-sm mt-1 leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

function NotreHistoire() {
  useEffect(() => {
    document.title = 'Notre histoire — Rideli'
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* HERO */}
      <section className="bg-[#F2F6FF] px-4 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-4 py-1.5 text-xs font-sans font-semibold text-gray-800 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
            NOTRE HISTOIRE
          </span>

          <h1 className="font-heading font-black text-4xl md:text-5xl text-gray-900 mt-6">
            Créé par un chauffeur,
            <br />
            pour les chauffeurs.
          </h1>

          <p className="font-sans text-gray-600 text-lg mt-4">
            Parce qu'on a été à votre place. Et qu'on en a eu marre.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            <Badge icon={Clock} label="8 ans sur le terrain" />
            <Badge icon={Flag} label="Entreprise familiale française" />
          </div>
        </div>
      </section>

      {/* SECTION 1 — LE TERRAIN */}
      <section className="bg-white px-4 py-20">
        <div className="max-w-[740px] mx-auto">
          <h2 className="font-heading font-black text-3xl text-gray-900">
            Mon histoire est celle de centaines de chauffeurs
          </h2>

          <p className="font-sans text-gray-700 mt-6 leading-relaxed">
            Si vous lisez ces lignes, c'est probablement parce que vous connaissez ce
            sentiment&nbsp;: un excellent client descend de votre voiture et vous savez qu'il y a
            90&nbsp;% de chances que vous ne le revoyiez jamais.
          </p>
          <p className="font-sans text-gray-700 mt-4 leading-relaxed">
            Pendant 8 ans, j'ai sillonné les routes. Les réveils à 4h du matin, les kilomètres, les
            factures d'entretien, et surtout les 25&nbsp;% de commission qui partent directement
            dans les poches des plateformes. J'ai distribué des centaines de cartes de visite en
            papier :{' '}
            <strong className="text-gray-900">
              elles finissent toutes à la poubelle, oubliées dans une poche ou perdues au fond d'un
              sac.
            </strong>
          </p>
          <p className="font-sans text-gray-700 mt-4 leading-relaxed">
            Je travaillais dur, mais je ne construisais rien pour mon propre avenir. J'ai fini par
            comprendre une chose fondamentale :{' '}
            <strong className="text-gray-900">
              notre plus grande erreur, c'est de ne pas capturer nos clients.
            </strong>
          </p>

          <div className="flex items-start gap-3 bg-brand-50 border-l-4 border-brand rounded-r-xl px-6 py-5 mt-8">
            <Quote size={22} className="shrink-0 mt-0.5 text-brand" fill="currentColor" />
            <p className="font-sans font-semibold text-brand leading-relaxed italic">
              La différence entre un chauffeur qui survit et un chauffeur qui réussit tient en un
              mot&nbsp;: la fidélisation.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2 — LE DÉCLIC / L'ÉQUIPE */}
      <section className="bg-gray-50 px-4 py-20">
        <div className="max-w-[740px] mx-auto">
          <h2 className="font-heading font-black text-3xl text-gray-900">
            C'est pour ça que j'ai créé Rideli
          </h2>

          <p className="font-sans text-gray-700 mt-6 leading-relaxed">
            Le constat était devenu impossible à ignorer. Les commissions des plateformes qui
            augmentent, les clients qu'on ne revoit jamais, la carte papier que personne ne garde.
            Entre collègues chauffeurs VTC et taxi moto, la frustration était la même partout. Il
            fallait une solution. Pas une énième app, pas un gadget :{' '}
            <strong className="text-gray-900">
              un outil concret, pensé par des chauffeurs, qui résout le vrai problème.
            </strong>
          </p>
          <p className="font-sans text-gray-700 mt-4 leading-relaxed">
            Rideli, c'est avant tout une histoire de famille et de terrain. Avec mon équipe, on est
            une petite bande de frères, cousins et amis proches, tous passés par le métier de
            chauffeur VTC et taxi moto. C'est comme ça qu'est née Rideli, il y a moins d'un an :
            une entreprise familiale française avec une mission simple, reprendre le contrôle face
            aux plateformes et construire sa propre clientèle pour devenir rentable.
          </p>
        </div>
      </section>

      {/* SECTION 3 — LA SOLUTION */}
      <section className="bg-white px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-[740px] mx-auto text-center">
            <h2 className="font-heading font-black text-3xl md:text-4xl text-gray-900">
              Une solution simple et clé en main
            </h2>
            <p className="font-sans text-gray-600 text-lg mt-4">
              Une plaque NFC dans votre véhicule. Le passager scanne, découvre votre page vitrine,
              et réserve sa prochaine course directement sur votre WhatsApp.{' '}
              <strong className="text-gray-900">
                Pas d'app à télécharger. Pas d'intermédiaire. Pas de commission.
              </strong>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <FeatureCard
              icon={UserCircle}
              title="Technologie NFC + QR Code"
              description="Le client pose son téléphone sur votre plaque ou scanne le QR code. Vos infos s'affichent instantanément."
            />
            <FeatureCard
              icon={MessageCircle}
              title="Réservation WhatsApp directe"
              description="Le passager réserve en un clic. La demande arrive sur votre WhatsApp avec tous les détails."
            />
            <FeatureCard
              icon={ShieldCheck}
              title="Page vitrine personnalisée"
              description="Votre photo, vos tarifs, votre véhicule. Une vraie vitrine pro à votre image."
            />
          </div>

          <div className="max-w-[740px] mx-auto flex flex-col gap-3 mt-10">
            <div className="flex items-start gap-3 bg-red-50 text-red-800 rounded-xl px-4 py-3.5 text-sm">
              <X size={18} className="shrink-0 mt-0.5" strokeWidth={2.5} />
              <span>Rideli n'est pas une plaque NFC générique pour récolter des avis Google</span>
            </div>
            <div className="flex items-start gap-3 bg-eco-light text-eco-dark rounded-xl px-4 py-3.5 text-sm">
              <Check size={18} className="shrink-0 mt-0.5" strokeWidth={2.5} />
              <span>
                Rideli est une solution métier complète pour transformer chaque passager en client
                fidèle
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — MISSION */}
      <section className="bg-[#003366] px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading font-black text-3xl md:text-4xl text-white">
            Notre mission
          </h2>
          <p className="font-sans text-[#ADBFEB] text-lg mt-4">
            Aider chaque chauffeur à devenir indépendant.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mt-10 text-left">
            <MissionItem>
              Vous permettre de construire <strong className="text-white">votre propre clientèle</strong>,
              celle qui vous appelle directement.
            </MissionItem>
            <MissionItem>
              Vous <strong className="text-white">libérer de la dépendance</strong> aux plateformes
              et à leurs commissions.
            </MissionItem>
            <MissionItem>
              Vous donner les outils pour <strong className="text-white">augmenter votre chiffre
              d'affaires</strong> en direct.
            </MissionItem>
            <MissionItem>
              Rendre la technologie <strong className="text-white">accessible</strong>, sans
              compétence technique, sans complexité.
            </MissionItem>
          </div>
        </div>
      </section>

      {/* SECTION 5 — VALEURS */}
      <section className="bg-gray-50 px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading font-black text-3xl md:text-4xl text-gray-900 text-center">
            Nos valeurs
          </h2>

          <div className="grid sm:grid-cols-2 gap-6 mt-12">
            <ValueCard
              icon={Wallet}
              title="Zéro commission. Toujours."
              description="Ce que vous gagnez est 100 % à vous. On vend un outil, pas un pourcentage sur votre travail."
            />
            <ValueCard
              icon={ShieldCheck}
              title="Pensé par des chauffeurs."
              description="On ne devine pas vos problèmes. On les a vécus sur le terrain pendant des années."
            />
            <ValueCard
              icon={Heart}
              title="Famille et proximité."
              description="Chez Rideli, chaque client a un nom. On répond, on écoute, on s'adapte."
            />
            <ValueCard
              icon={TrendingUp}
              title="Votre indépendance, notre mission."
              description="Ne laissez plus un algorithme décider de votre revenu."
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#003366] px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading font-black text-3xl md:text-4xl text-white">
            Prêt à reprendre le contrôle ?
          </h2>
          <p className="font-sans text-[#ADBFEB] text-lg mt-4">
            Rejoignez les chauffeurs qui ont choisi l'indépendance.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <a
              href="https://pro.rideli.fr/shop"
              className="btn-primary inline-flex items-center gap-2"
            >
              Commander ma plaque
              <ArrowRight size={18} />
            </a>
            <Link to="/" className="btn-ghost">
              Découvrir Rideli
            </Link>
          </div>
        </div>
      </section>

      <TrustBar />
      <Footer />
    </div>
  )
}

export default NotreHistoire
