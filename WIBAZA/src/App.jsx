import { useState } from 'react'
import { CartButton } from './components/CartButton.jsx'
import { CartDrawer } from './components/CartDrawer.jsx'
import { MenuSectionModal } from './components/MenuSectionModal.jsx'
import { ProductGrid } from './components/ProductGrid.jsx'
import { ProductModal } from './components/ProductModal.jsx'
import { QuickMenu } from './components/QuickMenu.jsx'
import { SearchControl } from './components/SearchControl.jsx'
import { products } from './data/products.js'
import { useCart } from './hooks/useCart.js'

function App() {
  const [cartOpen, setCartOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeMenuItem, setActiveMenuItem] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const { cartCount, cartItems, total, addToCart, changeQuantity } =
    useCart(products)

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.alt}`
      .toLowerCase()
      .includes(searchQuery.toLowerCase()),
  )

  function toggleSearch() {
    setSearchOpen((open) => !open)
    if (searchOpen) setSearchQuery('')
  }

  function selectMenuItem(item) {
    setActiveMenuItem(item)
    setMenuOpen(false)
  }

  function selectCategory(category) {
    setSearchQuery(
      category === 'Calçados' ? 'Tênis' : category === 'Bolsas' ? 'Bolsa' : '',
    )
    setSearchOpen(true)
    setActiveMenuItem(null)
  }

  function addSelectedToCart(product) {
    addToCart(product)
    setSelected(null)
  }

  return (
    <main className="min-h-screen w-full bg-[#f8f8fa] px-2 pb-24 pt-5 sm:px-4 sm:pt-7 lg:px-5 lg:pb-20 lg:pt-8">
      <ProductGrid
        products={filteredProducts}
        searchQuery={searchQuery}
        onSelect={setSelected}
        onAddToCart={addToCart}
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
      />
    </main>
  )
}

export default App
