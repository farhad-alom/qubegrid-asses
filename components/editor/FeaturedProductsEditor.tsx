"use client"

import type { FeaturedProductsSettings, Product } from "@/types/theme"
import { cn } from "@/lib/utils"
import {
  Field,
  SectionHeading,
  TextInput,
  ToggleRow,
} from "@/components/editor/EditorField"

type FeaturedProductsEditorProps = {
  value: FeaturedProductsSettings
  products: Product[]
  onChange: (next: FeaturedProductsSettings) => void
}

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: price % 1 === 0 ? 0 : 2,
  }).format(price)
}

export function FeaturedProductsEditor({
  value,
  products,
  onChange,
}: FeaturedProductsEditorProps) {
  const maxCount = Math.max(0, products.length)
  const selectedSet = new Set(value.selectedProductIds)

  const toggleProduct = (productId: string) => {
    const nextSelected = selectedSet.has(productId)
      ? value.selectedProductIds.filter((id) => id !== productId)
      : [...value.selectedProductIds, productId]

    const nextDisplayCount =
      nextSelected.length === 0
        ? 0
        : value.displayCount === 0
          ? nextSelected.length
          : Math.min(value.displayCount, nextSelected.length)

    onChange({
      ...value,
      selectedProductIds: nextSelected,
      displayCount: nextDisplayCount,
    })
  }

  const handleCountChange = (raw: string) => {
    if (raw === "") {
      onChange({ ...value, displayCount: 0 })
      return
    }
    const parsed = Number.parseInt(raw, 10)
    if (Number.isNaN(parsed)) return
    const clamped = Math.min(Math.max(0, parsed), maxCount)
    onChange({ ...value, displayCount: clamped })
  }

  const selectedCount = value.selectedProductIds.length
  const countError =
    value.displayCount > selectedCount
      ? `Display count can't exceed selected products (${selectedCount}).`
      : undefined

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Featured products"
        description="Choose which products to highlight and control how many appear in the section."
      />

      <div className="space-y-4">
        <ToggleRow
          id="products-enabled"
          label="Show featured products section"
          description="Turn off to hide the featured products collection from the storefront."
          checked={value.enabled}
          onCheckedChange={(enabled) => onChange({ ...value, enabled })}
        />

        <Field
          label="Section heading"
          htmlFor="products-heading"
          description="The title displayed above the product grid."
        >
          <TextInput
            id="products-heading"
            value={value.sectionHeading}
            onChange={(e) =>
              onChange({ ...value, sectionHeading: e.target.value })
            }
            placeholder="Featured products"
            maxLength={70}
          />
        </Field>

        <Field
          label="Number of products to display"
          htmlFor="products-count"
          description={`Choose how many selected products to show (0–${maxCount}).`}
          error={countError}
        >
          <div className="flex items-center gap-3">
            <TextInput
              id="products-count"
              type="number"
              min={0}
              max={maxCount}
              step={1}
              inputMode="numeric"
              value={String(value.displayCount)}
              onChange={(e) => handleCountChange(e.target.value)}
              className="max-w-[140px]"
            />
            <p className="text-xs text-muted-foreground">
              {selectedCount} selected · {maxCount} available
            </p>
          </div>
        </Field>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-foreground">
                Products from catalog
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Select products to feature. The display order follows your
                selection.
              </p>
            </div>
            <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
              {selectedCount} selected
            </span>
          </div>

          <div className="max-h-[360px] space-y-2 overflow-auto rounded-[10px] border border-[#DDD3CA] bg-[#FCFAF8] p-2 pr-1">
            {products.map((product) => {
              const checked = selectedSet.has(product.id)
              return (
                <label
                  key={product.id}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-[8px] border px-3 py-3 transition-colors",
                    checked
                      ? "border-primary/20 bg-white shadow-[0_1px_2px_rgba(36,25,22,0.04)]"
                      : "border-transparent bg-transparent hover:bg-white/80"
                  )}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleProduct(product.id)}
                    className="mt-0.5 h-4 w-4 rounded border-input accent-[var(--primary)]"
                    aria-label={`Select ${product.name}`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <p className="truncate text-sm font-medium text-foreground">
                        {product.name}
                      </p>
                      <span className="shrink-0 text-xs font-medium text-muted-foreground">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {product.category}
                    </p>
                  </div>
                </label>
              )
            })}
          </div>
          {products.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No products available.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}
