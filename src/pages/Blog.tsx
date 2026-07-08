import { useEffect, useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import TrustBar from '../components/TrustBar'
import { blogPosts } from '../data/blogPosts'

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

function Blog() {
  useEffect(() => {
    document.title = 'Blog Rideli — Conseils pour chauffeurs VTC et taxi indépendants'
  }, [])

  const categories = useMemo(
    () => ['Tous', ...Array.from(new Set(blogPosts.map((post) => post.category)))],
    [],
  )
  const [activeCategory, setActiveCategory] = useState('Tous')

  const filteredPosts = blogPosts.filter(
    (post) => activeCategory === 'Tous' || post.category === activeCategory,
  )

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <section className="bg-[#F2F6FF] px-4 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-heading font-black text-4xl md:text-5xl text-gray-900">
            Le blog Rideli
          </h1>
          <p className="font-sans text-gray-600 text-lg mt-4">
            Tarifs, technologie, fidélisation : des conseils concrets pour
            chauffeurs VTC, taxi et taxi moto indépendants.
          </p>
        </div>
      </section>

      <section className="bg-white px-4 py-20 flex-1">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-1.5 text-sm font-sans font-semibold transition-all duration-300 ease-in-out ${
                  activeCategory === category
                    ? 'bg-brand text-white'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-brand hover:text-brand'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredPosts.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              {filteredPosts.map(({ slug, title, excerpt, category, date, readTime, icon: Icon }) => (
                <article key={slug} className="card overflow-hidden flex flex-col">
                  <div className="h-36 bg-[#EEF2FA] flex items-center justify-center">
                    <Icon size={40} className="text-[#0B3B83]" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs font-sans font-semibold text-brand">
                      <span className="bg-brand-50 rounded-full px-2.5 py-1">{category}</span>
                      <span className="text-gray-400 font-normal">
                        {dateFormatter.format(new Date(date))} · {readTime}
                      </span>
                    </div>

                    <h2 className="font-heading font-bold text-lg text-gray-900 mt-3">
                      <Link to={`/blog/${slug}`} className="hover:text-brand transition-all duration-300 ease-in-out">
                        {title}
                      </Link>
                    </h2>

                    <p className="font-sans text-gray-600 text-sm mt-2 leading-relaxed flex-1">
                      {excerpt}
                    </p>

                    <Link
                      to={`/blog/${slug}`}
                      className="inline-flex items-center gap-1.5 font-sans font-semibold text-sm text-brand mt-4"
                    >
                      Lire l'article
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="font-sans text-gray-500 text-center mt-16">
              Aucun article dans cette catégorie pour l'instant.
            </p>
          )}
        </div>
      </section>

      <TrustBar />
      <Footer />
    </div>
  )
}

export default Blog
