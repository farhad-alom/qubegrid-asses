import { Redo2, RotateCcw, Undo2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/dashboard/Logo"
import { cn } from "@/lib/utils"

type DashboardTopbarProps = {
  canUndo: boolean
  canRedo: boolean
  statusMessage: string | null
  onUndo: () => void
  onRedo: () => void
  onReset: () => void
  onPublish: () => void
}

export function DashboardTopbar({
  canUndo,
  canRedo,
  statusMessage,
  onUndo,
  onRedo,
  onReset,
  onPublish,
}: DashboardTopbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#DDD3CA] bg-[#FAF8F5]/92 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1680px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="hidden text-sm text-[#6B5E58] sm:inline">Theme Studio</span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="mr-1 hidden items-center gap-2 md:flex">
            <span className={cn("h-2 w-2 rounded-full", statusMessage ? "bg-[#6A8F5E]" : "bg-[#9A8F86]")} />
            <span className="text-[13px] text-[#5F504A]" aria-live="polite">
              {statusMessage ?? "Autosaved · Ready to publish"}
            </span>
          </div>

          <div className="hidden items-center gap-1 sm:flex">
            <Button variant="ghost" size="icon-sm" aria-label="Undo" onClick={onUndo} disabled={!canUndo} className="text-[#5F504A]">
              <Undo2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="Redo" onClick={onRedo} disabled={!canRedo} className="text-[#5F504A]">
              <Redo2 className="h-4 w-4" />
            </Button>
          </div>

          <Button variant="outline" size="sm" onClick={onReset} className="hidden sm:inline-flex border-[#DDD3CA] bg-white/70 text-foreground">
            <RotateCcw className="h-4 w-4" />
            Reset theme
          </Button>

          <Button size="sm" onClick={onPublish} className="px-4">
            Publish theme
          </Button>
        </div>
      </div>
    </header>
  )
}

