import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CreditCard,
  Hand,
  Layers,
  Mail,
  MessageCircle,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Truck,
  Wind,
} from "lucide-react";
import imgBox from "../assets/image1.jpg";
import imgSet from "../assets/image3.jpg";
import headDry from "../assets/head-dry.jpg";
import headCurl from "../assets/head-curl.jpg";
import headCurl2 from "../assets/head-curl-2.jpg";
import headStraighten from "../assets/head-straighten.jpg";
import headSmooth from "../assets/head-smooth.jpg";
import headVolumize from "../assets/head-volumize.jpg";
import { formatPKR, storeApi, type StoreSettings } from "../lib/api";

export const Route = createFileRoute("/hair-dryer")({
  head: () => ({
    meta: [
      { title: "XeleX 5-in-1 Hair Styler | One Tool, Every Look" },
      {
        name: "description",
        content:
          "Dry, curl, straighten, smooth and volumize with one device and five interchangeable heads. Cash on delivery and online payment across Pakistan, delivered within a week.",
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

const ORDER_PRODUCT_NAME = "Hair Dryer";
const FALLBACK_PRICE = 3999;
const WHATSAPP_DISPLAY = "0370 3926895";
const WHATSAPP_URL = `https://wa.me/923703926895?text=${encodeURIComponent(
  "Hi XeleX, I want to order the 5-in-1 hair styler.",
)}`;
const CONTACT_EMAIL = "xelex@gmail.com";

const heads = [
  {
    name: "Dry",
    text: "A detachable blower dries quickly and leaves hair frizz-free.",
    images: [{ src: headDry, alt: "Detachable blower head for drying" }],
  },
  {
    name: "Curl",
    text: "Two auto-wrap barrels create left and right curls with ease.",
    images: [
      { src: headCurl, alt: "Auto-wrap curl barrel" },
      { src: headCurl2, alt: "Second auto-wrap curl barrel" },
    ],
  },
  {
    name: "Straighten",
    text: "The paddle brush smooths lengths into a sleek, straight finish.",
    images: [{ src: headStraighten, alt: "Paddle brush head for straightening" }],
  },
  {
    name: "Smooth",
    text: "A smoothing brush calms flyaways and adds a natural gloss.",
    images: [{ src: headSmooth, alt: "Close-up of the smoothing brush bristles" }],
    note: "Bristle detail",
  },
  {
    name: "Volumize",
    text: "The round brush lifts at the roots for full-bodied volume.",
    images: [{ src: headVolumize, alt: "Round brush head for volume" }],
  },
];

const inBox = [
  "1 × XeleX 5-in-1 styler handle with power cord",
  "5 × styling attachments — blower, two curl barrels, flat brush, round brush",
  "1 × user manual",
  "Packaging box and tray",
];

const specs = [
  { label: "Product type", value: "5-in-1 hair styler" },
  { label: "Functions", value: "Dryer, straightener, curler, volumizer & styling brush" },
  { label: "Heat settings", value: "Adjustable" },
  { label: "Speed settings", value: "Adjustable" },
  { label: "Power source", value: "Electric (corded)" },
  { label: "Suitable for", value: "Straight, wavy, curly, thick & fine hair" },
  { label: "Colour", value: "As shown in product images" },
];

const features = [
  {
    icon: Layers,
    title: "5-in-1 multi-function styler",
    text: "Hair dryer, hot air brush, straightener, curler and volumizer in one tool.",
  },
  {
    icon: Wind,
    title: "Dry & style together",
    text: "The hot air function dries and styles at the same time, so you save time.",
  },
  {
    icon: SlidersHorizontal,
    title: "Adjustable heat & speed",
    text: "Change the heat and airflow to suit your hair type and the look you want.",
  },
  {
    icon: Sparkles,
    title: "Smooth & voluminous finish",
    text: "Helps smooth the hair while adding volume and improving the overall look.",
  },
  {
    icon: RefreshCw,
    title: "Switch the attachments",
    text: "Swap heads for straight, curly, wavy or voluminous styles in seconds.",
  },
  {
    icon: Hand,
    title: "Easy & comfortable to use",
    text: "An ergonomic design that stays comfortable and easy to handle while you style.",
  },
];

const perfectFor = [
  "Daily styling",
  "Straightening",
  "Curls & waves",
  "Adding volume",
  "Blow-drying & brushing",
  "Parties & events",
  "Home & salon use",
];

const videoPoints = [
  "Dry, curl, straighten, smooth and volumize with one device",
  "Heads click on and off in seconds",
  "Five tools that live in a single drawer",
];

const faqs: { q: string; a: ReactNode; open?: boolean }[] = [
  {
    q: "How do I pay?",
    a: "Cash on delivery and online payment are both available all over Pakistan. Prefer to pay online? Pay by bank transfer at checkout and upload your payment screenshot — we dispatch after the payment is verified.",
  },
  {
    q: "How long does delivery take?",
    a: "Orders are delivered anywhere in Pakistan within a week.",
  },
  {
    q: "What if my parcel arrives broken?",
    a: (
      <>
        If your parcel or the styler arrives broken or damaged, contact us on WhatsApp and we'll
        sort it out. Message us before sending anything back.
      </>
    ),
  },
  {
    q: "How do I track my order?",
    open: true,
    a: (
      <>
        Open the Track order page and enter the order number from your order confirmation.{" "}
        <Link
          to="/track"
          className="font-semibold text-clay underline underline-offset-4 hover:text-ink"
        >
          Open Track order →
        </Link>
      </>
    ),
  },
  {
    q: "What exactly is in the box?",
    a: "The main styler with its power cord, five styling attachments, a user manual and the packaging box with tray.",
  },
  {
    q: "Does it have heat and speed settings?",
    a: "Yes — both heat and speed are adjustable, so you can match the styler to your hair type and the look you're going for.",
  },
];

const filmVideo =
  "https://res.cloudinary.com/j0br798s/video/upload/q_auto/v1795613555/Tired_of_a_cluttered_vanity_and_spending_hours_doing_your_hair_Say_goodbye_to_having_five_separ.mp4";
const filmPoster =
  "https://res.cloudinary.com/j0br798s/video/upload/so_12,q_auto/v1795613555/Tired_of_a_cluttered_vanity_and_spending_hours_doing_your_hair_Say_goodbye_to_having_five_separ.jpg";

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-clay">{children}</p>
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
      <span className="text-base text-ink/70" role="status">
        Loading price…
      </span>
    );
  }

  const saving = settings.actualPrice - settings.sellingPrice;

  return (
    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <span
        className={`font-editorial leading-none tracking-tight text-ink ${
          large ? "text-5xl md:text-6xl" : "text-4xl md:text-5xl"
        }`}
      >
        {formatPKR(settings.sellingPrice)}
      </span>
      {saving > 0 && (
        <>
          <span className="text-lg text-ink/60 line-through">
            {formatPKR(settings.actualPrice)}
          </span>
          <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-clay">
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
      search={{ product: ORDER_PRODUCT_NAME, returnTo: "/hair-dryer" }}
      className={`inline-flex items-center justify-center gap-2 bg-ink px-7 py-4 text-base font-semibold text-paper transition-colors hover:bg-clay ${className}`}
    >
      Order now
      <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
    </Link>
  );
}

function WhatsAppLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90 ${className}`}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      WhatsApp us
    </a>
  );
}

function VideoPlayer() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [nearby, setNearby] = useState(false);
  const [playing, setPlaying] = useState(false);

  // Only attach the video file once the player is close to the viewport.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setNearby(true);
      },
      { rootMargin: "300px" },
    );
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  // Muted autoplay while the player is on screen, unless the viewer paused it.
  useEffect(() => {
    if (!nearby) return;
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !userPaused.current) {
          void video.play().catch(() => undefined);
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [nearby]);

  function toggle() {
    const video = videoRef.current;
    if (!video || !nearby) return;
    if (video.paused) {
      userPaused.current = false;
      void video.play().catch(() => undefined);
    } else {
      userPaused.current = true;
      video.pause();
    }
  }

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto w-full max-w-[340px] overflow-hidden border border-line bg-ink"
    >
      <video
        ref={videoRef}
        className="block aspect-[9/16] w-full object-cover"
        poster={filmPoster}
        width={720}
        height={1280}
        muted
        loop
        playsInline
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        controlsList="nodownload nofullscreen"
        {...(nearby ? { src: filmVideo } : {})}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="XeleX 5-in-1 hair styler product film"
      />
      <button
        type="button"
        onClick={toggle}
        disabled={!nearby}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute bottom-3 left-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-paper/95 text-ink shadow-md transition-transform hover:scale-105 disabled:opacity-60"
      >
        {playing ? (
          <Pause className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
        )}
      </button>
    </div>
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

  const priceLabel = settings
    ? formatPKR(settings.sellingPrice)
    : `Rs ${FALLBACK_PRICE.toLocaleString("en-PK")}`;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <div className="border-b border-line bg-sand">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-5 gap-y-1 px-4 py-2 text-[13px] font-medium uppercase tracking-[0.14em] text-ink/70 sm:px-6">
          <span>Cash on delivery across Pakistan</span>
          <span className="h-1 w-1 rounded-full bg-clay" aria-hidden="true" />
          <span>Delivery within a week</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="font-display text-lg font-extrabold tracking-tight text-ink">
            Xele<span className="text-clay">X</span>
          </Link>
          <nav
            aria-label="Main"
            className="hidden items-center gap-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-ink/70 lg:flex"
          >
            <a href="#heads" className="transition-colors hover:text-ink">
              The heads
            </a>
            <a href="#video" className="transition-colors hover:text-ink">
              Video
            </a>
            <a href="#box" className="transition-colors hover:text-ink">
              What&apos;s inside
            </a>
            <a href="#delivery" className="transition-colors hover:text-ink">
              Delivery &amp; FAQ
            </a>
            <Link to="/track" className="transition-colors hover:text-ink">
              Track order
            </Link>
          </nav>
          <Link
            to="/checkout"
            search={{ product: ORDER_PRODUCT_NAME, returnTo: "/hair-dryer" }}
            className="bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-clay sm:px-5"
          >
            Order now
          </Link>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-[1200px] gap-8 px-4 pt-8 pb-10 sm:px-6 md:grid-cols-[1fr_1.08fr] md:items-center md:gap-10 md:pt-12 md:pb-14">
            <div>
              <SectionLabel>XeleX 5-in-1 hair styler</SectionLabel>
              <h1 className="mt-4 font-editorial text-[clamp(2.5rem,7vw,4.5rem)] leading-[0.95] tracking-[-0.02em] text-ink">
                One tool.
                <br />
                Every <em className="font-normal text-clay">look.</em>
              </h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink/75">
                Dry, curl, straighten, smooth and volumize with five interchangeable heads — one
                device for every way you wear your hair.
              </p>
              <div className="mt-6">
                <Price settings={settings} />
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <OrderLink />
                <a
                  href="#heads"
                  className="inline-flex items-center gap-2 text-base font-medium text-ink underline-offset-4 hover:underline"
                >
                  See what&apos;s inside
                  <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold uppercase tracking-[0.12em] text-ink/70">
                <li>5 interchangeable heads</li>
                <li>Adjustable heat & speed</li>
                <li>COD across Pakistan</li>
              </ul>
            </div>

            <figure>
              <img
                src={imgSet}
                width={1100}
                height={1073}
                alt="XeleX 5-in-1 hair styler with its five interchangeable attachments"
                fetchPriority="high"
                className="w-full border border-line bg-white object-contain"
              />
            </figure>
          </div>
        </section>

        {/* The heads */}
        <section
          id="heads"
          className="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-10 sm:px-6 md:py-14"
        >
          <div className="max-w-2xl">
            <SectionLabel>The heads</SectionLabel>
            <h2 className="mt-3 font-editorial text-4xl leading-[0.95] tracking-tight text-ink md:text-6xl">
              One drawer,
              <br />
              five tools.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/75">
              Swap the head, change the look. Each attachment clicks on in seconds.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6">
            {heads.map((head) => (
              <div key={head.name} className="border-t border-line pt-4">
                <div className="flex aspect-[4/5] items-center justify-center gap-2 border border-line bg-white p-3">
                  {head.images.map((image) => (
                    <img
                      key={image.src}
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                      className={
                        head.images.length > 1
                          ? "max-h-full max-w-[46%] object-contain"
                          : "max-h-full max-w-full object-contain"
                      }
                    />
                  ))}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-ink">{head.name}</h3>
                <p className="mt-1 text-base leading-relaxed text-ink/75">{head.text}</p>
                {head.note && (
                  <p className="mt-1 text-[13px] font-medium uppercase tracking-wide text-ink/70">
                    {head.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Video */}
        <section id="video" className="scroll-mt-20 border-y border-line bg-sand/60">
          <div className="mx-auto grid max-w-[1200px] items-start gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_340px] md:gap-12 md:py-14">
            <div>
              <SectionLabel>Video</SectionLabel>
              <h2 className="mt-3 font-editorial text-4xl leading-[0.95] tracking-tight text-ink md:text-6xl">
                See it in motion.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/75">
                From a cluttered vanity to five looks with one tool — watch the set in action.
              </p>
              <ul className="mt-6 grid max-w-lg gap-3">
                {videoPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-base text-ink/75">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[13px] font-medium uppercase tracking-[0.12em] text-ink/70">
                10-second film · Use the play and pause button
              </p>
            </div>
            <VideoPlayer />
          </div>
        </section>

        {/* Key features */}
        <section
          id="features"
          className="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-10 sm:px-6 md:py-14"
        >
          <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-12">
            <div>
              <SectionLabel>Why it works</SectionLabel>
              <h2 className="mt-3 font-editorial text-4xl leading-[0.95] tracking-tight text-ink md:text-6xl">
                Style your hair
                <br />
                easily at <em className="font-normal text-clay">home.</em>
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink/75">
                Get multiple hair styling functions in one convenient device: hot air drying,
                straightening, curling, volumizing and brushing — no need for several separate
                tools.
              </p>
              <p className="mt-3 max-w-md text-base leading-relaxed text-ink/75">
                Straight, smooth, curly, wavy or voluminous — switch the attachment and change the
                look.
              </p>

              <div className="mt-6">
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-clay">
                  Perfect for
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {perfectFor.map((item) => (
                    <li
                      key={item}
                      className="border border-line bg-white px-3 py-1.5 text-[13px] font-medium text-ink/80"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li key={feature.title} className="border border-line bg-white p-5">
                    <Icon className="h-6 w-6 text-clay" aria-hidden="true" />
                    <h3 className="mt-3 text-lg font-semibold text-ink">{feature.title}</h3>
                    <p className="mt-1 text-base leading-relaxed text-ink/75">{feature.text}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* What's in the box + specs */}
        <section
          id="box"
          className="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-10 sm:px-6 md:py-14"
        >
          <div className="max-w-2xl">
            <SectionLabel>What&apos;s included</SectionLabel>
            <h2 className="mt-3 font-editorial text-4xl leading-[0.95] tracking-tight text-ink md:text-6xl">
              What&apos;s in the box.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/75">
              Everything you need for five different looks, packed as one set.
            </p>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-10">
            <figure>
              <img
                src={imgBox}
                width={554}
                height={554}
                alt="The XeleX 5-in-1 styler and its attachments in the packaging tray"
                loading="lazy"
                decoding="async"
                className="w-full border border-line bg-white object-cover"
              />
              <figcaption className="mt-2 text-[13px] text-ink/70">
                The set exactly as it arrives.
              </figcaption>
            </figure>

            <div>
              <h3 className="text-lg font-semibold text-ink">In the box</h3>
              <ul className="mt-3 grid gap-2.5">
                {inBox.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base text-ink/75">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 text-lg font-semibold text-ink">Specifications</h3>
              <dl className="mt-3 border-y border-line">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 border-t border-line py-3 first:border-t-0"
                  >
                    <dt className="text-base text-ink/70">{spec.label}</dt>
                    <dd className="text-right text-base font-medium text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Delivery, returns, payment, FAQ */}
        <section id="delivery" className="scroll-mt-20 border-y border-line bg-sand/60">
          <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 md:py-14">
            <div className="max-w-2xl">
              <SectionLabel>Delivery &amp; returns</SectionLabel>
              <h2 className="mt-3 font-editorial text-4xl leading-[0.95] tracking-tight text-ink md:text-6xl">
                Order with confidence.
              </h2>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <div className="border border-line bg-paper p-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-ink">
                  <Truck className="h-5 w-5 text-clay" aria-hidden="true" />
                  Delivery
                </h3>
                <ul className="mt-3 grid gap-2.5 text-base text-ink/75">
                  <li>Delivered anywhere in Pakistan, within a week.</li>
                  <li>Cash on delivery and online payment both available.</li>
                  <li>
                    {settings
                      ? `Delivery charge ${formatPKR(settings.shippingCharges)}${
                          settings.freeShippingAbove > 0
                            ? `, free over ${formatPKR(settings.freeShippingAbove)}`
                            : ""
                        }.`
                      : "Delivery charge shown at checkout."}
                  </li>
                </ul>
              </div>

              <div className="border border-line bg-paper p-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-ink">
                  <RotateCcw className="h-5 w-5 text-clay" aria-hidden="true" />
                  Returns
                </h3>
                <ul className="mt-3 grid gap-2.5 text-base text-ink/75">
                  <li>Parcel broken or damaged on arrival? Contact us and we'll put it right.</li>
                  <li>Message us on WhatsApp before sending anything back.</li>
                </ul>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-base font-semibold text-ink underline-offset-4 hover:underline"
                >
                  <MessageCircle className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="border border-line bg-paper p-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-ink">
                  <CreditCard className="h-5 w-5 text-clay" aria-hidden="true" />
                  Payment
                </h3>
                <ul className="mt-3 grid gap-2.5 text-base text-ink/75">
                  <li>Cash on delivery, all over Pakistan.</li>
                  <li>
                    Or pay online by bank transfer at checkout and upload your payment screenshot —
                    we dispatch after verifying the payment.
                  </li>
                  <li>You can also order on WhatsApp.</li>
                </ul>
              </div>
            </div>

            <h3 className="mt-10 text-xl font-semibold text-ink">Questions</h3>
            <div className="mt-4 grid max-w-3xl gap-3">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  open={faq.open}
                  className="group border border-line bg-paper px-4 py-3"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-clay transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="mt-2 text-base leading-relaxed text-ink/75">{faq.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final order section */}
        <section
          id="order"
          className="mx-auto max-w-[1200px] scroll-mt-20 px-4 py-10 sm:px-6 md:py-14"
        >
          <div className="grid gap-6 border border-line bg-sand/70 p-6 md:grid-cols-[1fr_auto] md:items-center md:gap-10 md:p-10">
            <div>
              <SectionLabel>Order</SectionLabel>
              <h2 className="mt-3 font-editorial text-4xl leading-[0.95] tracking-tight text-ink md:text-6xl">
                Make it yours.
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-ink/75">
                The complete 5-in-1 set, delivered anywhere in Pakistan within a week. Cash on
                delivery or pay online at checkout.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <WhatsAppLink />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center justify-center gap-2 border border-ink px-5 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  Email us
                </a>
              </div>
            </div>

            <div className="md:text-right">
              <Price settings={settings} large />
              <OrderLink className="mt-5 w-full md:w-auto" />
              <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.12em] text-ink/70">
                Cash on delivery & online payment across Pakistan
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-24 text-paper sm:pb-0">
        <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 md:py-16">
          <div className="grid gap-10 md:grid-cols-3">
            <div className="md:pr-8">
              <Link
                to="/"
                className="font-display text-2xl font-extrabold tracking-tight text-paper"
              >
                Xele<span className="text-clay">X</span>
              </Link>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-paper/75">
                One 5-in-1 hair styler for drying, curling, straightening, smoothing and volume —
                delivered anywhere in Pakistan.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp us
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 border border-paper/40 px-5 py-3 text-base font-semibold text-paper transition-colors hover:bg-paper hover:text-ink"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  Email us
                </a>
              </div>
            </div>

            <nav aria-label="Footer">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-clay">
                Explore
              </h2>
              <ul className="mt-4 grid gap-3 text-base text-paper/75">
                <li>
                  <a href="#heads" className="transition-colors hover:text-paper">
                    The five heads
                  </a>
                </li>
                <li>
                  <a href="#features" className="transition-colors hover:text-paper">
                    Why it works
                  </a>
                </li>
                <li>
                  <a href="#box" className="transition-colors hover:text-paper">
                    What's in the box
                  </a>
                </li>
                <li>
                  <a href="#delivery" className="transition-colors hover:text-paper">
                    Delivery, returns and FAQ
                  </a>
                </li>
                <li>
                  <Link
                    to="/checkout"
                    search={{ product: ORDER_PRODUCT_NAME, returnTo: "/hair-dryer" }}
                    className="transition-colors hover:text-paper"
                  >
                    Order now
                  </Link>
                </li>
                <li>
                  <Link to="/track" className="transition-colors hover:text-paper">
                    Track your order
                  </Link>
                </li>
              </ul>
            </nav>

            <div>
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-clay">
                Contact
              </h2>
              <ul className="mt-4 grid gap-3 text-base text-paper/75">
                <li className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 shrink-0 text-[#25D366]" aria-hidden="true" />
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-paper"
                  >
                    WhatsApp {WHATSAPP_DISPLAY}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                  <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-paper">
                    {CONTACT_EMAIL}
                  </a>
                </li>
              </ul>

              <h2 className="mt-7 text-[13px] font-semibold uppercase tracking-[0.18em] text-clay">
                Payment and delivery
              </h2>
              <ul className="mt-4 grid gap-3 text-base text-paper/75">
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                  Cash on delivery across Pakistan
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                  Online payment by bank transfer
                </li>
                <li className="flex items-start gap-2">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-clay" aria-hidden="true" />
                  Delivery within a week
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-paper/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-paper/70">
              © {new Date().getFullYear()} XeleX. All rights reserved.
            </p>
            <p className="text-[13px] text-paper/70">
              Cash on delivery and online payment across Pakistan
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp floating button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with XeleX on WhatsApp"
        className="fixed bottom-24 right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 sm:bottom-6 sm:right-6 sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3.5 sm:text-base sm:font-semibold"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Sticky order bar (mobile) */}
      <div
        className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper/95 backdrop-blur-sm sm:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-medium uppercase tracking-wide text-ink/70">
              XeleX 5-in-1 styler
            </p>
            <p className="font-editorial text-2xl leading-tight text-ink">{priceLabel}</p>
          </div>
          <Link
            to="/checkout"
            search={{ product: ORDER_PRODUCT_NAME, returnTo: "/hair-dryer" }}
            className="shrink-0 bg-ink px-6 py-3.5 text-base font-semibold text-paper transition-colors hover:bg-clay"
          >
            Order now
          </Link>
        </div>
      </div>
    </div>
  );
}
