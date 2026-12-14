import type { Product, StoreTheme } from "@/types/theme"
import { DEFAULT_SECTION_ORDER } from "@/types/theme"

export const products: Product[] = [
  {
    id: "prod-tshirt",
    name: "Essential Cotton Tee",
    category: "Apparel",
    price: 32,
    image: "/Images/tshirt.jpg",
    description:
      "A breathable everyday tee with a clean silhouette and soft-hand cotton finish.",
    featured: true,
  },
  {
    id: "prod-sneakers",
    name: "Urban Knit Sneakers",
    category: "Footwear",
    price: 89,
    image: "/Images/sneakers.jpg",
    description:
      "Lightweight knit sneakers designed for all-day comfort and effortless street style.",
    featured: true,
  },
  {
    id: "prod-watch",
    name: "Minimal Steel Watch",
    category: "Accessories",
    price: 129,
    image: "/Images/watch.jpg",
    description:
      "A refined steel timepiece with a minimalist dial that elevates any daily look.",
    featured: true,
  },
  {
    id: "prod-backpack",
    name: "Heritage Canvas Backpack",
    category: "Bags",
    price: 74,
    image: "/Images/backpack.jpg",
    description:
      "Durable canvas storage with smart compartments for work, travel, and weekends.",
    featured: false,
  },
  {
    id: "prod-handbag",
    name: "Structured Leather Handbag",
    category: "Bags",
    price: 118,
    image: "/Images/handbag.jpg",
    description:
      "A polished leather handbag with structured lines and room for daily essentials.",
    featured: true,
  },
  {
    id: "prod-sunglasses",
    name: "Avenue Acetate Sunglasses",
    category: "Accessories",
    price: 58,
    image: "/Images/sunglasses.jpg",
    description:
      "Classic acetate frames with UV protection and a confident, modern profile.",
    featured: false,
  },
  {
    id: "prod-sports-shoes",
    name: "Performance Sport Trainers",
    category: "Footwear",
    price: 96,
    image: "/Images/sports-shoes.jpg",
    description:
      "Responsive trainers built for movement, with breathable mesh and supportive cushioning.",
    featured: false,
  },
  {
    id: "prod-perfume",
    name: "Signature Eau de Parfum",
    category: "Fragrance",
    price: 68,
    image: "/Images/perfume.jpg",
    description:
      "A warm, balanced fragrance with notes of citrus, cedar, and soft amber.",
    featured: false,
  },
]

export const initialStoreTheme: StoreTheme = {
  general: {
    storeName: "LumaForge",
    primaryColor: "#1F2937",
    secondaryColor: "#C2410C",
    fontFamily: "Geist",
  },
  header: {
    logoUrl: "",
    navigation: [
      { id: "nav-shop", label: "Shop", href: "/shop" },
      { id: "nav-collections", label: "Collections", href: "/collections" },
      { id: "nav-about", label: "About", href: "/about" },
      { id: "nav-contact", label: "Contact", href: "/contact" },
    ],
    announcementBar: {
      enabled: true,
      text: "Free shipping on orders over $75",
    },
  },
  hero: {
    heading: "Elevate your everyday essentials.",
    subheading:
      "A curated storefront experience designed to feel refined, modern, and unmistakably yours.",
    backgroundImage: "/Images/hero-banner.jpg",
    buttonText: "Shop the collection",
    buttonUrl: "/collections/new",
    enabled: true,
  },
  featuredProducts: {
    sectionHeading: "Featured products",
    selectedProductIds: [
      "prod-tshirt",
      "prod-sneakers",
      "prod-watch",
      "prod-handbag",
    ],
    displayCount: 4,
    enabled: true,
  },
  footer: {
    description:
      "A modern storefront template built for brands that value clarity, quality, and craft.",
    socialLinks: [
      {
        id: "social-instagram",
        platform: "Instagram",
        url: "https://instagram.com/lumaforge",
      },
      { id: "social-x", platform: "X", url: "https://x.com/lumaforge" },
      {
        id: "social-facebook",
        platform: "Facebook",
        url: "https://facebook.com/lumaforge",
      },
    ],
    copyrightText: "© 2026 LumaForge. All rights reserved.",
  },
  sectionOrder: DEFAULT_SECTION_ORDER,
}
