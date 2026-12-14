import { cn } from "@/lib/utils"

type LogoProps = {
  className?: string
  showTagline?: boolean
  size?: "sm" | "md"
}

export function Logo({
  className,
  showTagline = false,
  size = "md",
}: LogoProps) {
  const iconSize = size === "sm" ? "h-8 w-8" : "h-9 w-9"
  const nameSize = size === "sm" ? "text-base" : "text-lg"

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className={cn(
          "relative flex shrink-0 items-center justify-center rounded-xl bg-neutral-900 text-white shadow-sm ring-1 ring-black/5",
          iconSize
        )}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5 6.5C5 5.67157 5.67157 5 6.5 5H10.5V10.5H5V6.5Z"
            fill="currentColor"
            fillOpacity="0.92"
          />
          <path
            d="M13.5 5H17.5C18.3284 5 19 5.67157 19 6.5V10.5H13.5V5Z"
            fill="currentColor"
            fillOpacity="0.55"
          />
          <path
            d="M5 13.5H10.5V19H6.5C5.67157 19 5 18.3284 5 17.5V13.5Z"
            fill="currentColor"
            fillOpacity="0.55"
          />
          <path
            d="M13.5 13.5H19V17.5C19 18.3284 18.3284 19 17.5 19H13.5V13.5Z"
            fill="currentColor"
            fillOpacity="0.92"
          />
          <path
            d="M11.25 4V20"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <path
            d="M4 11.25H20"
            stroke="currentColor"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
        </svg>
      </div>
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <span
            className={cn(
              "truncate font-semibold tracking-tight text-foreground",
              nameSize
            )}
          >
            LumaForge
          </span>
          <span className="hidden rounded-full border border-border/80 bg-background px-2 py-0.5 text-[10px] font-medium tracking-wide text-muted-foreground uppercase sm:inline-flex">
            Studio
          </span>
        </div>
        {showTagline ? (
          <p className="truncate text-xs text-muted-foreground">
            Design your store. Customize your experience.
          </p>
        ) : null}
      </div>
    </div>
  )
}
