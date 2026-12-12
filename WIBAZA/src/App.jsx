import { useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import { CartButton } from './components/CartButton.jsx'
import { CartDrawer } from './components/CartDrawer.jsx'
import { CheckoutModal } from './components/CheckoutModal.jsx'
import { MenuSectionModal } from './components/MenuSectionModal.jsx'
import { ProductGrid } from './components/ProductGrid.jsx'
import { ProductModal } from './components/ProductModal.jsx'
import { QuickMenu } from './components/QuickMenu.jsx'
import { SearchControl } from './components/SearchControl.jsx'
import { products } from './data/products.js'
import { useCart } from './hooks/useCart.js'
import { useFavorites } from './hooks/useFavorites.js'
import { useOrders } from './hooks/useOrders.js'
import { productMatches } from './utils/search.js'

const categories = [...new Set(products.map((product) => product.category))]

function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeMenuItem, setActiveMenuItem] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState(null)
  const [showFavorites, setShowFavorites] = useState(false)

  const { cartCount, cartItems, total, addToCart, changeQuantity, clearCart } =
    useCart(products)
  const { favorites, toggleFavorite } = useFavorites()
  const { orders, addOrder } = useOrders()

  const filteredProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          productMatches(product, searchQuery) &&
          (!activeCategory || product.category === activeCategory) &&
          (!showFavorites || favorites.includes(product.id)),
      ),
    [activeCategory, favorites, searchQuery, showFavorites],
  )

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key !== 'Escape') return

      if (checkoutOpen) setCheckoutOpen(false)
      else if (activeMenuItem) setActiveMenuItem(null)
      else if (selected) setSelected(null)
      else if (cartOpen) setCartOpen(false)
      else if (menuOpen) setMenuOpen(false)
      else if (searchOpen) {
        setSearchOpen(false)
        setSearchQuery('')
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [activeMenuItem, cartOpen, checkoutOpen, menuOpen, searchOpen, selected])

  function toggleSearch() {
    setSearchOpen((open) => !open)
    if (searchOpen) setSearchQuery('')
  }

  function selectMenuItem(item) {
    setMenuOpen(false)

    if (item.label === 'Favoritos') {
      setShowFavorites(true)
      setActiveCategory(null)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    setActiveMenuItem(item)
  }

  function selectCategory(category) {
    setActiveCategory(category)
    setShowFavorites(false)
    setActiveMenuItem(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function clearFilters() {
    setActiveCategory(null)
    setShowFavorites(false)
    setSearchQuery('')
  }

  function addSelectedToCart(product) {
    addToCart(product)
    setSelected(null)
  }

  function confirmOrder(order) {
    addOrder(order)
    clearCart()
  }

  const hasActiveFilter = activeCategory || showFavorites

  return (
    <main className="min-h-screen w-full bg-[#f8f8fa] px-2 pb-24 pt-5 sm:px-4 sm:pt-7 lg:px-5 lg:pb-20 lg:pt-8">
      {hasActiveFilter && (
        <div className="mb-5 flex items-center justify-between gap-3 px-1 pt-14 sm:pt-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-neutral-400">
              {showFavorites ? 'Sua seleção' : 'Categoria'}
            </p>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-[#171719]">
              {showFavorites ? 'Favoritos' : activeCategory}
            </h1>
          </div>
          <button
            type="button"
            onClick={clearFilters}
            className="flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm text-[#171719] shadow-[0_5px_18px_rgba(0,0,0,0.08)] transition hover:bg-neutral-50"
          >
            <X size={16} />
            Limpar
          </button>
        </div>
      )}

      <ProductGrid
        products={filteredProducts}
        favorites={favorites}
        searchQuery={searchQuery}
        onSelect={setSelected}
        onAddToCart={addToCart}
        onToggleFavorite={toggleFavorite}
      />

      <SearchControl
        open={searchOpen}
        query={searchQuery}
        onToggle={toggleSearch}
        onQueryChange={setSearchQuery}
      />

      <CartButton count={cartCount} onOpen={() => setCartOpen(true)} />

      <QuickMenu
        open={menuOpen}
        onToggle={() => setMenuOpen((open) => !open)}
        onSelect={selectMenuItem}
      />

      <MenuSectionModal
        item={activeMenuItem}
        categories={categories}
        orders={orders}
        onClose={() => setActiveMenuItem(null)}
        onSelectCategory={selectCategory}
      />

      <ProductModal
        product={selected}
        onClose={() => setSelected(null)}
        onAddToCart={addSelectedToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        count={cartCount}
        total={total}
        onClose={() => setCartOpen(false)}
        onChangeQuantity={changeQuantity}
        onCheckout={() => {
          setCartOpen(false)
          setCheckoutOpen(true)
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cartItems}
        total={total}
        onClose={() => setCheckoutOpen(false)}
        onConfirm={confirmOrder}
      />
    </main>
  )
}

export default App
