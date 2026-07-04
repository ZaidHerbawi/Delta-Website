import { Target, Eye, History, Award } from 'lucide-react'

export default function About() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-royal to-primary-900 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTR2MkgyNHYtMmgxMnoiLz48L2g+PC9nPjwvc3ZnPg==')] opacity-40" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl opacity-0 animate-slide-up [animation-fill-mode:forwards]">
            About Us
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-100 opacity-0 animate-slide-up [animation-fill-mode:forwards] [animation-delay:0.1s]">
            Delta Cement Products Company—quality, reliability, and partnership in every project.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:gap-24">
          {/* History */}
          <div className="grid gap-12 lg:grid-cols-2 items-center opacity-0 animate-slide-up [animation-fill-mode:forwards]">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-primary-royal">
                <History size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Our History</h2>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  Delta Cement Products Company was founded with a simple goal: to supply the construction industry with cement products that meet the highest standards of quality and consistency. Over the years we have grown from a regional supplier to a trusted national partner, investing in modern plants, R&D, and logistics so we can deliver on time, every time.
                </p>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  Our commitment to safety, sustainability, and customer support has earned us long-term relationships with contractors, builders, and government projects alike.
                </p>
              </div>
            </div>
            <div className="relative h-72 overflow-hidden rounded-2xl bg-slate-200 lg:h-80">
              <img
                src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=500&fit=crop"
                alt="Delta Cement history"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm opacity-0 animate-slide-up [animation-fill-mode:forwards] [animation-delay:0.1s]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-royal">
                <Target size={28} />
              </div>
              <h2 className="mt-6 text-xl font-bold text-slate-900">Mission</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                To provide reliable, high-performance cement and concrete products that help our customers build with confidence. We focus on consistent quality, timely delivery, and technical support so every project succeeds.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm opacity-0 animate-slide-up [animation-fill-mode:forwards] [animation-delay:0.15s]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-primary-royal">
                <Eye size={28} />
              </div>
              <h2 className="mt-6 text-xl font-bold text-slate-900">Vision</h2>
              <p className="mt-3 text-slate-600 leading-relaxed">
                To be the preferred cement and concrete solutions partner in our markets—recognized for quality, innovation, and sustainability—while supporting the growth of the construction industry and the communities we serve.
              </p>
            </div>
          </div>

          {/* Values / Why us */}
          <div className="rounded-2xl bg-slate-100 p-8 sm:p-12 opacity-0 animate-slide-up [animation-fill-mode:forwards] [animation-delay:0.2s]">
            <div className="flex items-center gap-3">
              <Award className="text-primary-royal" size={32} />
              <h2 className="text-2xl font-bold text-slate-900">Why Choose Delta</h2>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Strict quality control at every stage',
                'Wide range of cement types and strengths',
                'Reliable delivery and logistics',
                'Technical support and product guidance',
                'Competitive pricing and flexible terms',
                'Commitment to safety and sustainability',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-slate-700">
                  <span className="h-2 w-2 rounded-full bg-primary-royal" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
