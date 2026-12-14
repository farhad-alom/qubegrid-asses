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

  if (!settings.enabled) {
    return null
  }

  const imageSrc = settings.backgroundImage.trim()
  const hasImage = imageSrc.length > 0 && failedSrc !== imageSrc

  return (
    <section
      aria-label="Hero"
      className="relative overflow-hidden bg-[var(--store-primary)] text-white"
    >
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
        <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--store-primary)_0%,color-mix(in_oklab,var(--store-primary)_65%,black)_100%)]" />
      )}

      <div
        className={cn(
          "absolute inset-0",
          hasImage
            ? "bg-[linear-gradient(90deg,rgba(17,24,39,0.78)_0%,rgba(17,24,39,0.52)_42%,rgba(17,24,39,0.20)_100%)]"
            : "bg-[linear-gradient(90deg,rgba(0,0,0,0.22)_0%,rgba(0,0,0,0.06)_100%)]"
        )}
      />

      <div
        className={cn(
          "relative mx-auto flex max-w-6xl flex-col justify-center px-5 sm:px-10",
          isMobile ? "min-h-[340px] py-12" : "min-h-[420px] py-16 sm:py-20"
        )}
      >
        <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-white/80 uppercase">
          <span
            className="h-px w-6 bg-[var(--store-secondary)]"
            aria-hidden="true"
          />
          New collection
        </p>
        <h1
          className={cn(
            "mt-4 max-w-xl font-semibold tracking-tight text-balance text-white",
            isMobile
              ? "text-[2rem] leading-[1.1]"
              : "text-4xl leading-tight sm:text-5xl"
          )}
        >
          {settings.heading}
        </h1>
        <p
          className={cn(
            "mt-4 max-w-lg leading-7 text-white/82",
            isMobile ? "text-sm" : "text-sm sm:text-base"
          )}
        >
          {settings.subheading}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          {settings.buttonText.trim() ? (
            <a
              href={settings.buttonUrl || "#"}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--store-primary)] px-6 py-3 text-sm font-semibold text-[var(--store-primary-contrast)] shadow-sm ring-1 ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
            >
              {settings.buttonText}
              <ArrowRight className="h-4 w-4" />
            </a>
          ) : null}
          <span className="text-sm text-white/75">
            Curated for everyday life
          </span>
        </div>

        {!hasImage && imageSrc ? (
          <div className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/80 ring-1 ring-white/15">
            <ImageOff className="h-3.5 w-3.5" />
            Background image unavailable
          </div>
        ) : null}
      </div>
    </section>
  )
}
