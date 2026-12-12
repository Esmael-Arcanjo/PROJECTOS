import { Minus, Plus, X } from 'lucide-react'
import { money } from '../utils/money.js'

export function CartDrawer({
  open,
  items,
  count,
  total,
  onClose,
  onChangeQuantity,
  onCheckout,
}) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-black/25"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-[420px] flex-col bg-white p-5 shadow-2xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-neutral-100 pb-5">
          <div>
            <h3 className="text-xl font-medium text-[#171719]">Carrinho</h3>
            <p className="mt-1 text-sm text-neutral-500">
              {count} {count === 1 ? 'item' : 'itens'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 hover:bg-neutral-100"
            aria-label="Fechar carrinho"
          >
            <X size={21} />
          </button>
        </div>

        <div className="flex-1 overflow-auto py-4">
          {items.length === 0 ? (
            <p className="py-12 text-center text-sm text-neutral-500">
              Seu carrinho está vazio.
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 border-b border-neutral-100 py-4"
              >
                <div className="h-[76px] w-[76px] shrink-0 rounded-xl bg-[#fafafa]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-[#171719]">
                    {item.name}
                  </p>
                  <p className="mt-1 text-sm text-neutral-600">
                    {money(item.price)}
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(item.id, -1)}
                      className="rounded-full border border-neutral-200 p-1"
                      aria-label="Diminuir quantidade"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="text-sm tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangeQuantity(item.id, 1)}
                      className="rounded-full border border-neutral-200 p-1"
                      aria-label="Aumentar quantidade"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-neutral-100 pt-5">
          <div className="mb-4 flex items-center justify-between text-base">
            <span className="text-neutral-500">Subtotal</span>
            <strong className="font-medium text-[#171719]">
              {money(total)}
            </strong>
          </div>
          <button
            type="button"
            onClick={onCheckout}
            disabled={!count}
            className="w-full rounded-full bg-[#171719] py-4 text-sm font-medium text-white transition hover:bg-black disabled:cursor-not-allowed disabled:bg-neutral-300"
          >
            Finalizar compra
          </button>
        </div>
      </aside>
    </div>
  )
}
