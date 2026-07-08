import { Flag, PackageCheck, ShieldCheck, Truck } from 'lucide-react'

const items = [
  { icon: Truck, label: 'Livraison gratuite' },
  { icon: ShieldCheck, label: 'Paiement sécurisé' },
  { icon: PackageCheck, label: 'Livraison suivie en 2-3 jours' },
  { icon: Flag, label: 'Entreprise française' },
]

function TrustBar() {
  return (
    <section className="bg-gray-50 border-t border-gray-100 px-4 py-10">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center text-center gap-2">
            <div className="w-11 h-11 rounded-full bg-[#EEF2FA] flex items-center justify-center">
              <Icon size={20} className="text-[#0B3B83]" />
            </div>
            <span className="font-sans font-semibold text-sm text-gray-700">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TrustBar
