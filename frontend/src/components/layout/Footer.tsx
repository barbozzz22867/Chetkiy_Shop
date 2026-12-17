
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div>
          <Link to="/" className="text-xl font-black uppercase tracking-tight">
            Chetkiy Shop
          </Link>

          <p className="mt-2 text-sm text-gray-500">
            Твой стиль. Твои правила.
          </p>
        </div>

        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} Chetkiy Shop
        </p>
      </div>
    </footer>
  )
}
