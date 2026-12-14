"use client"

import * as React from "react"
import { ExternalLink, Monitor, Smartphone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { DashboardTopbar } from "@/components/dashboard/DashboardTopbar"
import { StorefrontPreview } from "@/components/storefront/StorefrontPreview"
import { products } from "@/data/mockData"
import type {
  FeaturedProductsSettings,
  FooterSettings,
  GeneralSettings,
  HeaderSettings,
  HeroSettings,
  StoreTheme,
} from "@/types/theme"
import { EDITOR_TABS, type EditorTab } from "@/components/editor/tabs"
import { TabNavigation } from "@/components/editor/TabNavigation"
import { GeneralEditor } from "@/components/editor/GeneralEditor"
import { HeaderEditor } from "@/components/editor/HeaderEditor"
import { HeroEditor } from "@/components/editor/HeroEditor"
import { FeaturedProductsEditor } from "@/components/editor/FeaturedProductsEditor"
import { FooterEditor } from "@/components/editor/FooterEditor"
import { useThemeConfig } from "@/hooks/useThemeConfig"

export type PreviewMode = "desktop" | "mobile"

type EditorPanelProps = {
  activeTab: EditorTab
  onTabChange: (tab: EditorTab) => void
  theme: StoreTheme
  onGeneralChange: (general: GeneralSettings) => void
  onHeaderChange: (header: HeaderSettings) => void
  onHeroChange: (hero: HeroSettings) => void
  onFeaturedProductsChange: (featuredProducts: FeaturedProductsSettings) => void
  onFooterChange: (footer: FooterSettings) => void
}

function EditorPanel({
  activeTab,
  onTabChange,
  theme,
  onGeneralChange,
  onHeaderChange,
  onHeroChange,
  onFeaturedProductsChange,
  onFooterChange,
}: EditorPanelProps) {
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

        <div className="mt-5">
          <TabNavigation
            tabs={EDITOR_TABS}
            activeTab={activeTab}
            onTabChange={onTabChange}
          />
        </div>
      </div>

      <div
        id={`editor-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`editor-tab-${activeTab}`}
        className="px-5 py-5 sm:px-6 sm:py-6"
      >
        {activeTab === "general" ? (
          <GeneralEditor value={theme.general} onChange={onGeneralChange} />
        ) : null}
        {activeTab === "header" ? (
          <HeaderEditor value={theme.header} onChange={onHeaderChange} />
        ) : null}
        {activeTab === "hero" ? (
          <HeroEditor value={theme.hero} onChange={onHeroChange} />
        ) : null}
        {activeTab === "products" ? (
          <FeaturedProductsEditor
            value={theme.featuredProducts}
            products={products}
            onChange={onFeaturedProductsChange}
          />
        ) : null}
        {activeTab === "footer" ? (
          <FooterEditor value={theme.footer} onChange={onFooterChange} />
        ) : null}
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
  theme,
}: {
  mode: PreviewMode
  onModeChange: (mode: PreviewMode) => void
  theme: StoreTheme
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
              {theme.general.storeName || "Untitled store"}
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
        <div className="mx-auto max-w-[1280px]">
          <div className="mb-4 flex items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
            </div>
            <div className="hidden rounded-md bg-white/80 px-3 py-1 text-[11px] text-muted-foreground ring-1 ring-border/60 sm:block">
              {mode === "mobile" ? "mobile preview" : "lumaforge.store"}
            </div>
            <div className="w-12" aria-hidden="true" />
          </div>

          <div
            className={cn(
              "overflow-x-auto pb-2 transition-all duration-300 ease-out",
              mode === "mobile" ? "pt-1" : "pt-0"
            )}
          >
            <div
              className={cn(
                "mx-auto transition-all duration-300 ease-out",
                mode === "mobile" ? "w-[390px] max-w-full" : "w-full"
              )}
            >
              <StorefrontPreview
                mode={mode}
                theme={theme}
                products={products}
              />
            </div>
          </div>

          <p className="mt-3 text-center text-[11px] text-muted-foreground">
            {mode === "mobile"
              ? "Mobile frame (390px)"
              : "Desktop frame (responsive width)"}
          </p>
        </div>
      </div>
    </section>
  )
}

export function DashboardShell() {
  const [activeTab, setActiveTab] = React.useState<EditorTab>("general")
  const [previewMode, setPreviewMode] = React.useState<PreviewMode>("desktop")
  const {
    theme,
    updateGeneral,
    updateHeader,
    updateHero,
    updateFeaturedProducts,
    updateFooter,
  } = useThemeConfig()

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
              Shape your brand, content, and layout in one place. Changes appear
              in the live preview as you edit.
            </p>
          </div>
          <div className="flex items-center gap-2 self-start rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Live preview ready
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,460px)_minmax(0,1fr)] 2xl:grid-cols-[minmax(0,500px)_minmax(0,1fr)]">
          <EditorPanel
            activeTab={activeTab}
            onTabChange={setActiveTab}
            theme={theme}
            onGeneralChange={updateGeneral}
            onHeaderChange={updateHeader}
            onHeroChange={updateHero}
            onFeaturedProductsChange={updateFeaturedProducts}
            onFooterChange={updateFooter}
          />
          <PreviewPanel
            mode={previewMode}
            onModeChange={setPreviewMode}
            theme={theme}
          />
        </div>
      </main>
    </div>
  )
}
