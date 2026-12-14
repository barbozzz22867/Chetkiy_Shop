import { NavLink, Link } from 'react-router-dom'
import { ShoppingBag, User } from 'lucide-react'

const navigation = [
  { name: 'Главная', path: '/' },
  { name: 'Каталог', path: '/catalog' },
  { name: 'Корзина', path: '/cart' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="text-2xl font-black tracking-tighter">
          CHETKIY<span className="text-gray-400">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition ${
                  isActive
                    ? 'text-black'
                    : 'text-gray-500 hover:text-black'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <Link
            to="/login"
            aria-label="Войти"
            className="text-gray-600 transition hover:text-black"
          >
            <User size={21} />
          </Link>

          <Link
            to="/cart"
            aria-label="Корзина"
            className="text-gray-600 transition hover:text-black"
          >
            <ShoppingBag size={21} />
          </Link>
        </div>
      </div>
    </header>
  )
}
