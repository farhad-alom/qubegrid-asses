export interface Product {
  id: string
  name: string
  category: string
  price: number
  image: string
  description: string
  featured: boolean
}

export interface GeneralSettings {
  storeName: string
  primaryColor: string
  secondaryColor: string
  fontFamily: string
}

export interface NavigationItem {
  id: string
  label: string
  href: string
}

export interface HeaderSettings {
  logoUrl: string
  navigation: NavigationItem[]
  announcementBar: {
    enabled: boolean
    text: string
  }
}

export interface HeroSettings {
  heading: string
  subheading: string
  backgroundImage: string
  buttonText: string
  buttonUrl: string
  enabled: boolean
}

export interface FeaturedProductsSettings {
  sectionHeading: string
  selectedProductIds: string[]
  displayCount: number
  enabled: boolean
}

export interface SocialLink {
  id: string
  platform: string
  url: string
}

export interface FooterSettings {
  description: string
  socialLinks: SocialLink[]
  copyrightText: string
}

export type StorefrontSectionId =
  "header" | "hero" | "featuredProducts" | "footer"

export const DEFAULT_SECTION_ORDER: StorefrontSectionId[] = [
  "header",
  "hero",
  "featuredProducts",
  "footer",
]

export interface StoreTheme {
  general: GeneralSettings
  header: HeaderSettings
  hero: HeroSettings
  featuredProducts: FeaturedProductsSettings
  footer: FooterSettings
  sectionOrder: StorefrontSectionId[]
}
