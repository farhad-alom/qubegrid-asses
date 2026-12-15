"use client"

import { GripVertical } from "lucide-react"
import * as React from "react"
import { cn } from "@/lib/utils"
import { DEFAULT_SECTION_ORDER, type StorefrontSectionId } from "@/types/theme"

const SECTION_META: Record<
  StorefrontSectionId,
  { label: string; description: string }
> = {
  header: {
    label: "Announcement bar",
    description: "Message above the store header.",
  },
  hero: {
    label: "Hero banner",
    description: "Main headline and call to action.",
  },
  featuredProducts: {
    label: "Featured products",
    description: "Curated product grid.",
  },
  footer: {
    label: "Footer",
    description: "Brand details and social links.",
  },
}

type Props = {
  sectionOrder: StorefrontSectionId[]
  onSectionOrderChange: (next: StorefrontSectionId[]) => void
  announcementEnabled: boolean
  onAnnouncementEnabledChange: (enabled: boolean) => void
  heroEnabled: boolean
  onHeroEnabledChange: (enabled: boolean) => void
  featuredEnabled: boolean
  onFeaturedEnabledChange: (enabled: boolean) => void
}

function moveItem(
  list: StorefrontSectionId[],
  from: StorefrontSectionId,
  to: StorefrontSectionId
) {
  if (from === to) return list
  const next = [...list]
  const fromIndex = next.indexOf(from)
  const toIndex = next.indexOf(to)
  if (fromIndex < 0 || toIndex < 0) return list
  next.splice(fromIndex, 1)
  next.splice(toIndex, 0, from)
  return next
}

export function SectionVisibilityOrder({
  sectionOrder,
  onSectionOrderChange,
  announcementEnabled,
  onAnnouncementEnabledChange,
  heroEnabled,
  onHeroEnabledChange,
  featuredEnabled,
  onFeaturedEnabledChange,
}: Props) {
  const [dragging, setDragging] = React.useState<StorefrontSectionId | null>(
    null
  )
  const sections = Array.isArray(sectionOrder)
    ? sectionOrder
    : DEFAULT_SECTION_ORDER

  const visibility = (id: StorefrontSectionId) => {
    if (id === "header") return announcementEnabled
    if (id === "hero") return heroEnabled
    if (id === "featuredProducts") return featuredEnabled
    return true
  }
  const onVisibilityChange = (id: StorefrontSectionId, enabled: boolean) => {
    if (id === "header") onAnnouncementEnabledChange(enabled)
    if (id === "hero") onHeroEnabledChange(enabled)
    if (id === "featuredProducts") onFeaturedEnabledChange(enabled)
  }

  return (
    <div className="space-y-3 rounded-[10px] border border-[#DDD3CA] bg-white p-4">
      <div>
        <p className="text-sm font-medium text-foreground">Storefront sections</p>
        <p className="mt-1 text-[12px] leading-5 text-muted-foreground">
          Toggle visibility and drag to reorder. Footer stays visible.
        </p>
      </div>
      <ul className="space-y-2">
        {sections.map((id) => {
          const enabled = visibility(id)
          const isFooter = id === "footer"
          return (
            <li
              key={id}
              draggable
              onDragStart={() => setDragging(id)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault()
                if (dragging) onSectionOrderChange(moveItem(sections, dragging, id))
                setDragging(null)
              }}
              onDragEnd={() => setDragging(null)}
              className={cn(
                "rounded-[8px] border bg-[#FCFAF8] px-3 py-3 transition-all",
                dragging === id
                  ? "border-primary/30 opacity-60 shadow-sm"
                  : "border-[#E3DAD1]"
              )}
            >
              <div className="flex items-start gap-3">
                <GripVertical
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#6B5E58]"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {SECTION_META[id].label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {SECTION_META[id].description}
                      </p>
                    </div>
                    {isFooter ? (
                      <span className="rounded-full bg-[#EFE8E0] px-2.5 py-1 text-[10px] font-medium text-[#5F504A]">
                        Always on
                      </span>
                    ) : (
                      <button
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        aria-label={`Toggle ${SECTION_META[id].label}`}
                        onClick={() => onVisibilityChange(id, !enabled)}
                        className={cn(
                          "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus-visible:ring-3 focus-visible:ring-primary/15 focus-visible:outline-none",
                          enabled
                            ? "border-primary bg-primary"
                            : "border-[#D8CEC4] bg-[#E7DDD3]"
                        )}
                      >
                        <span
                          className={cn(
                            "pointer-events-none inline-block size-5 rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-transform",
                            enabled ? "translate-x-5" : "translate-x-0.5"
                          )}
                        />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

