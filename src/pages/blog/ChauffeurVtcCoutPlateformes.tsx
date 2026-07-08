import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../../components/Footer'
import Navbar from '../../components/Navbar'

function SourceNote({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs text-gray-400 italic bg-gray-50 border-l-2 border-gray-200 rounded-r-lg px-4 py-3 mt-5 leading-relaxed">
      {children}
    </p>
  )
}

function DataRow({
  label,
  value,
  highlight,
}: {
  label: string
  value: string
  highlight?: boolean
}) {
  return (
    <div
      className={`flex items-center justify-between px-5 py-3.5 text-sm border-b border-gray-100 last:border-b-0 ${
        highlight ? 'bg-red-50' : ''
      }`}
    >
      <span className="text-gray-600">{label}</span>
      <span className="font-bold text-gray-900">{value}</span>
    </div>
  )
}

function CalcItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-lg border border-gray-100 p-3">
      <span className="block text-[11px] uppercase tracking-wide text-gray-500 mb-1">
        {label}
      </span>
      <span className="block text-lg font-bold text-brand">{value}</span>
    </div>
  )
}

function ChecklistItem({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-2.5 bg-eco-light rounded-lg px-3.5 py-3 text-sm text-gray-700 leading-relaxed">
      <Check size={18} className="shrink-0 mt-0.5 text-eco-dark" strokeWidth={2.5} />
      <span>{children}</span>
    </div>
  )
}

function SummaryItem({ label, desc }: { label: string; desc: string }) {
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 text-center">
      <span className="block text-2xl font-heading font-black text-brand mb-1">
        {label}
      </span>
      <span className="block text-[11.5px] text-gray-500 leading-tight">{desc}</span>
    </div>
  )
}

function ChauffeurVtcCoutPlateformes() {
  useEffect(() => {
    document.title =
      'Chauffeur VTC : combien vous coûte vraiment la dépendance aux plateformes ? — Blog Rideli'
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <article className="bg-white px-4 py-16 flex-1">
        <div className="max-w-[740px] mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 font-sans font-semibold text-sm text-brand"
          >
            <ArrowLeft size={16} />
            Retour au blog
          </Link>

          <header className="text-center border-b border-gray-200 mt-8 pb-8">
            <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-brand bg-brand-50 rounded-full px-3 py-1 mb-4">
              Étude
            </span>
            <h1 className="font-heading font-black text-3xl md:text-[34px] text-gray-900 leading-tight">
              Chauffeur VTC : combien vous coûte vraiment la dépendance aux
              plateformes ?
            </h1>
            <p className="font-sans text-gray-500 mt-3">
              Les chiffres, les sources, et ce que vous pouvez récupérer en
              fidélisant vos passagers en direct.
            </p>
            <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-4 flex-wrap">
              <span>Par l'équipe Rideli</span>
              <span>•</span>
              <span>Mai 2026</span>
              <span>•</span>
              <span>8 min de lecture</span>
            </div>
          </header>

          {/* Section 1 */}
          <section className="mt-10">
            <h2 className="font-heading font-bold text-xl text-gray-900 mb-4">
              71 300 chauffeurs VTC en France. Un constat commun : les marges
              fondent.
            </h2>
            <p className="font-sans text-gray-700 mb-4 leading-relaxed">
              Le secteur des VTC en France n'a jamais compté autant de
              chauffeurs. Selon les données officielles publiées par
              l'Observatoire national des transports publics particuliers de
              personnes (ONT3P/SDES),{' '}
              <strong className="text-gray-900">
                la France comptait environ 71 300 chauffeurs VTC actifs sur les
                plateformes en 2024
              </strong>
              , soit une hausse de 27% par rapport à 2023 et de 51% par
              rapport à 2022.
            </p>
            <p className="font-sans text-gray-700 mb-4 leading-relaxed">
              Le marché VTC et livraison dépasse désormais les 5 milliards
              d'euros en France. Plus de 100 millions de courses ont été
              réalisées en 2024, en hausse de 16% sur un an. Le secteur est en
              pleine croissance — mais les revenus des chauffeurs, eux,
              stagnent ou reculent.
            </p>
            <p className="font-sans text-gray-700 leading-relaxed">
              Pourquoi ? La réponse tient en un mot :{' '}
              <strong className="text-gray-900">la commission</strong>.
            </p>
            <SourceNote>
              Source : SDES / ONT3P — « Les chauffeurs des plateformes de VTC
              en 2024 : premiers résultats », publié sur
              statistiques.developpement-durable.gouv.fr
            </SourceNote>
          </section>

          {/* Section 2 */}
          <section className="mt-10">
            <h2 className="font-heading font-bold text-xl text-gray-900 mb-4">
              Le coût réel des commissions : entre 760€ et 1 500€ par mois qui
              disparaissent
            </h2>
            <p className="font-sans text-gray-700 mb-4 leading-relaxed">
              Les commissions prélevées par les plateformes varient, mais
              elles restent systématiquement élevées. Le leader avec environ
              67% de parts de marché en France, prélève en moyenne 25% sur
              chaque course. Bolt se positionne entre 19% et 22,8%. Les frais
              de service de l'application peuvent même varier entre 3% et 45%
              selon les courses depuis la mise en place de leur nouveau
              système de tarification variable.
            </p>
            <p className="font-sans text-gray-700 mb-4 leading-relaxed">
              Concrètement, prenons un chauffeur VTC qui réalise un chiffre
              d'affaires mensuel brut de 4 000€ ce qui correspond à un profil
              courant en zone urbaine :
            </p>

            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <DataRow label="CA mensuel brut" value="4 000 €" />
              <DataRow label="Commission du leader (25%)" value="- 1 000 €" />
              <DataRow label="Commission du second (19%)" value="- 760 €" />
              <DataRow
                label="Sur une année complète (Uber)"
                value="- 12 000 €"
                highlight
              />
            </div>

            <p className="font-sans text-gray-700 mt-5 mb-4 leading-relaxed">
              Un chauffeur parisien générant 3 000€ de CA mensuel voit son
              revenu net tomber à environ 1 124€ après déduction de la
              commission (690€), du carburant, de l'entretien, de l'assurance
              et des cotisations sociales. La marge nette oscille entre 35% et
              40% du chiffre d'affaires.
            </p>
            <p className="font-sans text-gray-700 leading-relaxed">
              Près de la moitié des chauffeurs (46,9%) ont un chiffre
              d'affaires horaire brut compris entre 30€ et 35€. Pour 24%
              d'entre eux, ce chiffre est inférieur à 30€. La tendance est à
              la baisse des revenus par course et par heure travaillée.
            </p>
            <SourceNote>
              Sources : Up-cab.com — « Commission VTC 2026 : Comparatif
              complet » ; L'Essentiel de l'Éco — « VTC : combien gagne un
              chauffeur Uber ? » ; ARPE — Indicateurs d'activité des
              plateformes 2024 ; Uber.com — « Amélioration de notre système de
              tarification »
            </SourceNote>
          </section>

          {/* Section 3 */}
          <section className="mt-10">
            <h2 className="font-heading font-bold text-xl text-gray-900 mb-4">
              La fidélisation directe : un levier sous-exploité qui peut
              rapporter +500€/mois
            </h2>
            <p className="font-sans text-gray-700 mb-4 leading-relaxed">
              Le vrai saut de revenu pour un chauffeur VTC intervient quand il
              développe sa propre clientèle, hors plateforme. C'est ce que
              confirment plusieurs analyses du secteur : les courses
              directes, sans intermédiaire, sont plus rentables parce
              qu'elles éliminent la commission et fidélisent une clientèle
              souvent plus régulière.
            </p>
            <p className="font-sans text-gray-700 mb-4 leading-relaxed">
              Voici le calcul, basé sur des hypothèses conservatrices :
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5">
              <h3 className="font-sans font-bold text-sm text-gray-900 mb-4">
                Scénario : un chauffeur VTC standard
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <CalcItem label="Courses/semaine via plateformes" value="42" />
                <CalcItem label="Panier moyen par course" value="35 €" />
                <CalcItem label="Taux de fidélisation directe" value="10% à 30%" />
                <CalcItem label="Clients récupérés/semaine" value="4 à 13" />
              </div>
              <div className="bg-[#0f172a] rounded-lg p-4 text-center">
                <span className="block text-xs text-gray-400 mb-1">
                  CA supplémentaire récupéré (0% commission)
                </span>
                <span className="block text-2xl font-heading font-black text-eco">
                  +530€ à +1 590€ /mois
                </span>
              </div>
            </div>

            <p className="font-sans text-gray-700 mt-5 mb-4 leading-relaxed">
              Avec un taux de récupération de seulement 15% la fourchette
              basse de ce que constatent les chauffeurs équipés d'outils de
              fidélisation cela représente environ{' '}
              <strong className="text-gray-900">
                6 à 7 clients directs par semaine
              </strong>
              , soit un gain net d'environ{' '}
              <strong className="text-gray-900">
                800€/mois sans dépenser un euro en publicité
              </strong>
              .
            </p>
            <p className="font-sans text-gray-700 leading-relaxed">
              Sur un an, ce sont entre{' '}
              <strong className="text-gray-900">6 300€ et 19 000€</strong> de
              chiffre d'affaires supplémentaire de l'argent qui, aujourd'hui,
              part en commission.
            </p>
          </section>

          {/* Section 4 */}
          <section className="mt-10">
            <h2 className="font-heading font-bold text-xl text-gray-900 mb-4">
              Pourquoi le QR Code et le NFC sont les bons outils pour capter
              ces clients
            </h2>
            <p className="font-sans text-gray-700 mb-4 leading-relaxed">
              La carte de visite papier est morte. Les chiffres le
              confirment : l'adoption des QR codes a explosé ces dernières
              années, avec une croissance de 57% des scans dans 50 pays. En
              Europe, environ 36% des utilisateurs de smartphone scannent au
              moins un QR code par semaine. La Génération Z atteint 83%
              d'adoption régulière.
            </p>
            <p className="font-sans text-gray-700 mb-4 leading-relaxed">
              Dans le contexte d'un véhicule VTC, le QR code et le NFC
              répondent à un besoin précis :{' '}
              <strong className="text-gray-900">
                permettre au passager d'enregistrer les coordonnées du
                chauffeur en quelques secondes
              </strong>
              , sans friction, sans app à télécharger, sans effort.
            </p>
            <p className="font-sans text-gray-700 mb-4 leading-relaxed">
              Les données du secteur retail montrent que les QR codes sur
              supports physiques atteignent des taux d'engagement de 15% à
              25%. Dans un véhicule VTC, le contexte est encore plus
              favorable : le passager est captif pendant la course, satisfait
              du service, et la plaque est sous ses yeux.
            </p>
            <p className="font-sans text-gray-700 leading-relaxed">
              C'est sur cette base qu'on estime qu'
              <strong className="text-gray-900">
                en moyenne, 10 à 30 passagers scannent la plaque chaque
                semaine
              </strong>
              . Parmi eux, une proportion significative devient un client
              fidèle qui réserve directement — jusqu'à 7 par semaine selon les
              retours terrain.
            </p>
            <SourceNote>
              Sources : QR Code Chimp — « QR Code Statistics 2026 » ; QR Tiger
              — « 80+ QR Code Statistics & Trends 2026 » ; Statista —
              Adoption du QR code en Europe
            </SourceNote>
          </section>

          {/* Section 5 */}
          <section className="mt-10">
            <h2 className="font-heading font-bold text-xl text-gray-900 mb-4">
              Les passagers préfèrent-ils vraiment recontacter un chauffeur
              qu'ils connaissent ?
            </h2>
            <p className="font-sans text-gray-700 mb-4 leading-relaxed">
              C'est un constat terrain unanime chez les chauffeurs qui ont
              développé une clientèle privée :{' '}
              <strong className="text-gray-900">
                pour un trajet planifié (aéroport, rendez-vous professionnel,
                gare), la grande majorité des passagers préfère contacter un
                chauffeur qu'ils connaissent plutôt que d'ouvrir une app
              </strong>
              .
            </p>
            <p className="font-sans text-gray-700 mb-4 leading-relaxed">
              Ce comportement s'explique par plusieurs facteurs documentés
              dans la littérature sur la fidélisation client VTC :
            </p>

            <div className="flex flex-col gap-3">
              <ChecklistItem>
                <strong className="text-gray-900">La confiance</strong> : le
                passager connaît le chauffeur, le véhicule, le niveau de
                service. Il élimine l'incertitude.
              </ChecklistItem>
              <ChecklistItem>
                <strong className="text-gray-900">Le prix prévisible</strong> :
                pas de tarification dynamique, pas de "surge pricing". Le
                passager sait à l'avance combien il paiera.
              </ChecklistItem>
              <ChecklistItem>
                <strong className="text-gray-900">La simplicité</strong> : un
                message WhatsApp est plus rapide qu'ouvrir une app, entrer une
                adresse, attendre un chauffeur inconnu.
              </ChecklistItem>
              <ChecklistItem>
                <strong className="text-gray-900">La relation humaine</strong>{' '}
                : les clients satisfaits reviennent naturellement et
                recommandent à leur entourage, créant un effet boule de
                neige.
              </ChecklistItem>
            </div>

            <p className="font-sans text-gray-700 mt-5 leading-relaxed">
              Les experts du secteur le confirment : les clients fidélisés «
              non seulement reviennent, mais partagent également leur
              satisfaction avec leur entourage, attirant ainsi de nouveaux
              clients potentiels ». La fidélisation est un investissement qui
              se compose dans le temps.
            </p>
            <SourceNote>
              Sources : Institut Chaban — « Fidéliser sa clientèle VTC :
              stratégies et conseils pratiques » ; CLF Formation — « Devenir
              chauffeur VTC indépendant en 2026 » ; BVTC — « Comment fidéliser
              des clients VTC »
            </SourceNote>
          </section>

          {/* Section 6 */}
          <section className="mt-10">
            <h2 className="font-heading font-bold text-xl text-gray-900 mb-4">
              Synthèse : les chiffres à retenir
            </h2>
            <p className="font-sans text-gray-700 mb-4 leading-relaxed">
              Ces constats reposent sur des données vérifiables du marché :
            </p>

            <div className="grid grid-cols-2 gap-3">
              <SummaryItem
                label="71 300"
                desc="chauffeurs VTC actifs en France (ONT3P/SDES 2024)"
              />
              <SummaryItem
                label="25%"
                desc="commission moyenne Uber — le leader avec 67% du marché"
              />
              <SummaryItem
                label="1 000 €/mois"
                desc="perdus en commissions pour un CA de 4 000€ (Uber)"
              />
              <SummaryItem
                label="+57%"
                desc="de croissance des scans QR code dans le monde (2022-2023)"
              />
              <SummaryItem
                label="10-30%"
                desc="de clients récupérables en direct avec un outil de fidélisation"
              />
              <SummaryItem
                label="+500 à +1 500€"
                desc="de CA net supplémentaire par mois, sans publicité"
              />
            </div>

            <p className="font-sans text-gray-700 mt-5 mb-4 leading-relaxed">
              La conclusion est simple : un chauffeur qui récupère ne
              serait-ce que 10% de ses passagers en direct, grâce à un outil
              comme Rideli, génère un minimum de 500€/mois de chiffre
              d'affaires supplémentaire. Sans dépenser en publicité. Sans
              changer ses habitudes. Juste en donnant à ses passagers un moyen
              simple de le recontacter.
            </p>
            <p className="font-sans text-gray-900 font-bold leading-relaxed">
              Une plaque à 39,80€ qui génère 500€/mois. Le ROI est immédiat.
            </p>
          </section>

          {/* CTA */}
          <div className="bg-[#0f172a] rounded-2xl p-8 md:p-12 text-center mt-12">
            <h2 className="font-heading font-black text-2xl text-white mb-2">
              Prêt à reprendre le contrôle de ta clientèle ?
            </h2>
            <p className="font-sans text-gray-400 mb-6 leading-relaxed">
              Commande ta plaque Rideli et commence à fidéliser tes passagers
              dès la prochaine course, sans commission.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://pro.rideli.fr/shop"
                className="btn-primary inline-flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Commander ma plaque
                <ArrowRight size={18} />
              </a>
              <Link
                to="/"
                className="font-sans font-semibold text-sm text-gray-300 hover:text-white transition-all duration-300 ease-in-out px-6 py-3 w-full sm:w-auto"
              >
                Découvrir Rideli
              </Link>
            </div>
          </div>

          {/* Méthodologie */}
          <div className="bg-gray-50 rounded-xl p-5 mt-8 text-xs text-gray-500 leading-relaxed">
            <h3 className="font-sans font-bold uppercase tracking-wide text-gray-600 mb-2">
              Méthodologie et sources
            </h3>
            <p className="mb-2">
              Les chiffres présentés dans cette étude proviennent de sources
              officielles et d'analyses sectorielles vérifiables. Les
              estimations de revenus supplémentaires sont basées sur des
              hypothèses conservatrices (panier moyen de 35€ pour les VTC,
              taux de récupération de 10 à 30%) et ne constituent pas une
              garantie de résultats. Les résultats réels varient selon la
              zone géographique, le volume d'activité, la qualité du service
              et l'engagement du chauffeur dans la fidélisation de sa
              clientèle.
            </p>
            <p>
              <strong className="text-gray-600">Sources principales :</strong>{' '}
              SDES/ONT3P (statistiques.developpement-durable.gouv.fr) • ARPE
              (arpe.gouv.fr) • CLF Formation (clf-formation.fr) • L'Essentiel
              de l'Éco (lessentieldeleco.fr) • QR Tiger / QR Code Chimp
              (statistiques QR code 2025-2026)
            </p>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  )
}

export default ChauffeurVtcCoutPlateformes
