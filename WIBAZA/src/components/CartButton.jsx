import { ShoppingCart } from 'lucide-react'

export function CartButton({ count, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="fixed right-5 top-5 z-30 flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#171719] text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-transform hover:scale-105 sm:right-7 sm:top-5 sm:h-[56px] sm:w-[56px] lg:right-7 lg:top-4"
      aria-label="Abrir carrinho"
    >
      <ShoppingCart size={25} strokeWidth={1.8} />
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-[23px] min-w-[23px] items-center justify-center rounded-full bg-[#f28b22] px-1 text-[11px] font-medium text-white">
          {count}
        </span>
      )}
    </button>
  )
}
