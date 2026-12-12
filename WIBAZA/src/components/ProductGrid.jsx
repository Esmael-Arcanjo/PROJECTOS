import { ProductCard } from './ProductCard.jsx'

export function ProductGrid({
  products,
  favorites,
  searchQuery,
  onSelect,
  onAddToCart,
  onToggleFavorite,
}) {
  return (
    <>
      <section className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isFavorite={favorites.includes(product.id)}
            onSelect={onSelect}
            onAddToCart={onAddToCart}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </section>

      {products.length === 0 && (
        <p className="py-16 text-center text-sm text-neutral-500">
          Nenhum produto encontrado para “{searchQuery}”.
        </p>
      )}
    </>
  )
}
