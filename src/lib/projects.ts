export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  solutionSlug: string;
  status: "Client Project" | "Demo Project";
  /** internal route to the actual running demo — real and clickable, not a screenshot */
  liveHref: string;
  /** real screenshots of different live pages within the demo — width/height are the real intrinsic pixel dimensions, used for masonry layout so tiles aren't cropped */
  gallery: {
    label: string;
    image: string;
    href: string;
    width: number;
    height: number;
  }[];
  /** the actual user flow through the built modules, in order */
  journey?: string[];
};

// TODO: replace with real delivered projects (image, live URL, one-line result).
// status must stay honest: "Client Project" only for paid, delivered work —
// everything else is "Demo Project". Never relabel a demo as a client project.
export const PROJECTS: Project[] = [
  {
    slug: "ecommerce-demo",
    name: "Fashion E-commerce",
    category: "E-commerce",
    description:
      "Fashion ও product business-এর জন্য অনলাইন শপ — product, cart, checkout, admin dashboard।",
    image: "/ecommerce.webp",
    solutionSlug: "ecommerce",
    status: "Demo Project",
    liveHref: "/ecommerce",
    gallery: [
      {
        label: "Storefront",
        image: "/ecommerce.webp",
        href: "/ecommerce",
        width: 1920,
        height: 3285,
      },
      {
        label: "Product Page",
        image: "/ecommerce-product.webp",
        href: "/ecommerce/product/mustard-embroidered-salwar-kameez",
        width: 1440,
        height: 900,
      },
    ],
    journey: [
      "Browse Products",
      "View Product Details",
      "Add to Cart",
      "Checkout",
      "Order Management",
    ],
  },
];

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug);
}
