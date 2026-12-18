
import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const location = useLocation()

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === '/') {
      event.preventDefault()
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    } else {
      window.scrollTo(0, 0)
    }
  }

  const getLinkClass = (path: string) => {
    const isActive = location.pathname === path

    return `transition-colors ${
      isActive
        ? 'text-black underline underline-offset-8 decoration-2'
        : 'text-gray-500 hover:text-black'
    }`
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link
          to="/"
          onClick={handleLogoClick}
          className="text-xl font-black uppercase tracking-tight"
        >
          Chetkiy Shop
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link to="/" className={getLinkClass('/')}>
            Главная
          </Link>

          <Link to="/catalog" className={getLinkClass('/catalog')}>
            Каталог
          </Link>

          <Link to="/cart" className={getLinkClass('/cart')}>
            Корзина
          </Link>

          <Link to="/login" className={getLinkClass('/login')}>
            Войти
          </Link>
        </nav>
      </div>
    </header>
  )
}
