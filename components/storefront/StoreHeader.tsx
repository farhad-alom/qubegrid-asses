"use client"

import * as React from "react"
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
  const visibleNav = settings.navigation.filter(
    (item) => item.label.trim().length > 0
  )

  return (
    <header className="bg-[var(--store-surface)] text-[var(--store-text)]">
      {settings.announcementBar.enabled &&
      settings.announcementBar.text.trim() ? (
        <div className="bg-[var(--store-primary)] px-4 py-2.5 text-center text-[11px] font-medium tracking-[0.12em] text-[var(--store-primary-contrast)] uppercase">
          <p>{settings.announcementBar.text}</p>
        </div>
      ) : null}

      <div className="border-b border-[var(--store-border)] px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between gap-3">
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
                className="h-9 w-9 shrink-0 rounded-xl object-cover ring-1 ring-[var(--store-border)]"
                onError={() => setFailedLogoUrl(logoUrl)}
              />
            ) : (
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--store-primary)] text-xs font-semibold text-[var(--store-primary-contrast)]"
                aria-hidden="true"
              >
                {(storeName.trim().slice(0, 2) || "LF").toUpperCase()}
              </div>
            )}
            <span className="truncate text-base font-semibold tracking-tight">
              {storeName || "Your store"}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className={cn(
              "items-center gap-5 text-sm text-[var(--store-muted)]",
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
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--store-surface-muted)] ring-1 ring-[var(--store-border)]"
              aria-label="Cart"
              role="img"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--store-secondary)]" />
            </div>
          </div>
        </div>

        {visibleNav.length > 0 ? (
          <nav
            aria-label="Mobile navigation"
            className={cn(
              "mt-4 flex gap-x-4 gap-y-2 text-sm text-[var(--store-muted)]",
              isMobile
                ? "flex [scrollbar-width:none] overflow-x-auto pb-1 whitespace-nowrap [&::-webkit-scrollbar]:hidden"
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
