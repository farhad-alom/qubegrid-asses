"use client"

import * as React from "react"
import { ExternalLink, Monitor, Smartphone, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { DashboardTopbar } from "@/components/dashboard/DashboardTopbar"
import { StorefrontPreview } from "@/components/storefront/StorefrontPreview"
import { initialStoreTheme } from "@/data/mockData"

export type EditorTab = "general" | "header" | "hero" | "products" | "footer"
export type PreviewMode = "desktop" | "mobile"

type TabItem = {
  id: EditorTab
  label: string
  description: string
}

const TABS: TabItem[] = [
  {
    id: "general",
    label: "General",
    description: "Brand basics and theme tokens",
  },
  { id: "header", label: "Header", description: "Navigation and announcement" },
  {
    id: "hero",
    label: "Hero Section",
    description: "Primary storefront message",
  },
  {
    id: "products",
    label: "Featured Products",
    description: "Curate products on display",
  },
  {
    id: "footer",
    label: "Footer",
    description: "Supporting links and details",
  },
]

function EditorPanel({
  activeTab,
  onTabChange,
}: {
  activeTab: EditorTab
  onTabChange: (tab: EditorTab) => void
}) {
  const active = TABS.find((tab) => tab.id === activeTab) ?? TABS[0]

  return (
    <section
      aria-label="Theme customization panel"
      className="min-w-0 rounded-2xl border border-border/70 bg-background shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
    >
      <div className="border-b border-border/70 px-5 py-5 sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-foreground">
              Theme editor
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Configure each section of your storefront.
            </p>
          </div>
          <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
            5 sections
          </span>
        </div>

        <div className="-mx-1 mt-5 overflow-x-auto px-1">
          <div
            className="flex min-w-max gap-1 rounded-xl bg-muted/60 p-1"
            role="tablist"
            aria-label="Customization sections"
          >
            {TABS.map((tab) => {
              const isActive = tab.id === activeTab
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`editor-panel-${tab.id}`}
                  id={`editor-tab-${tab.id}`}
                  onClick={() => onTabChange(tab.id)}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-all duration-150",
                    isActive
                      ? "bg-background text-foreground shadow-sm ring-1 ring-border/60"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div
        id={`editor-panel-${active.id}`}
        role="tabpanel"
        aria-labelledby={`editor-tab-${active.id}`}
        className="px-5 py-5 sm:px-6 sm:py-6"
      >
        <div className="space-y-5">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
              {active.label}
            </p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
              {active.description}
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Customization controls for this section will be available in the
              next phase. The layout is ready for form fields, toggles, and
              content editors.
            </p>
          </div>

          <div className="rounded-2xl border border-dashed border-border/80 bg-muted/20 p-5">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-background text-foreground ring-1 ring-border/70">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Editor controls coming next
                </p>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  This panel will let you shape the{" "}
                  <span className="font-medium text-foreground/80">
                    {active.label.toLowerCase()}
                  </span>{" "}
                  area and see every change reflected instantly in the live
                  preview.
                </p>
              </div>
            </div>
            <div className="mt-5 space-y-3" aria-hidden="true">
              <div className="h-10 rounded-xl bg-background/80 ring-1 ring-border/60" />
              <div className="h-10 rounded-xl bg-background/80 ring-1 ring-border/60" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-10 rounded-xl bg-background/80 ring-1 ring-border/60" />
                <div className="h-10 rounded-xl bg-background/80 ring-1 ring-border/60" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border/70 px-5 py-4 sm:px-6">
        <p className="text-xs text-muted-foreground">
          All changes are saved locally in your browser.
        </p>
        <span className="text-xs font-medium text-muted-foreground">
          Draft workspace
        </span>
      </div>
    </section>
  )
}

function PreviewPanel({
  mode,
  onModeChange,
}: {
  mode: PreviewMode
  onModeChange: (mode: PreviewMode) => void
}) {
  return (
    <section
      aria-label="Live storefront preview"
      className="min-w-0 rounded-2xl border border-border/70 bg-background shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
    >
      <div className="flex flex-col gap-4 border-b border-border/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold tracking-tight text-foreground">
              Live preview
            </h2>
            <span className="inline-flex items-center rounded-full border border-border/70 bg-muted/40 px-2 py-0.5 text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
              {mode}
            </span>
          </div>
          <p className="mt-1 truncate text-sm text-muted-foreground">
            <span className="font-medium text-foreground/80">
              {initialStoreTheme.general.storeName}
            </span>
            <span className="mx-2 text-muted-foreground/50">·</span>
            storefront preview
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="flex items-center rounded-xl bg-muted/60 p-1 ring-1 ring-border/50">
            <button
              type="button"
              onClick={() => onModeChange("desktop")}
              aria-pressed={mode === "desktop"}
              aria-label="Desktop preview"
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                mode === "desktop"
                  ? "bg-background text-foreground shadow-sm ring-1 ring-border/60"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Monitor className="h-4 w-4" />
              <span className="hidden sm:inline">Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => onModeChange("mobile")}
              aria-pressed={mode === "mobile"}
              aria-label="Mobile preview"
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                mode === "mobile"
                  ? "bg-background text-foreground shadow-sm ring-1 ring-border/60"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Smartphone className="h-4 w-4" />
              <span className="hidden sm:inline">Mobile</span>
            </button>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="hidden text-muted-foreground md:inline-flex"
            aria-label="Open preview in new context (visual only)"
            type="button"
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="bg-[linear-gradient(180deg,color-mix(in_oklab,var(--muted)_35%,white)_0%,color-mix(in_oklab,var(--muted)_55%,white)_100%)] p-4 sm:p-6 dark:bg-[linear-gradient(180deg,#171717_0%,#111111_100%)]">
        <div className="mb-4 flex items-center justify-between gap-3 px-1">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
          </div>
          <div className="hidden rounded-md bg-white/80 px-3 py-1 text-[11px] text-muted-foreground ring-1 ring-border/60 sm:block">
            lumaforge.store
          </div>
          <div className="w-12" aria-hidden="true" />
        </div>

        <div className="overflow-x-auto pb-2">
          <StorefrontPreview mode={mode} />
        </div>
      </div>
    </section>
  )
}

export function DashboardShell() {
  const [activeTab, setActiveTab] = React.useState<EditorTab>("general")
  const [previewMode, setPreviewMode] = React.useState<PreviewMode>("desktop")

  return (
    <div className="min-h-screen bg-muted/30 text-foreground">
      <DashboardTopbar />

      <main className="mx-auto max-w-[1680px] px-4 py-6 sm:px-6 sm:py-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              Storefront theme studio
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Customize your storefront
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-[15px]">
              Shape your brand, content, and layout in one place. Changes will
              appear in the live preview as you edit.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live preview ready
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,460px)_minmax(0,1fr)] 2xl:grid-cols-[minmax(0,500px)_minmax(0,1fr)]">
          <EditorPanel activeTab={activeTab} onTabChange={setActiveTab} />
          <PreviewPanel mode={previewMode} onModeChange={setPreviewMode} />
        </div>
      </main>
    </div>
  )
}
