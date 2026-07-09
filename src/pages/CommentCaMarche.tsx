import { useEffect } from 'react'
import type { ComponentType } from 'react'
import { ArrowRight, ChevronDown, Smartphone, User } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import TrustBar from '../components/TrustBar'

type Step = {
  title: string
  text: string
}

const driverSteps: Step[] = [
  {
    title: 'Commandez votre plaque',
    text: 'Choisissez votre pack sur rideli.fr et recevez votre plaque sous 48h à 72h directement chez vous.',
  },
  {
    title: "Recevez votre lien d'activation",
    text: 'Un email avec votre lien de création de compte vous est envoyé après votre commande. Cliquez, créez votre mot de passe, c\'est fait.',
  },
  {
    title: 'Personnalisez votre page vitrine',
    text: 'Ajoutez votre photo, votre nom, votre véhicule, vos zones desservies et définissez votre tarification. Votre page est prête en quelques minutes.',
  },
  {
    title: 'Fixez votre plaque et commencez à fidéliser',
    text: "Collez la plaque sur l'appui-tête, la vitre arrière ou le tableau de bord. Chaque passager qui scanne devient un client potentiel à vie.",
  },
]

const passengerSteps: Step[] = [
  {
    title: 'Le passager scanne la plaque',
    text: 'Il pose son téléphone sur la plaque (NFC) ou scanne le QR code. Aucune application à télécharger, ça s\'ouvre instantanément.',
  },
  {
    title: 'Il découvre votre page vitrine',
    text: 'Votre page s\'affiche avec votre photo, votre véhicule et vos tarifs. Il peut enregistrer votre contact directement dans son téléphone en un clic pour vous recontacter à tout moment.',
  },
  {
    title: 'Le prix s\'affiche automatiquement',
    text: "Il entre son adresse de départ, son adresse d'arrivée, la date et l'heure souhaitées. L'estimation se calcule en temps réel selon votre tarification personnalisée. Pas de surprise, le client sait exactement combien ça coûte.",
  },
  {
    title: 'La réservation arrive sur votre WhatsApp',
    text: 'En un clic, la demande est envoyée directement sur votre WhatsApp avec tous les détails de la course. Vous pouvez également demander un acompte ou un paiement sécurisé via notre partenaire SumUp. Zéro intermédiaire, zéro commission.',
  },
]

function StepTimeline({ steps, accent }: { steps: Step[]; accent: 'dark' | 'brand' }) {
  const numberBg = accent === 'dark' ? 'bg-gray-900' : 'bg-brand'

  return (
    <div className="flex flex-col">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1
        return (
          <div key={step.title} className="flex gap-4">
            <div className="flex flex-col items-center w-9 shrink-0">
              <div
                className={`w-9 h-9 rounded-full ${numberBg} text-white font-heading font-bold text-sm flex items-center justify-center shrink-0`}
              >
                {index + 1}
              </div>
              {!isLast && <div className="w-0.5 flex-1 bg-gray-200 my-1" />}
            </div>
            <div className={isLast ? 'pt-1.5' : 'pt-1.5 pb-8'}>
              <h3 className="font-heading font-bold text-base text-gray-900">{step.title}</h3>
              <p className="font-sans text-gray-600 text-sm mt-1 leading-relaxed">{step.text}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function SectionLabel({
  icon: Icon,
  label,
  variant,
}: {
  icon: ComponentType<{ size?: number }>
  label: string
  variant: 'dark' | 'brand'
}) {
  const styles =
    variant === 'dark' ? 'bg-gray-100 text-gray-900' : 'bg-brand-50 text-brand'

  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-sans font-bold uppercase tracking-widest rounded-lg px-3.5 py-2 ${styles}`}
    >
      <Icon size={16} />
      {label}
    </span>
  )
}

function CommentCaMarche() {
  useEffect(() => {
    document.title = 'Comment ça marche ? — Rideli'
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* HERO */}
      <section className="bg-[#F2F6FF] px-4 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 bg-white border border-gray-200 rounded-full px-4 py-1.5 text-xs font-sans font-semibold text-gray-800 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
            COMMENT ÇA MARCHE ?
          </span>

          <h1 className="font-heading font-black text-4xl md:text-5xl text-gray-900 mt-6">
            De la commande à la première réservation, en 4 étapes.
          </h1>

          <p className="font-sans text-gray-600 text-lg mt-4">
            Aucune compétence technique. Aucune app à télécharger. Ça marche, c'est tout.
          </p>
        </div>
      </section>

      {/* PARCOURS CHAUFFEUR */}
      <section className="bg-white px-4 py-20">
        <div className="max-w-[640px] mx-auto">
          <SectionLabel icon={User} label="Parcours Chauffeur" variant="dark" />
          <h2 className="font-heading font-black text-3xl text-gray-900 mt-4 mb-10">
            Vous recevez, vous personnalisez, vous fidélisez.
          </h2>
          <StepTimeline steps={driverSteps} accent="dark" />
        </div>
      </section>

      {/* SÉPARATEUR */}
      <div className="flex items-center gap-3 max-w-[640px] mx-auto px-4">
        <div className="flex-1 h-px bg-gray-200" />
        <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center shrink-0">
          <ChevronDown size={20} className="text-brand" />
        </div>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {/* PARCOURS PASSAGER */}
      <section className="bg-white px-4 py-20">
        <div className="max-w-[640px] mx-auto">
          <SectionLabel icon={Smartphone} label="Parcours Passager" variant="brand" />
          <h2 className="font-heading font-black text-3xl text-gray-900 mt-4 mb-10">
            Il scanne, il réserve, vous encaissez.
          </h2>
          <StepTimeline steps={passengerSteps} accent="brand" />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#003366] px-4 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading font-black text-3xl md:text-4xl text-white">
            Prêt à fidéliser vos passagers ?
          </h2>
          <p className="font-sans text-[#ADBFEB] text-lg mt-4">
            Commandez votre plaque et commencez à recevoir des réservations en direct sous 48h.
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

export default CommentCaMarche
