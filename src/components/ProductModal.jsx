import { useEffect } from 'react'
import { X, Check } from 'lucide-react'

export default function ProductModal({ product, onClose }) {
  useEffect(() => {
    const handleEscape = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!product) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl animate-slide-up">
        <div className="sticky top-0 z-10 flex justify-end border-b border-slate-200 bg-white p-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>
        <div className="p-6">
          <div className="aspect-video overflow-hidden rounded-xl bg-slate-100">
            <img
              src={product.image}
              alt={product.title}
              className="h-full w-full object-cover"
            />
          </div>
          <h2 id="modal-title" className="mt-4 text-2xl font-bold text-slate-900">
            {product.title}
          </h2>
          <p className="mt-2 text-slate-600">{product.description}</p>
          <p className="mt-4 text-2xl font-bold text-primary-royal">
            ${product.price} <span className="text-base font-normal text-slate-500">{product.currency} / unit</span>
          </p>
          <h3 className="mt-6 text-sm font-semibold uppercase tracking-wider text-slate-500">
            Specifications / Details
          </h3>
          <ul className="mt-3 space-y-2">
            {product.specifications.map((spec, i) => (
              <li key={i} className="flex items-start gap-2 text-slate-700">
                <Check size={18} className="mt-0.5 shrink-0 text-primary-600" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
