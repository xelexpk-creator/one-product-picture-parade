import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import img1 from "../assets/image1.jpg";
import img2 from "../assets/image2.jpg";
import img3 from "../assets/image3.jpg";
import { formatPKR, storeApi, type StoreSettings } from "../lib/api";

export const Route = createFileRoute("/hair-dryer")({
  head: () => ({
    meta: [
      { title: "XeleX 5-in-1 Hair Styler | One Tool, Every Look" },
      {
        name: "description",
        content:
          "Dry, curl, straighten, smooth and volumize with one device and five interchangeable heads.",
      },
      { property: "og:title", content: "XeleX 5-in-1 Hair Styler" },
      {
        property: "og:description",
        content: "Five interchangeable heads. One device. Salon styling at home.",
      },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/hair-dryer" }],
  }),
  component: Index,
});

const heads = [
  { name: "Dry", text: "A detachable blower dries quickly and leaves hair frizz-free." },
  { name: "Curl", text: "Two auto-wrap barrels create left and right curls with ease." },
  { name: "Straighten", text: "The paddle brush smooths lengths into a sleek, straight finish." },
  { name: "Smooth", text: "A smoothing brush calms flyaways and adds a natural gloss." },
  { name: "Volumize", text: "The round brush lifts at the roots for full-bodied volume." },
];

const details = [
  { title: "Multiple heat settings", text: "Choose a temperature that suits your hair type." },
  { title: "Premium materials", text: "A considered finish, built for everyday use." },
  { title: "Click-on heads", text: "Swap attachments in seconds with the unlock button." },
];

const filmVideo =
  "https://res.cloudinary.com/j0br798s/video/upload/q_auto/v1795613555/Tired_of_a_cluttered_vanity_and_spending_hours_doing_your_hair_Say_goodbye_to_having_five_separ.mp4";
const filmPoster =
  "https://res.cloudinary.com/j0br798s/video/upload/so_1/v1795613555/Tired_of_a_cluttered_vanity_and_spending_hours_doing_your_hair_Say_goodbye_to_having_five_separ.jpg";

// Sent to checkout and shown on admin orders. Change this when copying the page for another product.
const ORDER_PRODUCT_NAME = "Hair Dryer";

function SectionLabel({ number, children }: { number: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-clay">
      <span>{number}</span>
      <span className="h-px w-8 bg-clay" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

function Price({
  settings,
  large = false,
}: {
  settings?: StoreSettings | undefined;
  large?: boolean;
}) {
  if (!settings) {
    return (
      <span className="text-sm text-ink/50" role="status">
        Loading price…
      </span>
    );
  }

  const saving = settings.actualPrice - settings.sellingPrice;

  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <span
        className={`font-editorial leading-none tracking-tight text-ink ${
          large ? "text-6xl md:text-7xl" : "text-5xl"
        }`}
      >
        {formatPKR(settings.sellingPrice)}
      </span>
      {saving > 0 && (
        <>
          <span className="text-lg text-ink/35 line-through">
            {formatPKR(settings.actualPrice)}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-clay">
            Save {formatPKR(saving)}
          </span>
        </>
      )}
    </div>
  );
}

function OrderLink({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/checkout"
      search={{ product: ORDER_PRODUCT_NAME }}
      className={`inline-flex items-center justify-center gap-3 bg-ink px-7 py-4 text-sm font-semibold tracking-wide text-paper transition-colors hover:bg-clay ${className}`}
    >
      Order now
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

function FilmPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Browsers only allow autoplay when the media is muted.
    video.muted = true;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="mx-auto w-full max-w-[340px]">
      <video
        ref={videoRef}
        src={filmVideo}
        poster={filmPoster}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload nofullscreen"
        className="pointer-events-none aspect-[9/16] w-full border border-line bg-ink object-contain"
        aria-label="XeleX 5-in-1 hair styler product film"
      />
      <figcaption className="mt-3 text-[10px] uppercase tracking-[0.14em] text-ink/45 sm:text-[11px]">
        Fig. 04 — The styler in action
      </figcaption>
    </figure>
  );
}

function Index() {
  const [settings, setSettings] = useState<StoreSettings>();

  useEffect(() => {
    storeApi
      .getSettings()
      .then(setSettings)
      .catch((error: unknown) => {
        console.error("Could not load store settings", error);
      });
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="border-b border-line bg-sand">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-5 gap-y-1 px-6 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-ink/60 sm:text-[11px]">
          <span>Cash on delivery in Karachi</span>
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
            <a href="#heads" className="transition-colors hover:text-ink">
              The heads
            </a>
            <a href="#details" className="transition-colors hover:text-ink">
              Details
            </a>
            <a href="#gallery" className="transition-colors hover:text-ink">
              Gallery
            </a>
            <a href="#film" className="transition-colors hover:text-ink">
              Film
            </a>
            <Link to="/track" className="transition-colors hover:text-ink">
              Track order
            </Link>
          </nav>
          <a href="#order" className="border-b border-ink pb-0.5 text-sm font-medium text-ink">
            Order now
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-[1200px] items-end gap-14 px-6 py-16 md:grid-cols-[1.05fr_0.95fr] md:py-24">
            <div>
              <SectionLabel number="00">The 5-in-1 styler</SectionLabel>
              <h1 className="mt-7 font-editorial text-[clamp(3rem,8.5vw,7rem)] leading-[0.9] tracking-[-0.03em] text-ink">
                One tool.
                <br />
                Every <em className="font-normal text-clay">look.</em>
              </h1>
              <p className="mt-8 max-w-md text-base leading-relaxed text-ink/65">
                Dry, curl, straighten, smooth and volumize with five interchangeable heads — one
                device for every way you wear your hair.
              </p>
              <div className="mt-9">
                <Price settings={settings} />
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <OrderLink />
                <a
                  href="#heads"
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink"
                >
                  See what&apos;s inside
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
              <p className="mt-10 text-[11px] uppercase tracking-[0.14em] text-ink/45">
                Five heads · Click-on attachments · Multiple heat settings
              </p>
            </div>

            <figure>
              <div className="border border-line bg-sand p-5 sm:p-10">
                <img
                  src={img1}
                  alt="XeleX 5-in-1 hair styler with its five interchangeable attachments"
                  className="mx-auto h-[360px] w-full object-contain sm:h-[520px]"
                />
              </div>
              <figcaption className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-ink/45 sm:text-[11px]">
                <span>Fig. 01 — The complete set</span>
                <span>XeleX</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* The heads */}
        <section id="heads" className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <SectionLabel number="01">The heads</SectionLabel>
              <h2 className="mt-5 font-editorial text-4xl leading-[0.95] tracking-tight text-ink md:text-7xl">
                One drawer,
                <br />
                five tools.
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-ink/60">
              Swap the head, change the look. Each attachment clicks on in seconds.
            </p>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-5">
            {heads.map((head, index) => (
              <div key={head.name} className="border-t border-line pt-5 lg:first:border-t-clay">
                <span className="text-[11px] tracking-[0.16em] text-clay">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-xl font-medium text-ink">{head.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{head.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Details */}
        <section id="details" className="border-y border-line bg-sand/60">
          <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 py-20 md:grid-cols-2 md:py-28">
            <figure>
              <div className="border border-line bg-paper p-4 sm:p-6">
                <img
                  src={img2}
                  alt="Close-up of the styler showing its detachable blower and controls"
                  className="h-[300px] w-full object-contain sm:h-[460px]"
                />
              </div>
              <figcaption className="mt-3 text-[10px] uppercase tracking-[0.14em] text-ink/45 sm:text-[11px]">
                Fig. 02 — Designed for daily use
              </figcaption>
            </figure>
            <div>
              <SectionLabel number="02">The details</SectionLabel>
              <h2 className="mt-5 font-editorial text-4xl leading-[0.95] tracking-tight text-ink md:text-6xl">
                Made for the
                <br />
                everyday routine.
              </h2>
              <div className="mt-10">
                {details.map((detail, index) => (
                  <div key={detail.title} className="flex gap-6 border-t border-line py-5">
                    <span className="pt-1 text-[11px] tracking-[0.16em] text-clay">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-ink">{detail.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink/60">{detail.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
          <SectionLabel number="03">The set</SectionLabel>
          <h2 className="mt-5 font-editorial text-4xl leading-[0.95] tracking-tight text-ink md:text-7xl">
            A closer look.
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-12">
            <figure className="md:col-span-7">
              <img
                src={img1}
                alt="The complete styler set in its packaging"
                className="h-[300px] w-full border border-line bg-sand object-cover sm:h-[420px] md:h-[520px]"
              />
              <figcaption className="mt-3 text-[10px] uppercase tracking-[0.14em] text-ink/45 sm:text-[11px]">
                01 — Everything in the box
              </figcaption>
            </figure>
            <div className="grid gap-5 md:col-span-5">
              <figure>
                <img
                  src={img3}
                  alt="The styler alongside its interchangeable heads"
                  className="h-[170px] w-full border border-line bg-sand object-contain p-6 sm:h-[210px] md:h-[250px]"
                />
                <figcaption className="mt-3 text-[10px] uppercase tracking-[0.14em] text-ink/45 sm:text-[11px]">
                  02 — Interchangeable heads
                </figcaption>
              </figure>
              <figure>
                <img
                  src={img2}
                  alt="Feature breakdown of the hair styler"
                  className="h-[170px] w-full border border-line bg-sand object-cover sm:h-[210px] md:h-[250px]"
                />
                <figcaption className="mt-3 text-[10px] uppercase tracking-[0.14em] text-ink/45 sm:text-[11px]">
                  03 — Every detail considered
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Film */}
        <section id="film" className="border-t border-line bg-sand/60">
          <div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 py-20 md:grid-cols-[1fr_auto] md:py-28">
            <div>
              <SectionLabel number="04">The film</SectionLabel>
              <h2 className="mt-5 font-editorial text-4xl leading-[0.95] tracking-tight text-ink md:text-7xl">
                See it in motion.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/60">
                From a cluttered vanity to five looks with one tool — watch the set in action.
              </p>
              <p className="mt-10 text-[11px] uppercase tracking-[0.14em] text-ink/45">
                Silent film · Plays as you scroll
              </p>
            </div>
            <FilmPlayer />
          </div>
        </section>

        {/* Order */}
        <section id="order" className="border-t border-line">
          <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-20 md:grid-cols-[1fr_auto] md:items-end md:py-28">
            <div>
              <SectionLabel number="05">Order</SectionLabel>
              <h2 className="mt-5 font-editorial text-4xl leading-[0.95] tracking-tight text-ink md:text-7xl">
                Make it yours.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/60">
                The complete 5-in-1 set, delivered across Pakistan. Cash on delivery available in
                Karachi.
              </p>
            </div>
            <div className="md:text-right">
              <Price settings={settings} large />
              <OrderLink className="mt-7" />
              <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-ink/45">
                Cash on delivery · Bank transfer
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-5 px-6 py-8">
          <Link to="/" className="font-display text-base font-extrabold tracking-tight text-ink">
            Xele<span className="text-clay">X</span>
          </Link>
          <nav aria-label="Footer" className="flex gap-6 text-xs text-ink/60">
            <a href="#order" className="hover:text-ink">
              Order
            </a>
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
