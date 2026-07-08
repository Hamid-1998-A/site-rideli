import type { LucideIcon } from 'lucide-react'
import { PiggyBank } from 'lucide-react'

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  icon: LucideIcon
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'chauffeur-vtc-cout-plateformes',
    title:
      'Chauffeur VTC : combien vous coûte vraiment la dépendance aux plateformes ?',
    excerpt:
      'Les chiffres, les sources, et ce que vous pouvez récupérer en fidélisant vos passagers en direct.',
    category: 'Étude',
    date: '2026-05-15',
    readTime: '8 min',
    icon: PiggyBank,
  },
]
