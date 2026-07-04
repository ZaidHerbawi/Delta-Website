import { Package } from 'lucide-react'

export default function ProductCard({ product, onViewDetails }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-primary-200 hover:shadow-md">
      <div className="aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover transition group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-slate-900">{product.title}</h3>
        <p className="mt-1 flex-1 text-sm text-slate-600 line-clamp-2">{product.description}</p>
        <p className="mt-3 text-xl font-bold text-primary-royal">
          ${product.price}
          <span className="text-sm font-normal text-slate-500"> {product.currency} / unit</span>
        </p>
        <button
          type="button"
          onClick={() => onViewDetails(product)}
          className="mt-4 inline-flex items-center justify-center gap-2 rounded-lg bg-primary-royal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-800"
        >
          <Package size={18} />
          View Details
        </button>
      </div>
    </article>
  )
}
