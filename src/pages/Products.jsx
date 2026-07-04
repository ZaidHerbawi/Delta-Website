import { useState, useEffect } from 'react'
import { products } from '../data/products'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null)

  // Open modal from hash e.g. /products#product-1
  useEffect(() => {
    const hash = window.location.hash
    const match = hash && hash.match(/^#product-(.+)$/)
    if (match) {
      const product = products.find((p) => p.id === match[1])
      if (product) setSelectedProduct(product)
    }
  }, [])

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center opacity-0 animate-slide-up [animation-fill-mode:forwards]">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Our Products
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            High-quality cement and concrete products for every construction need. Click “View Details” for specifications and pricing.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <div
              key={product.id}
              id={`product-${product.id}`}
              className="opacity-0 animate-slide-up [animation-fill-mode:forwards] scroll-mt-24"
              style={{ animationDelay: `${0.05 * (i % 6)}s` }}
            >
              <ProductCard product={product} onViewDetails={setSelectedProduct} />
            </div>
          ))}
        </div>
      </section>

      {selectedProduct && (
        <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
      )}
    </>
  )
}
