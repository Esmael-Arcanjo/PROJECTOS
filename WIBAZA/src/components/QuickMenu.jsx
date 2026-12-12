import { Grip, X } from 'lucide-react'
import { menuItems } from '../data/menuItems.js'

export function QuickMenu({ open, onToggle, onSelect }) {
  return (
    <div className="fixed bottom-6 right-5 z-30 sm:bottom-7 sm:right-7">
      {open && (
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
                  onClick={() => onSelect(item)}
                  className="flex min-h-[76px] flex-col items-center justify-center gap-2 rounded-2xl px-2 py-2 text-center transition hover:bg-white/10 active:bg-white/15"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-[13px] bg-white/10 text-white">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="text-xs leading-tight text-white/90">
                    {item.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={onToggle}
        className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white text-[#171719] shadow-[0_7px_25px_rgba(0,0,0,0.10)] transition-transform hover:scale-105 sm:h-[56px] sm:w-[56px]"
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
      >
        {open ? <X size={22} /> : <Grip size={23} strokeWidth={2.5} />}
      </button>
    </div>
  )
}
