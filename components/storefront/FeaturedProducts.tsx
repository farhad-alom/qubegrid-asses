"use client"

import * as React from "react"
import { ImageOff } from "lucide-react"
import type { FeaturedProductsSettings, Product } from "@/types/theme"
import { cn } from "@/lib/utils"

type FeaturedProductsProps = {
  settings: FeaturedProductsSettings
  products: Product[]
  isMobile?: boolean
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: price % 1 === 0 ? 0 : 2,
  }).format(price)
}

function ProductCard({ product }: { product: Product }) {
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null)
  const imageSrc = product.image.trim()
  const hasImage = imageSrc.length > 0 && failedSrc !== imageSrc

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--store-surface-muted)] ring-1 ring-[var(--store-border)]">
        {hasImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
            onError={() => setFailedSrc(imageSrc)}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-[var(--store-muted)]">
            <ImageOff className="h-5 w-5" />
            <span className="text-xs">Image unavailable</span>
          </div>
        )}
        {product.featured ? (
          <span className="absolute top-3 left-3 rounded-full bg-[var(--store-surface)]/92 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[var(--store-text)] ring-1 ring-[var(--store-border)]">
            Featured
          </span>
        ) : null}
      </div>

      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-[11px] font-medium tracking-[0.14em] text-[var(--store-muted)] uppercase">
          {product.category}
        </p>
        <h3 className="mt-1.5 text-sm font-semibold tracking-tight text-[var(--store-text)]">
          {product.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-[var(--store-muted)]">
          {product.description}
        </p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-[var(--store-text)]">
            {formatPrice(product.price)}
          </p>
          <span className="text-xs font-medium text-[var(--store-secondary)]">
            View
          </span>
        </div>
      </div>
    </article>
  )
}

export function FeaturedProducts({
  settings,
  products,
  isMobile = false,
}: FeaturedProductsProps) {
  if (!settings.enabled) {
    return null
  }

  const productsById = new Map(products.map((product) => [product.id, product]))
  const selected = settings.selectedProductIds
    .map((id) => productsById.get(id))
    .filter((product): product is Product => Boolean(product))
  const visibleCount = Math.max(0, settings.displayCount)
  const visibleProducts = selected.slice(0, visibleCount)

  return (
    <section
      aria-labelledby="featured-products-heading"
      className="bg-[var(--store-surface)] px-5 py-10 sm:px-6 sm:py-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[var(--store-secondary)] uppercase">
              Curated selection
            </p>
            <h2
              id="featured-products-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-[var(--store-text)] sm:text-3xl"
            >
              {settings.sectionHeading || "Featured products"}
            </h2>
          </div>
          <span className="hidden text-sm font-medium text-[var(--store-muted)] sm:inline">
            {visibleProducts.length}{" "}
            {visibleProducts.length === 1 ? "item" : "items"}
          </span>
        </div>

        {visibleProducts.length > 0 ? (
          <div
            className={cn(
              "mt-8 grid gap-x-5 gap-y-8",
              isMobile ? "grid-cols-2" : "grid-cols-2 lg:grid-cols-4"
            )}
          >
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-[var(--store-border)] bg-[var(--store-surface-muted)] px-6 py-10 text-center">
            <p className="text-sm font-medium text-[var(--store-text)]">
              No products selected
            </p>
            <p className="mt-2 text-sm leading-6 text-[var(--store-muted)]">
              Choose products in the editor to feature them in this section.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
