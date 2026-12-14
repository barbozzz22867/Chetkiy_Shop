import { ShoppingBag } from 'lucide-react'

export default function CatalogPage() {
  return (
    <section className="mx-auto min-h-[650px] max-w-7xl px-6 py-20">
      <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
        Chetkiy Shop
      </span>

      <h1 className="mt-4 text-4xl font-black uppercase tracking-tight sm:text-6xl">
        Каталог
      </h1>

      <div className="mt-20 flex flex-col items-center justify-center py-16 text-center">
        <ShoppingBag size={48} strokeWidth={1} />

        <h2 className="mt-6 text-xl font-bold">
          Скоро здесь появятся товары
        </h2>

        <p className="mt-3 max-w-md text-sm text-gray-500">
          Мы готовим каталог одежды. Совсем скоро здесь можно будет
          посмотреть коллекцию Chetkiy Shop.
        </p>
      </div>
    </section>
  )
}
