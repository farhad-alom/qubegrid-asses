"use client"

import * as React from "react"
import { ShoppingBag } from "lucide-react"
import type { HeaderSettings } from "@/types/theme"
import { cn } from "@/lib/utils"

type StoreHeaderProps = {
  storeName: string
  settings: HeaderSettings
  isMobile?: boolean
}

export function StoreHeader({
  storeName,
  settings,
  isMobile = false,
}: StoreHeaderProps) {
  const [failedLogoUrl, setFailedLogoUrl] = React.useState<string | null>(null)

  const logoUrl = settings.logoUrl.trim()
  const showLogo = logoUrl.length > 0 && failedLogoUrl !== logoUrl
  const visibleNav = settings.navigation.filter((item) => item.label.trim().length > 0)

  return (
    <header className="bg-[var(--store-surface)] text-[var(--store-text)]">
      {settings.announcementBar.enabled && settings.announcementBar.text.trim() ? (
        <div className="bg-[var(--store-secondary)] px-4 py-2.5 text-center text-[11px] font-medium tracking-[0.02em] text-[var(--store-secondary-contrast)]">
          <p>{settings.announcementBar.text}</p>
        </div>
      ) : null}

      <div className="border-b border-[var(--store-border)] px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          <a
            href="#storefront-home"
            className="flex min-w-0 items-center gap-3"
            aria-label={`${storeName} home`}
          >
            {showLogo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoUrl}
                alt={`${storeName} logo`}
                className="h-9 w-9 shrink-0 rounded-[10px] object-cover ring-1 ring-[var(--store-border)]"
                onError={() => setFailedLogoUrl(logoUrl)}
              />
            ) : (
              <span className="min-w-0 truncate font-display text-[1.75rem] leading-none font-semibold tracking-[-0.01em] text-[var(--store-text)] sm:text-[2rem]">
                {storeName || "LumaForge"}
              </span>
            )}
            {showLogo ? (
              <span className="truncate font-display text-[1.5rem] leading-none font-semibold tracking-[-0.01em] text-[var(--store-text)]">
                {storeName || "LumaForge"}
              </span>
            ) : null}
          </a>

          <nav
            aria-label="Primary navigation"
            className={cn(
              "items-center gap-7 text-[13px] font-medium text-[var(--store-muted)]",
              isMobile ? "hidden" : "hidden md:flex"
            )}
          >
            {visibleNav.map((item) => (
              <a
                key={item.id}
                href={item.href || "#"}
                className="transition-colors hover:text-[var(--store-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <span
              className={cn(
                "rounded-full border border-[var(--store-border)] px-3 py-1.5 text-xs font-medium text-[var(--store-muted)]",
                isMobile ? "hidden" : "hidden sm:inline-flex"
              )}
              aria-hidden="true"
            >
              Search
            </span>
            <div
              className="inline-flex items-center gap-2 rounded-full border border-[var(--store-border)] bg-[var(--store-surface-muted)] px-3 py-1.5 text-[12px] font-medium text-[var(--store-muted)]"
              aria-label="Cart"
              role="img"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--store-primary)] px-1 text-[10px] font-semibold text-[var(--store-primary-contrast)]">
                2
              </span>
            </div>
          </div>
        </div>

        {visibleNav.length > 0 ? (
          <nav
            aria-label="Mobile navigation"
            className={cn(
              "mt-4 flex gap-x-5 gap-y-2 text-sm text-[var(--store-muted)]",
              isMobile
                ? "flex overflow-x-auto pb-1 whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                : "flex flex-wrap md:hidden"
            )}
          >
            {visibleNav.map((item) => (
              <a
                key={item.id}
                href={item.href || "#"}
                className="shrink-0 transition-colors hover:text-[var(--store-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  )
}
