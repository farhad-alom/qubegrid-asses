import type { CSSProperties } from "react"
import { products as defaultProducts, initialStoreTheme } from "@/data/mockData"
import type { Product, StoreTheme } from "@/types/theme"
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
  Inter: "Inter, ui-sans-serif, system-ui, sans-serif",
  "DM Sans": '"DM Sans", ui-sans-serif, system-ui, sans-serif',
  "Playfair Display": '"Playfair Display", Georgia, serif',
}

function resolveFontFamily(fontFamily: string): string {
  return fontFamilyMap[fontFamily] ?? fontFamilyMap.Geist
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

  return (
    <div
      id="storefront-home"
      style={style}
      className={cn(
        "mx-auto flex w-full flex-col overflow-hidden rounded-[1.25rem] border border-[var(--store-border)] bg-[var(--store-surface)] shadow-sm transition-[max-width] duration-300",
        isMobile ? "max-w-[390px]" : "max-w-full",
        className
      )}
    >
      <StoreHeader
        storeName={theme.general.storeName}
        settings={theme.header}
        isMobile={isMobile}
      />
      <main>
        <HeroSection settings={theme.hero} isMobile={isMobile} />
        <FeaturedProducts
          settings={theme.featuredProducts}
          products={products}
          isMobile={isMobile}
        />
      </main>
      <StoreFooter
        storeName={theme.general.storeName}
        settings={theme.footer}
        isMobile={isMobile}
      />
    </div>
  )
}
