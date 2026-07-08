import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { featuredProducts } from '../data/products'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-royal via-primary-800 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTR2MkgyNHYtMmgxMnoiLz48L2g+PC9nPjwvc3ZnPg==')] opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl animate-fade-in">
              Built to Last.
              <span className="block text-primary-200">Delta Cement Products</span>
            </h1>
            <p className="mt-6 text-lg text-slate-200 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              Premium cement and concrete solutions for contractors and builders. Quality, consistency, and support—every load.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-base font-semibold text-primary-royal shadow-lg transition hover:bg-slate-100"
              >
                View Products
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center rounded-lg border-2 border-white/60 px-6 py-3 text-base font-semibold text-white transition hover:bg-white/10"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About summary */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" id="about">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="opacity-0 animate-slide-up [animation-fill-mode:forwards]">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              About Delta Cement Products
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              Delta Cement Products has been a trusted name in construction materials for decades. We manufacture and supply a full range of cement and concrete products—from standard Portland cement to specialty and decorative solutions—backed by strict quality control and reliable delivery.
            </p>
            <ul className="mt-6 space-y-3">
              {['Quality-assured products', 'On-time delivery', 'Technical support'].map((item, i) => (
                <li key={item} className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="shrink-0 text-primary-600" size={22} />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-primary-royal hover:text-primary-700 transition"
            >
              Learn our story
              <ArrowRight size={18} />
            </Link>
          </div>
          <div className="relative h-72 overflow-hidden rounded-2xl bg-slate-200 lg:h-80 opacity-0 animate-slide-up [animation-fill-mode:forwards] [animation-delay:0.15s]">
            <img
              src="https://images.unsplash.com/photo-1504309092620-4d0ec726efa4?w=800&h=500&fit=crop"
              alt="Delta Cement facility"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-slate-100 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center opacity-0 animate-slide-up [animation-fill-mode:forwards]">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Featured Products
            </h2>
            <p className="mt-2 text-lg text-slate-600">
              Our most popular cement and concrete solutions.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, i) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md opacity-0 animate-slide-up [animation-fill-mode:forwards]"
                style={{ animationDelay: `${0.1 * (i + 1)}s` }}
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-200">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover transition group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-slate-900">{product.title}</h3>
                  <p className="mt-1 text-slate-600 line-clamp-2">{product.description}</p>
                  <p className="mt-3 text-xl font-bold text-primary-royal">
                    ${product.price}
                    <span className="text-sm font-normal text-slate-500"> / unit</span>
                  </p>
                  <Link
                    to={`/products#product-${product.id}`}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary-royal hover:text-primary-700 transition"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-royal px-6 py-3 font-semibold text-white shadow transition hover:bg-primary-800"
            >
              View All Products
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
