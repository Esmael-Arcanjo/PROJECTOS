import { useMemo, useState } from 'react'
import {
  Eye, Plus, ShoppingCart, Grip, X, Minus, Search,
  UserRound, LayoutGrid, LayoutDashboard, Package,
  Heart, TicketPercent, MapPin, CircleHelp, Settings,
} from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'Tênis Runner',
    price: 429.90,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=90',
    alt: 'Tênis branco minimalista',
  },
  {
    id: 2,
    name: 'Fones ANC',
    price: 899.90,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=90',
    alt: 'Fones de ouvido',
  },
  {
    id: 3,
    name: 'Relógio Smart',
    price: 799.90,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=90',
    alt: 'Relógio inteligente',
  },
  {
    id: 4,
    name: 'Bolsa Crossbody',
    price: 259.90,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=90',
    alt: 'Bolsa preta',
  },
  {
    id: 5,
    name: 'Óculos Solar',
    price: 189.90,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=90',
    alt: 'Óculos de sol',
  },
  {
    id: 6,
    name: 'Mochila Tech',
    price: 379.90,
    image: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=900&q=90',
    alt: 'Mochila preta',
  },
  {
    id: 7,
    name: 'Jaqueta Casual',
    price: 329.90,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=90',
    alt: 'Jaqueta casual',
  },
  {
    id: 8,
    name: 'Camiseta Básica',
    price: 89.90,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=90',
    alt: 'Camiseta básica',
  },
  {
    id: 9,
    name: 'Tênis Esportivo',
    price: 499.90,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=90',
    alt: 'Tênis esportivo',
  },
  {
    id: 10,
    name: 'Carteira Slim',
    price: 119.90,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=90',
    alt: 'Carteira slim',
  },
  {
    id: 11,
    name: 'Garrafa Térmica',
    price: 79.90,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=90',
    alt: 'Garrafa térmica',
  },
  {
    id: 12,
    name: 'Câmera Compacta',
    price: 1299.90,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=90',
    alt: 'Câmera compacta',
  },
  {
    id: 13,
    name: 'Perfume Elegance',
    price: 219.90,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=90',
    alt: 'Frasco de perfume',
  },
  {
    id: 14,
    name: 'Chapéu Urbano',
    price: 99.90,
    image: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=90',
    alt: 'Chapéu urbano',
  },
  {
    id: 15,
    name: 'Óculos Moderno',
    price: 229.90,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=90',
    alt: 'Óculos moderno',
  },
  {
    id: 16,
    name: 'Bolsa de Viagem',
    price: 459.90,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=90',
    alt: 'Bolsa de viagem',
  },
];

const menuItems = [
  { label: 'Conta', icon: UserRound, description: 'Acesse seus dados pessoais, perfil e segurança da conta.' },
  { label: 'Categorias', icon: LayoutGrid, description: 'Explore os produtos por categoria.' },
  { label: 'Dashboard', icon: LayoutDashboard, description: 'Acompanhe um resumo da sua atividade na loja.' },
  { label: 'Meus pedidos', icon: Package, description: 'Consulte seus pedidos e acompanhe entregas.' },
  { label: 'Favoritos', icon: Heart, description: 'Veja os produtos que você salvou.' },
  { label: 'Cupons', icon: TicketPercent, description: 'Consulte seus cupons e ofertas disponíveis.' },
  { label: 'Endereços', icon: MapPin, description: 'Gerencie seus endereços de entrega.' },
  { label: 'Ajuda', icon: CircleHelp, description: 'Encontre suporte e respostas para suas dúvidas.' },
  { label: 'Configurações', icon: Settings, description: 'Personalize suas preferências.' },
]

const money = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)

function App() {
  const [cart, setCart] = useState({})
  const [cartOpen, setCartOpen] = useState(false)
  const [selected, setSelected] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeMenuItem, setActiveMenuItem] = useState(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0)
  const cartItems = useMemo(
    () => products.filter((product) => cart[product.id]).map((product) => ({
      ...product,
      quantity: cart[product.id],
    })),
    [cart],
  )
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.alt}`.toLowerCase().includes(searchQuery.toLowerCase())
  )

  function addToCart(product) {
    setCart((current) => ({ ...current, [product.id]: (current[product.id] || 0) + 1 }))
  }

  function changeQuantity(id, amount) {
    setCart((current) => {
      const next = { ...current }
      const quantity = (next[id] || 0) + amount
      if (quantity <= 0) delete next[id]
      else next[id] = quantity
      return next
    })
  }

  return (
    <main className="min-h-screen w-full bg-[#f8f8fa] px-2 pb-24 pt-5 sm:px-4 sm:pt-7 lg:px-5 lg:pb-20 lg:pt-8">
      <section className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {filteredProducts.map((product) => (
          <article
            key={product.id}
            className="product-card group flex h-full min-w-0 flex-col bg-transparent p-1 shadow-none sm:p-2"
          >
            <button
              type="button"
              className="product-image relative !block !h-[clamp(180px,22vw,280px)] !min-h-[180px] !w-full !shrink-0 !aspect-auto overflow-hidden bg-transparent"
              onClick={() => setSelected(product)}
              aria-label={`Ver ${product.name}`}
            >
              <img
                src={product.image}
                alt={product.alt}
                className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.035]"
                loading={product.id > 2 ? 'lazy' : 'eager'}
              />
            </button>

            <div className="flex min-h-[82px] flex-1 flex-col justify-between px-0.5 pb-0.5 pt-3.5 sm:min-h-[88px] sm:pt-4 lg:pt-4.5">
              <h2 className="truncate text-[15px] font-normal leading-tight tracking-[-0.025em] text-[#171719] sm:text-[17px] lg:text-[19px]">
                {product.name}
              </h2>
              <div className="mt-2.5 flex items-center justify-between gap-2 sm:mt-3">
                <span className="whitespace-nowrap text-[14px] font-normal tracking-[-0.02em] text-[#202024] sm:text-[16px] lg:text-[18px]">
                  {money(product.price)}
                </span>
                <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
                  <button
                    type="button"
                    onClick={() => setSelected(product)}
                    className="icon-action"
                    aria-label={`Detalhes de ${product.name}`}
                  >
                    <Eye size={21} strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="icon-action"
                    aria-label={`Adicionar ${product.name} ao carrinho`}
                  >
                    <Plus size={24} strokeWidth={1.7} />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      {filteredProducts.length === 0 && (
        <p className="py-16 text-center text-sm text-neutral-500">
          Nenhum produto encontrado para “{searchQuery}”.
        </p>
      )}

      <div className="fixed left-5 top-5 z-30 flex items-center gap-2 sm:left-7 sm:top-5 lg:left-7 lg:top-4">
        {searchOpen && (
          <input
            autoFocus
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Pesquisar produtos..."
            className="h-12 w-[min(55vw,260px)] rounded-full border border-neutral-200 bg-white px-4 text-sm text-[#171719] shadow-[0_8px_24px_rgba(0,0,0,0.10)] outline-none placeholder:text-neutral-400 focus:border-neutral-400"
            aria-label="Pesquisar produtos"
          />
        )}
        <button
          type="button"
          onClick={() => {
            setSearchOpen((open) => !open)
            if (searchOpen) setSearchQuery('')
          }}
          className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white text-[#171719] shadow-[0_8px_24px_rgba(0,0,0,0.10)] transition-transform hover:scale-105"
          aria-label={searchOpen ? 'Fechar pesquisa' : 'Pesquisar produtos'}
        >
          {searchOpen ? <X size={22} /> : <Search size={23} strokeWidth={1.9} />}
        </button>
      </div>

      <button
        type="button"
        onClick={() => setCartOpen(true)}
        className="fixed right-5 top-5 z-30 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#171719] text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-transform hover:scale-105 sm:right-7 sm:top-5 sm:h-[56px] sm:w-[56px] lg:right-7 lg:top-4"
        aria-label="Abrir carrinho"
      >
        <ShoppingCart size={25} strokeWidth={1.8} />
        {cartCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-[23px] min-w-[23px] items-center justify-center rounded-full bg-[#f28b22] px-1 text-[11px] font-medium text-white">
            {cartCount}
          </span>
        )}
      </button>

      <div className="fixed bottom-6 right-5 z-30 sm:bottom-7 sm:right-7">
        {menuOpen && (
          <div className="absolute bottom-[62px] right-0 w-[min(90vw,330px)] rounded-[25px] border border-white/10 bg-[#1c1c1e] p-4 text-white shadow-[0_12px_40px_rgba(0,0,0,0.28)]">
            <div className="mb-4 flex items-center justify-between px-1">
              <h3 className="text-base font-semibold">Acessos rápidos</h3>
              <span className="text-xs text-white/50">Menu</span>
            </div>
            <div className="grid grid-cols-3 gap-x-2 gap-y-4">
              {menuItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setActiveMenuItem(item)
                      setMenuOpen(false)
                    }}
                    className="flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-2xl px-2 py-2 text-center transition hover:bg-white/10 active:bg-white/15"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-white/10 text-white">
                      <Icon size={22} strokeWidth={1.8} />
                    </span>
                    <span className="text-xs leading-tight text-white/90">{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white text-[#171719] shadow-[0_7px_25px_rgba(0,0,0,0.10)] transition-transform hover:scale-105 sm:h-[56px] sm:w-[56px]"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {menuOpen ? <X size={22} /> : <Grip size={23} strokeWidth={2.5} />}
        </button>
      </div>

      {activeMenuItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
          onClick={() => setActiveMenuItem(null)}
        >
          <section
            className="w-full max-w-[420px] rounded-[25px] bg-white p-5 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-[#171719]">
                  {(() => {
                    const Icon = activeMenuItem.icon
                    return <Icon size={21} />
                  })()}
                </span>
                <h3 className="text-lg font-semibold text-[#171719]">{activeMenuItem.label}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveMenuItem(null)}
                className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100"
                aria-label="Fechar seção"
              >
                <X size={20} />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-neutral-600">{activeMenuItem.description}</p>
            {activeMenuItem.label === 'Categorias' && (
              <div className="mt-5 grid grid-cols-2 gap-2">
                {['Calçados', 'Eletrônicos', 'Acessórios', 'Moda', 'Bolsas', 'Outros'].map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setSearchQuery(category === 'Calçados' ? 'Tênis' : category === 'Bolsas' ? 'Bolsa' : '')
                      setSearchOpen(true)
                      setActiveMenuItem(null)
                    }}
                    className="rounded-xl bg-neutral-100 px-3 py-3 text-left text-sm text-[#202024] transition hover:bg-neutral-200"
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
            {activeMenuItem.label !== 'Categorias' && (
              <div className="mt-5 rounded-2xl bg-neutral-50 p-4 text-sm text-neutral-500">
                Esta área está pronta para receber os recursos de {activeMenuItem.label.toLowerCase()} quando as páginas e os dados da loja forem conectados.
              </div>
            )}
          </section>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/25 p-4" onClick={() => setSelected(null)}>
          <div className="relative w-full max-w-[430px] rounded-[26px] bg-white p-5 shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <button onClick={() => setSelected(null)} className="absolute right-4 top-4 rounded-full p-2 text-neutral-600 hover:bg-neutral-100" aria-label="Fechar"><X size={20} /></button>
            <div className="mb-4 flex aspect-square items-center justify-center rounded-2xl bg-[#fafafa]">
              <img src={selected.image} alt={selected.alt} className="h-full w-full object-contain mix-blend-multiply" />
            </div>
            <h3 className="text-xl font-medium text-[#171719]">{selected.name}</h3>
            <p className="mt-2 text-lg text-[#171719]">{money(selected.price)}</p>
            <button onClick={() => { addToCart(selected); setSelected(null) }} className="mt-5 w-full rounded-full bg-[#171719] py-3.5 text-sm font-medium text-white transition hover:bg-black">Adicionar ao carrinho</button>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="fixed inset-0 z-40 flex justify-end bg-black/25" onClick={() => setCartOpen(false)}>
          <aside className="flex h-full w-full max-w-[420px] flex-col bg-white p-5 shadow-2xl sm:p-6" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-neutral-100 pb-5">
              <div>
                <h3 className="text-xl font-medium text-[#171719]">Carrinho</h3>
                <p className="mt-1 text-sm text-neutral-500">{cartCount} {cartCount === 1 ? 'item' : 'itens'}</p>
              </div>
              <button onClick={() => setCartOpen(false)} className="rounded-full p-2 hover:bg-neutral-100" aria-label="Fechar carrinho"><X size={21} /></button>
            </div>
            <div className="flex-1 overflow-auto py-4">
              {cartItems.length === 0 ? (
                <p className="py-12 text-center text-sm text-neutral-500">Seu carrinho está vazio.</p>
              ) : cartItems.map((item) => (
                <div key={item.id} className="flex items-center gap-3 border-b border-neutral-100 py-4">
                  <div className="h-[76px] w-[76px] shrink-0 rounded-xl bg-[#fafafa]">
                    <img src={item.image} alt={item.alt} className="h-full w-full object-contain mix-blend-multiply" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#171719]">{item.name}</p>
                    <p className="mt-1 text-sm text-neutral-600">{money(item.price)}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <button onClick={() => changeQuantity(item.id, -1)} className="rounded-full border border-neutral-200 p-1" aria-label="Diminuir quantidade"><Minus size={13} /></button>
                      <span className="text-sm tabular-nums">{item.quantity}</span>
                      <button onClick={() => changeQuantity(item.id, 1)} className="rounded-full border border-neutral-200 p-1" aria-label="Aumentar quantidade"><Plus size={13} /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-neutral-100 pt-5">
              <div className="mb-4 flex items-center justify-between text-base">
                <span className="text-neutral-500">Subtotal</span>
                <strong className="font-medium text-[#171719]">{money(total)}</strong>
              </div>
              <button disabled={!cartCount} className="w-full rounded-full bg-[#171719] py-4 text-sm font-medium text-white transition hover:bg-black disabled:cursor-not-allowed disabled:bg-neutral-300">Finalizar compra</button>
            </div>
          </aside>
        </div>
      )}
    </main>
  )
}

export default App