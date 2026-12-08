import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { products } from "../data/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "XeleX | Hair Styling Tools" },
      {
        name: "description",
        content: "Explore the XeleX collection — one tool for every way you wear your hair.",
      },
      { property: "og:title", content: "XeleX | Hair Styling Tools" },
      {
        property: "og:description",
        content: "Explore the XeleX collection — one tool for every way you wear your hair.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="border-b border-line bg-sand">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-5 gap-y-1 px-6 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ink/60 sm:text-[11px]">
          <span>Cash on delivery across Pakistan</span>
          <span className="h-1 w-1 rounded-full bg-clay" aria-hidden="true" />
          <span>Delivery across Pakistan</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <Link to="/" className="font-display text-lg font-extrabold tracking-tight text-ink">
            Xele<span className="text-clay">X</span>
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-5 text-sm text-ink/65 sm:flex">
            <Link to="/" className="transition-colors hover:text-ink">
              Collection
            </Link>
            <Link to="/track" className="transition-colors hover:text-ink">
              Track order
            </Link>
          </nav>
          <Link to="/checkout" className="border-b border-ink pb-0.5 text-sm font-medium text-ink">
            Order now
          </Link>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-[1200px] px-6 pt-16 pb-14 md:pt-24 md:pb-16">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
            <span>01</span>
            <span className="h-px w-8 bg-clay" aria-hidden="true" />
            <span>The collection</span>
          </p>
          <div className="mt-7 flex flex-wrap items-end justify-between gap-8">
            <h1 className="font-editorial text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.9] tracking-[-0.03em] text-ink">
              Made for
              <br />
              every <em className="font-normal text-clay">day.</em>
            </h1>
            <p className="max-w-sm text-sm leading-relaxed text-ink/60">
              A small collection of considered hair tools. Choose a product to see its heads,
              details and film.
            </p>
          </div>
        </section>

        <section aria-label="Products" className="border-t border-line">
          <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20">
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product, index) => (
                <a key={product.slug} href={`/${product.slug}`} className="group block">
                  <div className="border border-line bg-sand p-6">
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="mx-auto h-[280px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5 border-t border-line pt-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-[11px] tracking-[0.16em] text-clay">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-ink/45">
                        XeleX
                      </span>
                    </div>
                    <h2 className="mt-4 text-xl font-medium text-ink transition-colors group-hover:text-clay">
                      {product.name}
                    </h2>
                    <p className="mt-1 text-sm italic text-ink/60">{product.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-ink/60">
                      {product.description}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink">
                      View product
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-sand/60">
          <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6 px-6 py-12">
            <div>
              <h2 className="font-editorial text-2xl leading-tight tracking-tight text-ink md:text-3xl">
                Not sure which one?
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/60">
                Order with cash on delivery anywhere in Pakistan, or pay online at checkout.
              </p>
            </div>
            <Link
              to="/checkout"
              className="inline-flex items-center justify-center gap-3 bg-ink px-7 py-4 text-sm font-semibold tracking-wide text-paper transition-colors hover:bg-clay"
            >
              Order now
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-5 px-6 py-8">
          <Link to="/" className="font-display text-base font-extrabold tracking-tight text-ink">
            Xele<span className="text-clay">X</span>
          </Link>
          <nav aria-label="Footer" className="flex gap-6 text-xs text-ink/60">
            <Link to="/" className="hover:text-ink">
              Collection
            </Link>
            <Link to="/track" className="hover:text-ink">
              Track order
            </Link>
          </nav>
          <p className="text-xs text-ink/45">© {new Date().getFullYear()} XeleX</p>
        </div>
      </footer>
    </div>
  );
}
