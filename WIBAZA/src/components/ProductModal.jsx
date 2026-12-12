import { X } from 'lucide-react'
import { money } from '../utils/money.js'

export function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/25 p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[430px] rounded-[26px] bg-white p-5 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-neutral-600 hover:bg-neutral-100"
          aria-label="Fechar"
        >
          <X size={20} />
        </button>
        <div className="mb-4 flex aspect-square items-center justify-center rounded-2xl bg-[#fafafa]">
          <img
            src={product.image}
            alt={product.alt}
            className="h-full w-full object-contain mix-blend-multiply"
          />
        </div>
        <p className="text-xs font-medium uppercase tracking-[0.08em] text-neutral-400">
          {product.category}
        </p>
        <h3 className="mt-1 text-xl font-medium text-[#171719]">
          {product.name}
        </h3>
        <p className="mt-2 text-lg text-[#171719]">{money(product.price)}</p>
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          className="mt-5 w-full rounded-full bg-[#171719] py-3.5 text-sm font-medium text-white transition hover:bg-black"
        >
          Adicionar ao carrinho
        </button>
      </div>
    </div>
  )
}
