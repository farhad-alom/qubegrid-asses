import type { CSSProperties, ReactNode } from "react"
import { products as defaultProducts, initialStoreTheme } from "@/data/mockData"
import type { Product, StorefrontSectionId, StoreTheme } from "@/types/theme"
import { DEFAULT_SECTION_ORDER } from "@/types/theme"
import { cn } from "@/lib/utils"
import { getReadableTextColor } from "@/lib/color"
import { StoreHeader } from "@/components/storefront/StoreHeader"
import { HeroSection } from "@/components/storefront/HeroSection"
import { FeaturedProducts } from "@/components/storefront/FeaturedProducts"
import { StoreFooter } from "@/components/storefront/StoreFooter"

export type StorefrontPreviewProps = {
  theme?: StoreTheme
  products?: Product[]
  mode?: "desktop" | "mobile"
  className?: string
}

const fontFamilyMap: Record<string, string> = {
  Geist: "var(--font-sans), ui-sans-serif, system-ui, sans-serif",
  Inter: "var(--font-inter), Inter, ui-sans-serif, system-ui, sans-serif",
  "DM Sans":
    "var(--font-dm-sans), 'DM Sans', ui-sans-serif, system-ui, sans-serif",
  "Playfair Display":
    "var(--font-playfair), 'Playfair Display', Georgia, serif",
}

function resolveFontFamily(fontFamily: string): string {
  return fontFamilyMap[fontFamily] ?? fontFamily
}

function normalizeSectionOrder(order: StorefrontSectionId[] | undefined) {
  const base = Array.isArray(order) ? order : DEFAULT_SECTION_ORDER
  const picked: StorefrontSectionId[] = []
  for (const id of base) {
    if (DEFAULT_SECTION_ORDER.includes(id) && !picked.includes(id))
      picked.push(id)
  }
  for (const id of DEFAULT_SECTION_ORDER) {
    if (!picked.includes(id)) picked.push(id)
  }
  return picked
}

export function StorefrontPreview({
  theme = initialStoreTheme,
  products = defaultProducts,
  mode = "desktop",
  className,
}: StorefrontPreviewProps) {
  const isMobile = mode === "mobile"
  const primary =
    theme.general.primaryColor || initialStoreTheme.general.primaryColor
  const secondary =
    theme.general.secondaryColor || initialStoreTheme.general.secondaryColor

  const style = {
    "--store-primary": primary,
    "--store-secondary": secondary,
    "--store-primary-contrast": getReadableTextColor(primary),
    "--store-secondary-contrast": getReadableTextColor(secondary),
    "--store-surface": "#FFFFFF",
    "--store-surface-muted": "#F8FAFC",
    "--store-text": "#111827",
    "--store-muted": "#6B7280",
    "--store-border": "#E5E7EB",
    fontFamily: resolveFontFamily(theme.general.fontFamily),
  } as CSSProperties

  const sectionOrder = normalizeSectionOrder(theme.sectionOrder)

  const sections: Record<StorefrontSectionId, ReactNode> = {
    header: (
      <StoreHeader
        key="header"
        storeName={theme.general.storeName}
        settings={theme.header}
        isMobile={isMobile}
      />
    ),
    hero: <HeroSection key="hero" settings={theme.hero} isMobile={isMobile} />,
    featuredProducts: (
      <FeaturedProducts
        key="featuredProducts"
        settings={theme.featuredProducts}
        products={products}
        isMobile={isMobile}
      />
    ),
    footer: (
      <StoreFooter
        key="footer"
        storeName={theme.general.storeName}
        settings={theme.footer}
        isMobile={isMobile}
      />
    ),
  }

  return (
    <div
      id="storefront-home"
      style={style}
      className={cn(
        "mx-auto flex w-full min-w-0 flex-col overflow-hidden bg-[var(--store-surface)] text-[var(--store-text)] transition-[max-width,width] duration-300 ease-out",
        isMobile
          ? "max-w-[390px] rounded-[2rem] border border-[var(--store-border)] shadow-[0_20px_50px_-24px_rgba(0,0,0,0.28)]"
          : "max-w-full rounded-[1.25rem] border border-[var(--store-border)] shadow-sm",
        className
      )}
    >
      {isMobile ? (
        <div
          className="flex items-center justify-center border-b border-[var(--store-border)] bg-[var(--store-surface)] px-4 py-2"
          aria-hidden="true"
        >
          <span className="h-1.5 w-20 rounded-full bg-neutral-200" />
        </div>
      ) : null}
      {sectionOrder.map((id) => sections[id])}
    </div>
  )
}
