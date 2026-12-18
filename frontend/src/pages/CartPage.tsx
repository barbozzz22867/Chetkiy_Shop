
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowLeft,
  Trash,
} from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Basic T-Shirt',
    category: 'Одежда',
    price: 2490,
    image: '/images/products/tshirt.jpg',
  },
  {
    id: 2,
    name: 'Street Sneakers',
    category: 'Обувь',
    price: 7990,
    image: '/images/products/sneakers.jpg',
  },
  {
    id: 3,
    name: 'Classic Hoodie',
    category: 'Одежда',
    price: 4990,
    image: '/images/products/hoodie.jpg',
  },
  {
    id: 4,
    name: 'Wide Pants',
    category: 'Одежда',
    price: 3990,
    image: '/images/products/pants.jpg',
  },
  {
    id: 5,
    name: 'Classic Cap',
    category: 'Аксессуары',
    price: 1990,
    image: '/images/products/cap.jpg',
  },
  {
    id: 6,
    name: 'Urban Backpack',
    category: 'Аксессуары',
    price: 3990,
    image: '/images/products/backpack.jpg',
  },
]

type CartItem = {
  productId: number
  quantity: number
}

function getSavedCart(): CartItem[] {
  try {
    const savedCart = localStorage.getItem('chetkiy-cart')
    const parsed = savedCart ? JSON.parse(savedCart) : []

    if (!Array.isArray(parsed)) return []

    return parsed.filter(
      (item): item is CartItem =>
        Number.isInteger(item.productId) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    )
  } catch {
    return []
  }
}

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>(getSavedCart)

  const saveCart = (updatedCart: CartItem[]) => {
    setCart(updatedCart)
    localStorage.setItem('chetkiy-cart', JSON.stringify(updatedCart))
  }

  const clearCart = () => {
    setCart([])
    localStorage.removeItem('chetkiy-cart')
  }

  const increaseQuantity = (productId: number) => {
    const updatedCart = cart.map((item) =>
      item.productId === productId
        ? { ...item, quantity: item.quantity + 1 }
        : item,
    )

    saveCart(updatedCart)
  }

  const decreaseQuantity = (productId: number) => {
    const updatedCart = cart
      .map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      )
      .filter((item) => item.quantity > 0)

    saveCart(updatedCart)
  }

  const removeItem = (productId: number) => {
    const updatedCart = cart.filter(
      (item) => item.productId !== productId,
    )

    saveCart(updatedCart)
  }

  const cartProducts = cart
    .map((item) => {
      const product = products.find(
        (product) => product.id === item.productId,
      )

      return product ? { ...product, quantity: item.quantity } : null
    })
    .filter((item) => item !== null)

  const totalPrice = cartProducts.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  const totalQuantity = cartProducts.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-16">
      <div className="mb-14">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
          Chetkiy Shop / Your Shopping Bag
        </p>

        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-5xl font-black uppercase tracking-tighter sm:text-7xl">
              Корзина<span className="text-gray-300">.</span>
            </h1>

            <p className="mt-5 text-gray-500">
              Твои выбранные товары в одном месте.
            </p>
          </div>

          {cartProducts.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="group inline-flex cursor-pointer items-center justify-center gap-3 border border-gray-200 px-5 py-3 text-xs font-bold uppercase tracking-widest text-gray-500 transition duration-300 hover:border-black hover:bg-black hover:text-white"
            >
              <Trash
                size={16}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              Очистить корзину
            </button>
          )}
        </div>
      </div>

      {cartProducts.length === 0 ? (
        <div className="border-y border-gray-200 py-24 text-center">
          <ShoppingBag
            size={48}
            className="mx-auto mb-6 text-gray-300"
          />

          <h2 className="text-2xl font-black uppercase">
            Корзина пуста
          </h2>

          <p className="mt-3 text-gray-500">
            Самое время выбрать что-нибудь интересное.
          </p>

          <Link
            to="/catalog"
            className="mt-8 inline-flex cursor-pointer items-center gap-3 bg-black px-8 py-4 text-sm font-bold text-white transition hover:bg-gray-800"
          >
            <ArrowLeft size={18} />
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="grid gap-12 lg:grid-cols-[1fr_350px]">
          <section>
            <div className="mb-6 flex justify-between border-b border-gray-200 pb-4 text-sm text-gray-500">
              <span>Товары: {totalQuantity}</span>
              <span>Количество: {cartProducts.length}</span>
            </div>

            <div className="divide-y divide-gray-200">
              {cartProducts.map((product) => (
                <article
                  key={product.id}
                  className="flex flex-col gap-5 py-6 sm:flex-row"
                >
                  <div className="aspect-[3/4] w-full shrink-0 bg-white sm:w-32">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-5">
                    <div>
                      <p className="mb-2 text-xs uppercase tracking-widest text-gray-400">
                        {product.category}
                      </p>

                      <h2 className="text-lg font-bold">
                        {product.name}
                      </h2>

                      <p className="mt-2 text-sm text-gray-500">
                        {product.price.toLocaleString('ru-RU')} ₽ за штуку
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center border border-gray-200">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(product.id)}
                          className="cursor-pointer p-3 transition hover:bg-gray-100"
                          aria-label="Уменьшить количество"
                        >
                          <Minus size={16} />
                        </button>

                        <span className="min-w-10 text-center text-sm font-bold">
                          {product.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => increaseQuantity(product.id)}
                          className="cursor-pointer p-3 transition hover:bg-gray-100"
                          aria-label="Увеличить количество"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <p className="font-bold">
                        {(product.price * product.quantity).toLocaleString('ru-RU')} ₽
                      </p>

                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        className="cursor-pointer p-3 text-gray-400 transition hover:text-black"
                        aria-label="Удалить товар"
                        title="Удалить товар"
                      >
                        <Trash2 size={19} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <Link
              to="/catalog"
              className="mt-8 inline-flex cursor-pointer items-center gap-2 text-sm font-bold transition hover:text-gray-500"
            >
              <ArrowLeft size={17} />
              Продолжить покупки
            </Link>
          </section>

          <aside className="h-fit border border-gray-200 p-6">
            <h2 className="text-xl font-black uppercase">
              Итого
            </h2>

            <div className="mt-8 flex justify-between text-sm text-gray-500">
              <span>Товаров</span>
              <span>{totalQuantity}</span>
            </div>

            <div className="mt-4 flex justify-between text-sm text-gray-500">
              <span>Доставка</span>
              <span>Рассчитывается позже</span>
            </div>

            <div className="my-6 border-t border-gray-200" />

            <div className="flex justify-between gap-4">
              <span className="font-bold">Общая стоимость</span>
              <span className="text-xl font-black">
                {totalPrice.toLocaleString('ru-RU')} ₽
              </span>
            </div>

            <button
              type="button"
              disabled
              className="mt-8 w-full cursor-not-allowed bg-gray-300 px-6 py-4 text-sm font-bold text-gray-600"
            >
              Оформление заказа скоро
            </button>

            <p className="mt-4 text-center text-xs text-gray-400">
              Оформление заказа подключим следующим этапом.
            </p>
          </aside>
        </div>
      )}
    </main>
  )
}
