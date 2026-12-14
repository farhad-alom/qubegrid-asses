"use client"

import * as React from "react"
import { GripVertical } from "lucide-react"
import { DEFAULT_SECTION_ORDER, type StorefrontSectionId } from "@/types/theme"
import { cn } from "@/lib/utils"

const SECTION_LABELS: Record<StorefrontSectionId, string> = {
  header: "Header",
  hero: "Hero section",
  featuredProducts: "Featured products",
  footer: "Footer",
}

type SectionOrderEditorProps = {
  value: StorefrontSectionId[]
  onChange: (next: StorefrontSectionId[]) => void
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

export function SectionOrderEditor({
  value,
  onChange,
}: SectionOrderEditorProps) {
  const [dragging, setDragging] = React.useState<StorefrontSectionId | null>(
    null
  )

  // Defensive default protects against older persisted themes that may not
  // include sectionOrder yet.
  const sections = Array.isArray(value) ? value : DEFAULT_SECTION_ORDER

  return (
    <div className="space-y-3 rounded-xl border border-border/70 bg-muted/10 p-4">
      <div>
        <p className="text-sm font-medium text-foreground">
          Storefront section order
        </p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          Drag to reorder sections. Section settings stay the same.
        </p>
      </div>
      <ul className="space-y-2">
        {sections.map((id) => (
          <li
            key={id}
            draggable
            onDragStart={() => setDragging(id)}
            onDragOver={(e) => {
              e.preventDefault()
            }}
            onDrop={(e) => {
              e.preventDefault()
              if (dragging) onChange(moveItem(sections, dragging, id))
              setDragging(null)
            }}
            onDragEnd={() => setDragging(null)}
            className={cn(
              "flex items-center gap-3 rounded-lg border bg-background px-3 py-2.5 text-sm transition-all",
              dragging === id
                ? "border-primary/30 opacity-60 shadow-sm"
                : "border-border/70 hover:border-border"
            )}
          >
            <GripVertical
              className="h-4 w-4 text-muted-foreground"
              aria-hidden="true"
            />
            <span className="font-medium text-foreground">
              {SECTION_LABELS[id]}
            </span>
            <span className="ml-auto text-[11px] text-muted-foreground">
              Drag
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
