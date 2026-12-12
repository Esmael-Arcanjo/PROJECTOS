import { ProductCard } from './ProductCard.jsx'

export function ProductGrid({ products, searchQuery, onSelect, onAddToCart }) {
  return (
    <>
      <section className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={onSelect}
            onAddToCart={onAddToCart}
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
