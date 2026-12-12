import { Eye, Heart, Plus } from 'lucide-react'
import { money } from '../utils/money.js'

export function ProductCard({
  product,
  isFavorite,
  onSelect,
  onAddToCart,
  onToggleFavorite,
}) {
  return (
    <article className="product-card group flex h-full min-w-0 flex-col bg-transparent p-1 shadow-none sm:p-2">
      <button
        type="button"
        className="product-image relative !block !h-[clamp(180px,22vw,280px)] !min-h-[180px] !w-full !shrink-0 !aspect-auto overflow-hidden bg-transparent"
        onClick={() => onSelect(product)}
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
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-400">
            {product.category}
          </p>
          <h2 className="truncate text-[15px] font-normal leading-tight tracking-[-0.025em] text-[#171719] sm:text-[17px] lg:text-[19px]">
            {product.name}
          </h2>
        </div>
        <div className="mt-2.5 flex items-center justify-between gap-2 sm:mt-3">
          <span className="whitespace-nowrap text-[14px] font-normal tracking-[-0.02em] text-[#202024] sm:text-[16px] lg:text-[18px]">
            {money(product.price)}
          </span>
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={() => onToggleFavorite(product.id)}
              className="icon-action"
              aria-label={
                isFavorite
                  ? `Remover ${product.name} dos favoritos`
                  : `Favoritar ${product.name}`
              }
              aria-pressed={isFavorite}
            >
              <Heart
                size={20}
                strokeWidth={1.8}
                fill={isFavorite ? '#f28b22' : 'none'}
                color={isFavorite ? '#f28b22' : 'currentColor'}
              />
            </button>
            <button
              type="button"
              onClick={() => onSelect(product)}
              className="icon-action"
              aria-label={`Detalhes de ${product.name}`}
            >
              <Eye size={21} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="icon-action"
              aria-label={`Adicionar ${product.name} ao carrinho`}
            >
              <Plus size={24} strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
