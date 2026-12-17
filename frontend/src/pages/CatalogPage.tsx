
import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  ShoppingBag,
  SlidersHorizontal,
  Heart,
  Plus,
  Minus,
} from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Basic T-Shirt',
    category: 'Одежда',
    price: 2490,
    image: '/images/products/tshirt.jpg',
    label: 'ХИТ',
  },
  {
    id: 2,
    name: 'Street Sneakers',
    category: 'Обувь',
    price: 7990,
    image: '/images/products/sneakers.jpg',
    label: 'NEW',
  },
  {
    id: 3,
    name: 'Classic Hoodie',
    category: 'Одежда',
    price: 4990,
    image: '/images/products/hoodie.jpg',
    label: 'NEW',
  },
  {
    id: 4,
    name: 'Wide Pants',
    category: 'Одежда',
    price: 3990,
    image: '/images/products/pants.jpg',
    label: '',
  },
  {
    id: 5,
    name: 'Classic Cap',
    category: 'Аксессуары',
    price: 1990,
    image: '/images/products/cap.jpg',
    label: '',
  },
  {
    id: 6,
    name: 'Urban Backpack',
    category: 'Аксессуары',
    price: 3990,
    image: '/images/products/backpack.jpg',
    label: '',
  },
]

const categories = [
  'Все товары',
  'Одежда',
  'Обувь',
  'Аксессуары',
  'Избранное',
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

export default function CatalogPage() {
  const [searchParams] = useSearchParams()

  const categoryFromUrl = searchParams.get('category')

  const [activeCategory, setActiveCategory] = useState(() =>
    categories.includes(categoryFromUrl ?? '')
      ? categoryFromUrl!
      : 'Все товары',
  )

  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('default')
  const [cartMessage, setCartMessage] = useState('')

  const [cart, setCart] = useState<CartItem[]>(getSavedCart)

  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      const savedFavorites = localStorage.getItem('chetkiy-favorites')
      const parsed = savedFavorites ? JSON.parse(savedFavorites) : []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    if (categories.includes(categoryFromUrl ?? '')) {
      setActiveCategory(categoryFromUrl!)
    } else {
      setActiveCategory('Все товары')
    }
  }, [categoryFromUrl])

  const saveCart = (updatedCart: CartItem[]) => {
    setCart(updatedCart)
    localStorage.setItem('chetkiy-cart', JSON.stringify(updatedCart))
  }

  const addToCart = (productId: number) => {
    const existingItem = cart.find(
      (item) => item.productId === productId,
    )

    const updatedCart = existingItem
      ? cart.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      : [...cart, { productId, quantity: 1 }]

    saveCart(updatedCart)
    setCartMessage('Товар добавлен в корзину!')

    setTimeout(() => {
      setCartMessage('')
    }, 2000)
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

  const toggleFavorite = (productId: number) => {
    setFavorites((currentFavorites) => {
      const updatedFavorites = currentFavorites.includes(productId)
        ? currentFavorites.filter((id) => id !== productId)
        : [...currentFavorites, productId]

      localStorage.setItem(
        'chetkiy-favorites',
        JSON.stringify(updatedFavorites),
      )

      return updatedFavorites
    })
  }

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        activeCategory === 'Все товары' ||
        (activeCategory === 'Избранное'
          ? favorites.includes(product.id)
          : product.category === activeCategory)

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase())

      return matchesCategory && matchesSearch
    })

    if (sort === 'cheap') {
      result = [...result].sort((a, b) => a.price - b.price)
    }

    if (sort === 'expensive') {
      result = [...result].sort((a, b) => b.price - a.price)
    }

    return result
  }, [activeCategory, search, sort, favorites])

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-16">
      <div className="mb-14">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-gray-400">
          Chetkiy Shop / Collection
        </p>

        <h1 className="text-5xl font-black uppercase tracking-tighter sm:text-7xl">
          Каталог<span className="text-gray-300">.</span>
        </h1>

        <p className="mt-5 max-w-xl text-gray-500">
          Подбери свой стиль. Одежда, обувь и аксессуары для тех,
          кто создаёт собственные правила.
        </p>
      </div>

      {cartMessage && (
        <div className="fixed right-6 top-24 z-50 bg-black px-6 py-4 text-sm font-bold text-white shadow-lg">
          {cartMessage}
        </div>
      )}

      <div className="mb-10 flex flex-col gap-5 border-y border-gray-200 py-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-3 text-xs font-bold uppercase tracking-wider transition ${
                activeCategory === category
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {category === 'Избранное' && (
                <Heart size={13} className="mr-2 inline" />
              )}
              {category}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            placeholder="Поиск товара..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-black"
          />

          <div className="flex items-center gap-2 border border-gray-200 px-3">
            <SlidersHorizontal size={16} />

            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="bg-white py-3 text-sm outline-none"
            >
              <option value="default">Сортировка</option>
              <option value="cheap">Сначала дешевле</option>
              <option value="expensive">Сначала дороже</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Найдено товаров: {filteredProducts.length}
        </p>

        <p className="flex items-center gap-2 text-sm text-gray-500">
          <Heart size={16} />
          Избранное: {favorites.length}
        </p>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => {
            const isFavorite = favorites.includes(product.id)

            const cartItem = cart.find(
              (item) => item.productId === product.id,
            )

            const quantity = cartItem?.quantity ?? 0

            return (
              <article key={product.id} className="group min-w-0">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-white">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-contain p-1 transition duration-500 group-hover:scale-105"
                  />

                  {product.label && (
                    <span className="absolute left-4 top-4 bg-black px-3 py-2 text-[10px] font-black tracking-widest text-white">
                      {product.label}
                    </span>
                  )}

                  <button
                    type="button"
                    aria-label={
                      isFavorite
                        ? 'Удалить из избранного'
                        : 'Добавить в избранное'
                    }
                    title={
                      isFavorite
                        ? 'Удалить из избранного'
                        : 'Добавить в избранное'
                    }
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm transition hover:scale-110"
                  >
                    <Heart
                      size={20}
                      className={
                        isFavorite
                          ? 'fill-black text-black'
                          : 'text-black'
                      }
                    />
                  </button>

                  {quantity === 0 ? (
                    <button
                      type="button"
                      aria-label={`Добавить ${product.name} в корзину`}
                      title="Добавить в корзину"
                      className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center bg-black text-white transition hover:bg-gray-700"
                      onClick={() => addToCart(product.id)}
                    >
                      <ShoppingBag size={19} />
                    </button>
                  ) : (
                    <div className="absolute bottom-4 right-4 flex items-center bg-black text-white shadow-lg">
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(product.id)}
                        className="flex h-12 w-12 items-center justify-center transition hover:bg-gray-700"
                        aria-label="Уменьшить количество"
                      >
                        <Minus size={18} />
                      </button>

                      <span className="min-w-8 text-center text-sm font-bold">
                        {quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => addToCart(product.id)}
                        className="flex h-12 w-12 items-center justify-center transition hover:bg-gray-700"
                        aria-label="Увеличить количество"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="mt-5">
                  <p className="mb-2 text-xs font-medium uppercase tracking-widest text-gray-400">
                    {product.category}
                  </p>

                  <h2 className="text-base font-bold">
                    {product.name}
                  </h2>

                  <p className="mt-2 text-sm font-bold">
                    {product.price.toLocaleString('ru-RU')} ₽
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="py-24 text-center">
          <Heart size={36} className="mx-auto mb-5 text-gray-300" />

          <h2 className="text-2xl font-black uppercase">
            {activeCategory === 'Избранное'
              ? 'Пока ничего нет'
              : 'Ничего не найдено'}
          </h2>

          <p className="mt-3 text-gray-500">
            {activeCategory === 'Избранное'
              ? 'Добавляй понравившиеся товары с помощью сердечка.'
              : 'Попробуй изменить поисковый запрос или категорию.'}
          </p>
        </div>
      )}
    </main>
  )
}
