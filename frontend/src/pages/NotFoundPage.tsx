import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[650px] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-7xl font-black">404</h1>

      <p className="mt-4 text-gray-500">
        Страница не найдена.
      </p>

      <Link
        to="/"
        className="mt-8 bg-black px-8 py-4 text-sm font-bold text-white"
      >
        На главную
      </Link>
    </section>
  )
}
