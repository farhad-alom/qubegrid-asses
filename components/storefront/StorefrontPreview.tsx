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
  Manrope: "var(--font-sans), Manrope, ui-sans-serif, system-ui, sans-serif",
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
    "--store-surface-muted": "#F8F4EF",
    "--store-text": "#241916",
    "--store-muted": "#5F504A",
    "--store-border": "#E6DDD4",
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
        "mx-auto flex w-full min-w-0 flex-col overflow-hidden bg-[var(--store-surface)] text-[var(--store-text)] transition-[max-width,width,box-shadow] duration-300 ease-out",
        isMobile
          ? "max-w-[390px] rounded-[28px] border border-[var(--store-border)] shadow-[0_18px_50px_-24px_rgba(36,25,22,0.28)]"
          : "max-w-full rounded-[14px] border border-[var(--store-border)] shadow-[0_1px_2px_rgba(36,25,22,0.04)]",
        className
      )}
    >
      {isMobile ? (
        <div
          className="flex items-center justify-center border-b border-[var(--store-border)] bg-[#FCFAF7] px-4 py-2.5"
          aria-hidden="true"
        >
          <span className="h-1.5 w-20 rounded-full bg-[#D8CEC4]" />
        </div>
      ) : null}
      {sectionOrder.map((id) => sections[id])}
    </div>
  )
}

