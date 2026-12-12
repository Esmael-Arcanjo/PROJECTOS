import { useState } from 'react'
import { CheckCircle2, X } from 'lucide-react'
import { money } from '../utils/money.js'

const inputClass =
  'w-full rounded-xl border border-neutral-200 bg-white px-3.5 py-3 text-sm text-[#171719] outline-none placeholder:text-neutral-400 focus:border-neutral-500'

export function CheckoutModal({ open, items, total, onClose, onConfirm }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    payment: 'Pix',
    notes: '',
  })
  const [confirmedOrder, setConfirmedOrder] = useState(null)

  if (!open) return null

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function close() {
    setConfirmedOrder(null)
    onClose()
  }

  function submit(event) {
    event.preventDefault()

    const order = {
      id: `WB-${Date.now().toString(36).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      customer: form,
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total,
      status: 'Recebido',
    }

    onConfirm(order)
    setConfirmedOrder(order)

    const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(
      /\D/g,
      '',
    )
    if (whatsappNumber) {
      const lines = [
        `Olá! Quero finalizar o pedido ${order.id} na WIBAZA.`,
        '',
        ...order.items.map(
          (item) =>
            `${item.quantity}x ${item.name} — ${money(item.price * item.quantity)}`,
        ),
        '',
        `Total: ${money(order.total)}`,
        `Nome: ${form.name}`,
        `Telefone: ${form.phone}`,
        `Endereço: ${form.address}`,
        `Pagamento: ${form.payment}`,
        form.notes ? `Observações: ${form.notes}` : '',
      ].filter(Boolean)

      window.open(
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`,
        '_blank',
        'noopener,noreferrer',
      )
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 p-0 sm:items-center sm:p-4"
      onClick={close}
    >
      <section
        className="max-h-[94vh] w-full max-w-[520px] overflow-auto rounded-t-[26px] bg-white p-5 shadow-2xl sm:rounded-[26px] sm:p-6"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Finalizar compra"
      >
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-xl font-semibold text-[#171719]">
            {confirmedOrder ? 'Pedido recebido' : 'Finalizar compra'}
          </h3>
          <button
            type="button"
            onClick={close}
            className="rounded-full p-2 text-neutral-500 hover:bg-neutral-100"
            aria-label="Fechar checkout"
          >
            <X size={20} />
          </button>
        </div>

        {confirmedOrder ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="mx-auto text-emerald-600" size={52} />
            <p className="mt-4 text-base font-medium text-[#171719]">
              Pedido {confirmedOrder.id} registrado neste navegador.
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-neutral-500">
              Total de {money(confirmedOrder.total)}. Você pode consultar o
              pedido em “Meus pedidos” no menu da loja.
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-6 w-full rounded-full bg-[#171719] py-3.5 text-sm font-medium text-white transition hover:bg-black"
            >
              Continuar comprando
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <div className="rounded-2xl bg-neutral-50 p-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-1 text-sm"
                >
                  <span className="min-w-0 truncate text-neutral-600">
                    {item.quantity}x {item.name}
                  </span>
                  <span className="shrink-0 font-medium text-[#171719]">
                    {money(item.price * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="mt-3 flex items-center justify-between border-t border-neutral-200 pt-3">
                <span className="text-sm text-neutral-500">Total</span>
                <strong className="text-base font-semibold text-[#171719]">
                  {money(total)}
                </strong>
              </div>
            </div>

            <input
              required
              value={form.name}
              onChange={(event) => updateField('name', event.target.value)}
              placeholder="Seu nome"
              autoComplete="name"
              className={inputClass}
            />
            <input
              required
              value={form.phone}
              onChange={(event) => updateField('phone', event.target.value)}
              placeholder="WhatsApp / telefone"
              autoComplete="tel"
              inputMode="tel"
              className={inputClass}
            />
            <textarea
              required
              value={form.address}
              onChange={(event) => updateField('address', event.target.value)}
              placeholder="Endereço de entrega"
              autoComplete="street-address"
              rows={2}
              className={`${inputClass} resize-none`}
            />
            <select
              value={form.payment}
              onChange={(event) => updateField('payment', event.target.value)}
              className={inputClass}
              aria-label="Forma de pagamento"
            >
              <option>Pix</option>
              <option>Cartão</option>
              <option>Dinheiro</option>
            </select>
            <textarea
              value={form.notes}
              onChange={(event) => updateField('notes', event.target.value)}
              placeholder="Observações (opcional)"
              rows={2}
              className={`${inputClass} resize-none`}
            />

            <button
              type="submit"
              className="w-full rounded-full bg-[#171719] py-4 text-sm font-medium text-white transition hover:bg-black"
            >
              Confirmar pedido
            </button>
            <p className="text-center text-xs leading-relaxed text-neutral-400">
              Nenhum pagamento é cobrado nesta tela. A loja confirma os
              detalhes com você depois do pedido.
            </p>
          </form>
        )}
      </section>
    </div>
  )
}
