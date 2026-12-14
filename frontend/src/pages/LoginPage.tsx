import { Link } from 'react-router-dom'
import { User } from 'lucide-react'

export default function LoginPage() {
  return (
    <section className="mx-auto flex min-h-[650px] max-w-7xl flex-col items-center justify-center px-6 py-20">
      <User size={48} strokeWidth={1} />

      <h1 className="mt-6 text-4xl font-black uppercase tracking-tight">
        Добро пожаловать
      </h1>

      <p className="mt-4 text-center text-gray-500">
        Страница авторизации Chetkiy Shop
      </p>

      <p className="mt-2 text-sm text-gray-400">
        Функционал входа подключим на следующем этапе.
      </p>

      <Link
        to="/"
        className="mt-8 text-sm font-semibold underline underline-offset-4"
      >
        Вернуться на главную
      </Link>
    </section>
  )
}
