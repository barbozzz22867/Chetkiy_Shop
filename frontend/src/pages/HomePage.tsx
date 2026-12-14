import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function HomePage() {
  return (
    <section className="mx-auto flex min-h-[650px] max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">
      <span className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-gray-500">
        Chetkiy Shop / New Collection
      </span>

      <h1 className="text-5xl font-black uppercase leading-tight tracking-tighter sm:text-7xl md:text-8xl">
        Твой стиль.
        <br />
        <span className="text-gray-400">Твои правила.</span>
      </h1>

      <p className="mt-8 max-w-lg text-base leading-relaxed text-gray-500 sm:text-lg">
        Одежда, которая отражает тебя. Открывай новые образы и создавай
        собственный стиль вместе с Chetkiy Shop.
      </p>

      <Link
        to="/catalog"
        className="mt-10 inline-flex items-center gap-3 bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-gray-800"
      >
        Перейти в каталог
        <ArrowRight size={18} />
      </Link>
    </section>
  )
}
