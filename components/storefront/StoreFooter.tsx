import type * as React from "react"
import { Globe } from "lucide-react"
import type { FooterSettings } from "@/types/theme"
import { cn } from "@/lib/utils"

type StoreFooterProps = {
  storeName: string
  settings: FooterSettings
  isMobile?: boolean
}

function getSocialInitial(platform: string) {
  const trimmed = platform.trim()
  return trimmed ? trimmed.slice(0, 1).toUpperCase() : "•"
}

export function StoreFooter({
  storeName,
  settings,
  isMobile = false,
}: StoreFooterProps) {
  const links = settings.socialLinks.filter(
    (link) => link.platform.trim().length > 0
  )

  return (
    <footer className="border-t border-[var(--store-border)] bg-[var(--store-surface-muted)] px-5 py-10 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div
          className={cn(
            "grid gap-8 border-b border-[var(--store-border)] pb-8",
            isMobile
              ? "grid-cols-1"
              : "grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto]"
          )}
        >
          <div className="max-w-md">
            <p className="text-base font-semibold tracking-tight text-[var(--store-text)]">
              {storeName}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--store-muted)]">
              {settings.description}
            </p>
          </div>

          <div className={cn(!isMobile && "md:text-right")}>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--store-muted)] uppercase">
              Follow us
            </p>
            {links.length > 0 ? (
              <ul
                className={cn(
                  "mt-4 flex flex-wrap gap-3",
                  !isMobile && "md:justify-end"
                )}
              >
                {links.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.url || "#"}
                      aria-label={link.platform}
                      title={link.platform}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-[var(--store-border)] bg-[var(--store-surface)] px-3 text-[var(--store-muted)] transition-colors hover:border-[var(--store-secondary)] hover:text-[var(--store-secondary)]"
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--store-surface-muted)] text-[10px] font-semibold text-[var(--store-text)]">
                        {getSocialInitial(link.platform)}
                      </span>
                      <span className="text-xs font-medium">
                        {link.platform}
                      </span>
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-[var(--store-muted)]">
                Social links will appear here.
              </p>
            )}
          </div>
        </div>

        <div
          className={cn(
            "flex flex-col gap-3 pt-5 text-sm text-[var(--store-muted)]",
            isMobile ? "" : "sm:flex-row sm:items-center sm:justify-between"
          )}
        >
          <p>{settings.copyrightText}</p>
          <p className="text-xs tracking-wide text-[var(--store-muted)]">
            Crafted with LumaForge
          </p>
        </div>
      </div>
    </footer>
  )
}
