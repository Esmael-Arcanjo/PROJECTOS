import { X } from 'lucide-react'
import { money } from '../utils/money.js'

export function MenuSectionModal({
  item,
  categories,
  orders,
  onClose,
  onSelectCategory,
}) {
  if (!item) return null

  const Icon = item.icon

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4"
      onClick={onClose}
    >
      <section
        className="w-full max-w-[420px] rounded-[25px] bg-white p-5 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-[#171719]">
              <Icon size={21} />
            </span>
            <h3 className="text-lg font-semibold text-[#171719]">
              {item.label}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100"
            aria-label="Fechar seção"
          >
            <X size={20} />
          </button>
        </div>

        <p className="text-sm leading-relaxed text-neutral-600">
          {item.description}
        </p>

        {item.label === 'Meus pedidos' ? (
          orders.length > 0 ? (
            <div className="mt-5 space-y-2">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-2xl bg-neutral-50 p-4 text-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <strong className="font-medium text-[#171719]">
                      {order.id}
                    </strong>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                      {order.status}
                    </span>
                  </div>
                  <p className="mt-2 text-neutral-500">
                    {order.items.reduce(
                      (sum, orderItem) => sum + orderItem.quantity,
                      0,
                    )}{' '}
                    itens · {money(order.total)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl bg-neutral-50 p-4 text-sm text-neutral-500">
              Você ainda não fez nenhum pedido neste navegador.
            </div>
          )
        ) : item.label === 'Categorias' ? (
          <div className="mt-5 grid grid-cols-2 gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                className="rounded-xl bg-neutral-100 px-3 py-3 text-left text-sm text-[#202024] transition hover:bg-neutral-200"
              >
                {category}
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-5 rounded-2xl bg-neutral-50 p-4 text-sm text-neutral-500">
            Esta área está pronta para receber os recursos de{' '}
            {item.label.toLowerCase()} quando as páginas e os dados da loja
            forem conectados.
          </div>
        )}
      </section>
    </div>
  )
}
