
import { useState } from 'react'
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  User,
} from 'lucide-react'

export default function LoginPage() {
  const [isRegister, setIsRegister] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)

  const [message, setMessage] = useState('')

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage('')

    if (isRegister && password !== confirmPassword) {
      setMessage('Пароли не совпадают.')
      return
    }

    setMessage(
      isRegister
        ? 'Форма регистрации готова. Подключим backend следующим этапом.'
        : 'Форма авторизации готова. Подключим backend следующим этапом.',
    )
  }

  const switchMode = () => {
    setIsRegister(!isRegister)
    setMessage('')
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <main className="flex min-h-screen flex-col bg-gray-50">
      <div className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6">
        <div className="grid w-full max-w-6xl overflow-hidden bg-white shadow-xl lg:grid-cols-2">

          {/* Левая декоративная часть */}
          <div className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-[#111827] p-12 text-white lg:flex">
            <div className="relative z-10">
              <span className="text-2xl font-black uppercase tracking-tight">
                Chetkiy Shop
              </span>
            </div>

            <div className="relative z-10">
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
                Your style. Your rules.
              </p>

              <h2 className="text-5xl font-black uppercase leading-tight">
                Стиль начинается
                <span className="block text-gray-400">с тебя.</span>
              </h2>

              <p className="mt-6 max-w-sm text-sm leading-7 text-gray-300">
                Создавай собственные образы, открывай новые коллекции
                и собирай свой уникальный стиль вместе с Chetkiy Shop.
              </p>
            </div>

            <div className="relative z-10 flex justify-between text-xs text-gray-500">
              <span>CHETKIY SHOP</span>
              <span>EST. 2026</span>
            </div>

            <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full border border-gray-700" />
            <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full border border-gray-700" />
          </div>

          {/* Форма авторизации и регистрации */}
          <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
            <div className="mb-10 lg:hidden">
              <span className="text-xl font-black uppercase tracking-tight">
                Chetkiy Shop
              </span>
            </div>

            <div className="mb-10">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
                Welcome to Chetkiy
              </p>

              <h1 className="text-4xl font-black uppercase tracking-tight">
                {isRegister ? 'Создать аккаунт' : 'С возвращением'}
                <span className="text-gray-300">.</span>
              </h1>

              <p className="mt-4 text-sm text-gray-500">
                {isRegister
                  ? 'Зарегистрируйся и открой для себя Chetkiy Shop.'
                  : 'Войди в свой аккаунт, чтобы продолжить покупки.'}
              </p>
            </div>

            <div className="mb-8 grid grid-cols-2 border-b border-gray-200">
              <button
                type="button"
                onClick={() => {
                  setIsRegister(false)
                  setMessage('')
                }}
                className={`cursor-pointer border-b-2 py-4 text-xs font-bold uppercase tracking-widest transition ${
                  !isRegister
                    ? 'border-black text-black'
                    : 'border-transparent text-gray-400 hover:text-black'
                }`}
              >
                Вход
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsRegister(true)
                  setMessage('')
                }}
                className={`cursor-pointer border-b-2 py-4 text-xs font-bold uppercase tracking-widest transition ${
                  isRegister
                    ? 'border-black text-black'
                    : 'border-transparent text-gray-400 hover:text-black'
                }`}
              >
                Регистрация
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {isRegister && (
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                    Имя
                  </label>

                  <div className="flex items-center border border-gray-200 px-4 transition focus-within:border-black">
                    <User size={18} className="text-gray-400" />

                    <input
                      type="text"
                      placeholder="Твоё имя"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      required
                      autoComplete="name"
                      className="w-full bg-transparent px-4 py-4 text-sm outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                  Email
                </label>

                <div className="flex items-center border border-gray-200 px-4 transition focus-within:border-black">
                  <Mail size={18} className="text-gray-400" />

                  <input
                    type="email"
                    placeholder="example@gmail.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    autoComplete="email"
                    className="w-full bg-transparent px-4 py-4 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                  Пароль
                </label>

                <div className="flex items-center border border-gray-200 px-4 transition focus-within:border-black">
                  <LockKeyhole size={18} className="text-gray-400" />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Введи пароль"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    minLength={6}
                    autoComplete={isRegister ? 'new-password' : 'current-password'}
                    className="w-full bg-transparent px-4 py-4 text-sm outline-none"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="cursor-pointer text-gray-400 transition hover:text-black"
                    aria-label="Показать или скрыть пароль"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {isRegister && (
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-wider">
                    Повтори пароль
                  </label>

                  <div className="flex items-center border border-gray-200 px-4 transition focus-within:border-black">
                    <LockKeyhole size={18} className="text-gray-400" />

                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Повтори пароль"
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      required
                      minLength={6}
                      autoComplete="new-password"
                      className="w-full bg-transparent px-4 py-4 text-sm outline-none"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="cursor-pointer text-gray-400 transition hover:text-black"
                      aria-label="Показать или скрыть пароль"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>
              )}

              {!isRegister && (
                <div className="flex items-center justify-between gap-3">
                  <label className="flex cursor-pointer items-center gap-2 text-xs text-gray-500">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(event) => setRememberMe(event.target.checked)}
                      className="h-4 w-4 accent-black"
                    />
                    Запомнить меня
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      setMessage('Восстановление пароля подключим позже.')
                    }
                    className="cursor-pointer text-xs font-bold text-black hover:text-gray-500"
                  >
                    Забыли пароль?
                  </button>
                </div>
              )}

              {message && (
                <div
                  role="status"
                  className="border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600"
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-3 bg-black px-6 py-5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-gray-800"
              >
                {isRegister ? 'Создать аккаунт' : 'Войти в аккаунт'}
                <ArrowRight size={17} />
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-gray-500">
              {isRegister ? 'Уже есть аккаунт?' : 'Ещё нет аккаунта?'}{' '}
              <button
                type="button"
                onClick={switchMode}
                className="cursor-pointer font-bold text-black underline underline-offset-4 hover:text-gray-500"
              >
                {isRegister ? 'Войти' : 'Зарегистрироваться'}
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Только текст об авторских правах, без Footer */}
      <div className="px-6 py-5 text-center text-xs text-gray-400">
        © 2026 Chetkiy Shop. Все права защищены.
      </div>
    </main>
  )
}
