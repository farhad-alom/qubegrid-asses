"use client"

import { cn } from "@/lib/utils"

type Preset = {
  id: string
  label: string
  primary: string
  secondary: string
  fontFamily: string
}

const PRESETS: Preset[] = [
  {
    id: "terracotta",
    label: "Terracotta",
    primary: "#9A3412",
    secondary: "#48645D",
    fontFamily: "Manrope",
  },
  {
    id: "botanical",
    label: "Botanical",
    primary: "#3F6A57",
    secondary: "#C97B63",
    fontFamily: "DM Sans",
  },
  {
    id: "espresso",
    label: "Espresso",
    primary: "#5B3A2E",
    secondary: "#B88C6A",
    fontFamily: "Playfair Display",
  },
]

export function StudioPresets({
  primary,
  secondary,
  fontFamily,
  onApply,
}: {
  primary: string
  secondary: string
  fontFamily: string
  onApply: (patch: { primaryColor: string; secondaryColor: string; fontFamily: string }) => void
}) {
  return (
    <div className="rounded-[10px] border border-[#DDD3CA] bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-[#5F504A] uppercase">
          Quick studio presets
        </p>
        <span className="font-mono text-[10px] text-[#6B5E58]">1-tap apply</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {PRESETS.map((preset) => {
          const active =
            preset.primary.toLowerCase() === primary.toLowerCase() &&
            preset.secondary.toLowerCase() === secondary.toLowerCase() &&
            preset.fontFamily === fontFamily
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() =>
                onApply({
                  primaryColor: preset.primary,
                  secondaryColor: preset.secondary,
                  fontFamily: preset.fontFamily,
                })
              }
              className={cn(
                "rounded-[8px] border p-2.5 text-left transition-all",
                active
                  ? "border-primary bg-[#FBF6F2] ring-1 ring-primary/10"
                  : "border-[#DDD3CA] bg-[#FCFAF8] hover:border-[#CDBFB2] hover:bg-white"
              )}
              aria-pressed={active}
            >
              <div className="mb-2 flex items-center gap-1.5">
                <span
                  className="h-4 w-4 rounded-full ring-1 ring-black/5"
                  style={{ backgroundColor: preset.primary }}
                />
                <span
                  className="h-4 w-4 rounded-full ring-1 ring-black/5"
                  style={{ backgroundColor: preset.secondary }}
                />
              </div>
              <span className="block text-[12px] font-medium text-foreground">
                {preset.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

