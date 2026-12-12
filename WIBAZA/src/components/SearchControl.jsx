import { Search, X } from 'lucide-react'

export function SearchControl({ open, query, onToggle, onQueryChange }) {
  return (
    <div className="fixed left-5 top-5 z-30 flex items-center gap-2 sm:left-7 sm:top-5 lg:left-7 lg:top-4">
      {open && (
        <input
          autoFocus
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Pesquisar produtos..."
          className="h-12 w-[min(55vw,260px)] rounded-full border border-neutral-200 bg-white px-4 text-sm text-[#171719] shadow-[0_8px_24px_rgba(0,0,0,0.10)] outline-none placeholder:text-neutral-400 focus:border-neutral-400"
          aria-label="Pesquisar produtos"
        />
      )}
      <button
        type="button"
        onClick={onToggle}
        className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-white text-[#171719] shadow-[0_8px_24px_rgba(0,0,0,0.10)] transition-transform hover:scale-105"
        aria-label={open ? 'Fechar pesquisa' : 'Pesquisar produtos'}
      >
        {open ? <X size={22} /> : <Search size={23} strokeWidth={1.9} />}
      </button>
    </div>
  )
}
