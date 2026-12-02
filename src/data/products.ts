import img1 from "../assets/image1.jpg";

/**
 * One entry per product page. To add a product:
 * 1. Create the page in `src/routes/<slug>.tsx` (e.g. `src/routes/curler.tsx`).
 * 2. Add an entry here with the same `slug`, plus the copy and image for its card.
 */
export interface ProductCard {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const products: ProductCard[] = [
  {
    slug: "hair-dryer",
    name: "5-in-1 Hair Styler",
    tagline: "One tool. Every look.",
    description:
      "Dry, curl, straighten, smooth and volumize with five interchangeable heads — one device for every way you wear your hair.",
    image: img1,
    imageAlt: "The XeleX 5-in-1 hair styler with its five interchangeable attachments",
  },
];
