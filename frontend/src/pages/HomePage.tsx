
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ShoppingBag } from 'lucide-react'

const categories = [
  {
    number: '01',
    title: 'Одежда',
    description: 'Создай свой повседневный образ',
    image: '/images/products/tshirt.jpg',
  },
  {
    number: '02',
    title: 'Обувь',
    description: 'Комфорт в каждом шаге',
    image: '/images/products/sneakers.jpg',
  },
  {
    number: '03',
    title: 'Аксессуары',
    description: 'Детали, которые решают',
    image: '/images/products/backpack.jpg',
  },
]

const advantages = [
  {
    number: '01',
    title: 'Современный стиль',
    description: 'Актуальные товары для твоего гардероба.',
  },
  {
    number: '02',
    title: 'Удобный каталог',
    description: 'Находи нужные вещи быстро и просто.',
  },
  {
    number: '03',
    title: 'Всё в одном месте',
    description: 'Выбирай товары и собирай свою корзину.',
  },
]

export default function HomePage() {
  return (
    <main className="bg-white text-gray-950">
      {/* Главный экран */}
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
          className="mt-10 inline-flex cursor-pointer items-center gap-3 bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-gray-800"
        >
          Перейти в каталог
          <ArrowRight size={18} />
        </Link>
      </section>

      {/* Категории */}
      <section className="border-t border-gray-200 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
                Explore Chetkiy
              </p>

              <h2 className="text-4xl font-black uppercase tracking-tight">
                Найди своё.
              </h2>
            </div>

            <Link
              to="/catalog"
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold transition hover:text-gray-500"
            >
              Весь каталог <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {categories.map((category) => (
              <Link
                to={`/catalog?category=${encodeURIComponent(category.title)}`}
                key={category.number}
                className="group min-w-0 cursor-pointer"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    className="h-full w-full object-contain p-2 transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-5 top-5 bg-white px-3 py-2 text-xs font-bold text-black">
                    {category.number}
                  </span>

                  <span className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white transition group-hover:bg-black group-hover:text-white">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                <div className="flex items-start justify-between border-b border-gray-200 py-6 transition group-hover:border-black">
                  <div>
                    <h3 className="text-2xl font-black uppercase">
                      {category.title}
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      {category.description}
                    </p>
                  </div>

                  <span className="mt-1 text-sm font-bold text-gray-400">
                    {category.number}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* О магазине */}
      <section className="bg-[#111827] px-6 py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
              About Chetkiy Shop
            </p>

            <h2 className="text-4xl font-black uppercase leading-tight sm:text-5xl">
              Стиль — это
              <span className="block text-gray-400">твой выбор.</span>
            </h2>
          </div>

          <div>
            <p className="max-w-md text-sm leading-7 text-gray-300">
              Chetkiy Shop — магазин для тех, кто хочет выражать себя через
              стиль. Выбирай, сочетай и создавай собственный образ.
            </p>

            <Link
              to="/catalog"
              className="mt-8 inline-flex cursor-pointer items-center gap-3 border border-white px-7 py-4 text-sm font-bold transition hover:bg-white hover:text-black"
            >
              Открыть каталог <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
            Why Chetkiy
          </p>

          <h2 className="mb-12 text-4xl font-black uppercase">
            Почему мы?
          </h2>

          <div className="grid gap-10 border-t border-gray-200 pt-8 md:grid-cols-3">
            {advantages.map((item) => (
              <div key={item.number}>
                <span className="text-sm text-gray-400">{item.number}</span>

                <h3 className="mt-6 text-xl font-bold">{item.title}</h3>

                <p className="mt-3 max-w-xs text-sm leading-6 text-gray-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Финальный блок */}
      <section className="flex flex-col items-center justify-center border-t border-gray-200 px-6 py-24 text-center">
        <ShoppingBag className="mx-auto mb-7" size={30} />

        <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
          Your style starts here
        </p>

        <h2 className="w-full text-center text-4xl font-black uppercase sm:text-6xl">
          Готовы выбирать?
        </h2>

        <Link
          to="/catalog"
          className="mt-9 inline-flex cursor-pointer items-center gap-3 bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-gray-800"
        >
          Перейти в каталог <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  )
}
