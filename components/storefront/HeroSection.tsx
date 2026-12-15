"use client"

import * as React from "react"
import { ArrowRight, ImageOff } from "lucide-react"
import type { HeroSettings } from "@/types/theme"
import { cn } from "@/lib/utils"

type HeroSectionProps = {
  settings: HeroSettings
  isMobile?: boolean
}

export function HeroSection({ settings, isMobile = false }: HeroSectionProps) {
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null)

  if (!settings.enabled) return null

  const imageSrc = settings.backgroundImage.trim()
  const hasImage = imageSrc.length > 0 && failedSrc !== imageSrc

  return (
    <section aria-label="Hero" className="relative overflow-hidden bg-[#3A2E2A] text-white">
      {hasImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setFailedSrc(imageSrc)}
        />
      ) : (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--store-primary)_0%,#3f2f2a_100%)]" />
      )}

      <div
        className={cn(
          "absolute inset-0",
          hasImage
            ? "bg-[linear-gradient(90deg,rgba(36,25,22,0.62)_0%,rgba(36,25,22,0.38)_42%,rgba(36,25,22,0.18)_100%)]"
            : "bg-[linear-gradient(90deg,rgba(36,25,22,0.28)_0%,rgba(36,25,22,0.08)_100%)]"
        )}
      />

      <div
        className={cn(
          "relative mx-auto flex max-w-6xl flex-col justify-end px-5 sm:px-10",
          isMobile ? "min-h-[430px] py-10" : "min-h-[500px] py-16 sm:py-20"
        )}
      >
        <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-white/90 uppercase">
          <span className="h-px w-7 bg-[var(--store-secondary)]" aria-hidden="true" />
          New collection
        </p>
        <h1
          className={cn(
            "mt-4 max-w-[680px] font-display font-semibold tracking-[-0.015em] text-balance text-white",
            isMobile ? "text-[2.35rem] leading-[1.06]" : "text-5xl leading-[1.04] sm:text-[3.5rem]"
          )}
        >
          {settings.heading}
        </h1>
        <p className={cn("mt-4 max-w-[560px] leading-7 text-white/92", isMobile ? "text-[15px]" : "text-base")}>
          {settings.subheading}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {settings.buttonText.trim() ? (
            <a
              href={settings.buttonUrl || "#"}
              className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--store-primary)] px-6 py-3.5 text-sm font-semibold text-[var(--store-primary-contrast)] shadow-[0_1px_2px_rgba(0,0,0,0.12)] transition-all duration-200 hover:brightness-110"
            >
              {settings.buttonText}
              <ArrowRight className="h-4 w-4" />
            </a>
          ) : null}
        </div>

        {!hasImage && imageSrc ? (
          <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/90 ring-1 ring-white/15">
            <ImageOff className="h-3.5 w-3.5" />
            Background image unavailable
          </div>
        ) : null}
      </div>
    </section>
  )
}

