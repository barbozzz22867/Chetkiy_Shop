import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CartPage() {
  return (
    <section className="mx-auto min-h-[650px] max-w-7xl px-6 py-20">
      <h1 className="text-4xl font-black uppercase tracking-tight sm:text-6xl">
        Корзина
      </h1>

      <div className="flex flex-col items-center justify-center py-24 text-center">
        <ShoppingBag size={52} strokeWidth={1} />

        <h2 className="mt-6 text-2xl font-bold">
          Ваша корзина пока пуста
        </h2>

        <p className="mt-3 text-gray-500">
          Самое время выбрать что-нибудь интересное.
        </p>

        <Link
          to="/catalog"
          className="mt-8 bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-gray-800"
        >
          Перейти в каталог
        </Link>
      </div>
    </section>
  )
}
