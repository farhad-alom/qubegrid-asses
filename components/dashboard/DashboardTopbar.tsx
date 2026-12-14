import { Bell, ChevronDown, RotateCcw, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/dashboard/Logo"

export function DashboardTopbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1680px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-4">
          <Logo />
          <div className="hidden h-6 w-px bg-border/80 lg:block" />
          <div className="hidden items-center gap-2 lg:flex">
            <span className="text-sm text-muted-foreground">Workspace</span>
            <span className="text-sm text-muted-foreground/60">/</span>
            <span className="text-sm font-medium text-foreground">
              LumaForge Storefront
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <p className="mr-2 hidden text-xs text-muted-foreground xl:block">
            Design your store. Customize your experience.
          </p>
          <Button
            variant="ghost"
            size="icon"
            className="hidden text-muted-foreground sm:inline-flex"
            aria-label="Notifications"
            type="button"
          >
            <Bell className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            className="hidden sm:inline-flex"
            type="button"
          >
            <RotateCcw className="h-4 w-4" data-icon="inline-start" />
            Reset
          </Button>
          <Button
            className="bg-neutral-900 text-white hover:bg-neutral-800"
            type="button"
          >
            <Save className="h-4 w-4" data-icon="inline-start" />
            Save changes
          </Button>
          <button
            type="button"
            className="ml-1 flex items-center gap-2 rounded-full border border-border/70 bg-background p-1 pr-2.5 text-left transition-colors hover:bg-muted/40"
            aria-label="Open account menu"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-semibold text-white">
              A
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </div>
      </div>
    </header>
  )
}
