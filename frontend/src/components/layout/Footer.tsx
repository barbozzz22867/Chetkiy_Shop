import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <Link to="/" className="text-xl font-black tracking-tighter">
          CHETKIY.
        </Link>

        <p className="text-center text-sm text-gray-500">
          © 2026 Chetkiy Shop. Все права защищены.
        </p>

        <Link
          to="/catalog"
          className="text-sm text-gray-500 transition hover:text-black"
        >
          Перейти в каталог
        </Link>
      </div>
    </footer>
  )
}
