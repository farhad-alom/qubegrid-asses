"use client"

import * as React from "react"
import { ArrowLeft, Check, Eye, Monitor, PencilLine, Redo2, RotateCcw, Smartphone, Undo2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { DashboardTopbar } from "@/components/dashboard/DashboardTopbar"
import { StorefrontPreview } from "@/components/storefront/StorefrontPreview"
import { products } from "@/data/mockData"
import { EDITOR_TABS, type EditorTab } from "@/components/editor/tabs"
import { TabNavigation } from "@/components/editor/TabNavigation"
import { GeneralEditor } from "@/components/editor/GeneralEditor"
import { HeaderEditor } from "@/components/editor/HeaderEditor"
import { HeroEditor } from "@/components/editor/HeroEditor"
import { FeaturedProductsEditor } from "@/components/editor/FeaturedProductsEditor"
import { FooterEditor } from "@/components/editor/FooterEditor"
import { useThemeConfig } from "@/hooks/useThemeConfig"
import { ConfirmDialog } from "@/components/dashboard/ConfirmDialog"

export type PreviewMode = "desktop" | "mobile"

export function DashboardShell() {
  const [activeTab, setActiveTab] = React.useState<EditorTab>("general")
  const [previewMode, setPreviewMode] = React.useState<PreviewMode>("desktop")
  const [mobileView, setMobileView] = React.useState<"editor" | "preview">("editor")
  const [confirmResetOpen, setConfirmResetOpen] = React.useState(false)
  const [statusMessage, setStatusMessage] = React.useState<string | null>(null)
  const statusTimerRef = React.useRef<number | null>(null)
  const skipNextAutosaveRef = React.useRef(false)

  const {
    theme,
    canUndo,
    canRedo,
    updateGeneral,
    updateHeader,
    updateHero,
    updateFeaturedProducts,
    updateFooter,
    updateSectionOrder,
    undo,
    redo,
    resetTheme,
  } = useThemeConfig()

  const showStatus = React.useCallback((message: string) => {
    skipNextAutosaveRef.current = true
    setStatusMessage(message)
    if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current)
    statusTimerRef.current = window.setTimeout(() => {
      skipNextAutosaveRef.current = false
      setStatusMessage(null)
    }, 1800)
  }, [])

  React.useEffect(() => {
    return () => {
      if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current)
    }
  }, [])

  const handleUndo = () => { undo(); showStatus("Undone") }
  const handleRedo = () => { redo(); showStatus("Redone") }
  const handleReset = () => { resetTheme(); setConfirmResetOpen(false); showStatus("Theme reset to defaults") }
  const handlePublish = () => { showStatus("Theme saved locally") }

  // Save indicator on theme changes (after mount)
  const hasMountedRef = React.useRef(false)
  React.useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true
      return
    }
    if (skipNextAutosaveRef.current) {
      skipNextAutosaveRef.current = false
      return
    }
    if (statusTimerRef.current) window.clearTimeout(statusTimerRef.current)
    setStatusMessage("Autosaved")
    statusTimerRef.current = window.setTimeout(() => setStatusMessage(null), 1400)
  }, [theme])

  const renderEditor = (variant: "desktop" | "mobile") => (
    <div className={cn(variant === "mobile" ? "space-y-4" : "space-y-5")}> 
      {activeTab === "general" ? (
        <GeneralEditor
          value={theme.general}
          sectionOrder={theme.sectionOrder}
          announcementEnabled={theme.header.announcementBar.enabled}
          heroEnabled={theme.hero.enabled}
          featuredEnabled={theme.featuredProducts.enabled}
          onChange={updateGeneral}
          onSectionOrderChange={updateSectionOrder}
          onAnnouncementEnabledChange={(enabled) =>
            updateHeader({ ...theme.header, announcementBar: { ...theme.header.announcementBar, enabled } })
          }
          onHeroEnabledChange={(enabled) => updateHero({ ...theme.hero, enabled })}
          onFeaturedEnabledChange={(enabled) => updateFeaturedProducts({ ...theme.featuredProducts, enabled })}
        />
      ) : null}
      {activeTab === "header" ? <HeaderEditor value={theme.header} onChange={updateHeader} /> : null}
      {activeTab === "hero" ? <HeroEditor value={theme.hero} onChange={updateHero} /> : null}
      {activeTab === "products" ? (
        <FeaturedProductsEditor value={theme.featuredProducts} products={products} onChange={updateFeaturedProducts} />
      ) : null}
      {activeTab === "footer" ? <FooterEditor value={theme.footer} onChange={updateFooter} /> : null}
    </div>
  )

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#241916]">
      <DashboardTopbar
        canUndo={canUndo}
        canRedo={canRedo}
        statusMessage={statusMessage}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onReset={() => setConfirmResetOpen(true)}
        onPublish={handlePublish}
      />

      <main className="mx-auto max-w-[1680px] px-4 py-5 sm:px-6 sm:py-6">
        {/* Desktop layout */}
        <div className="hidden gap-6 lg:grid xl:grid-cols-[minmax(0,560px)_minmax(0,1fr)]">
          <section aria-label="Theme customization panel" className="min-w-0 rounded-[14px] border border-[#DDD3CA] bg-[#F7F3EE] shadow-[0_1px_2px_rgba(36,25,22,0.04)]">
            <div className="border-b border-[#DDD3CA] px-5 py-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[#6B5E58] uppercase">Design your store</p>
                  <h1 className="mt-2 font-display text-[2rem] leading-[1.1] font-semibold tracking-[-0.01em] text-[#241916]">
                    Customize your experience.
                  </h1>
                  <p className="mt-2 max-w-md text-sm leading-6 text-[#5F504A]">
                    Refine your storefront with warm, editorial controls and see every change live.
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <TabNavigation tabs={EDITOR_TABS} activeTab={activeTab} onTabChange={setActiveTab} />
              </div>
            </div>

            <div id={`editor-panel-${activeTab}`} role="tabpanel" aria-labelledby={`editor-tab-${activeTab}`} className="px-5 py-5">
              {renderEditor("desktop")}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#DDD3CA] px-5 py-4">
              <p className="text-xs text-[#5F504A]">Changes autosave locally in your browser.</p>
              <span className="text-xs font-medium text-[#6B5E58]">Draft workspace</span>
            </div>
          </section>

          <section aria-label="Live storefront preview" className="min-w-0 rounded-[14px] border border-[#DDD3CA] bg-[#F5F0EA] shadow-[0_1px_2px_rgba(36,25,22,0.04)]">
            <div className="flex items-center justify-between gap-4 border-b border-[#DDD3CA] px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <h2 className="text-[15px] font-semibold text-[#241916]">Live storefront preview</h2>
                  <span className="rounded-full border border-[#DDD3CA] bg-white px-2.5 py-1 font-mono text-[10px] text-[#5F504A]">
                    lumaforge.store
                  </span>
                </div>
                <p className="mt-1 text-sm text-[#5F504A]">
                  <span className="font-medium text-[#3F3A36]">{theme.general.storeName || "Untitled store"}</span>
                  <span className="mx-2 text-[#8B7A73]">·</span>
                  synced with editor
                </p>
              </div>

              <div className="flex items-center rounded-[10px] bg-[#EAE2D9] p-1 ring-1 ring-[#DDD3CA]">
                <button type="button" onClick={() => setPreviewMode("desktop")} aria-pressed={previewMode === "desktop"} className={cn("inline-flex items-center gap-2 rounded-[7px] px-3 py-2 text-sm font-medium transition-all", previewMode === "desktop" ? "bg-[#FFFCFA] text-[#241916] shadow-sm ring-1 ring-[#DDD3CA]" : "text-[#5F504A] hover:text-[#241916]")}>
                  <Monitor className="h-4 w-4" /> Desktop
                </button>
                <button type="button" onClick={() => setPreviewMode("mobile")} aria-pressed={previewMode === "mobile"} className={cn("inline-flex items-center gap-2 rounded-[7px] px-3 py-2 text-sm font-medium transition-all", previewMode === "mobile" ? "bg-[#FFFCFA] text-[#241916] shadow-sm ring-1 ring-[#DDD3CA]" : "text-[#5F504A] hover:text-[#241916]")}>
                  <Smartphone className="h-4 w-4" /> Mobile
                </button>
              </div>
            </div>

            <div className="p-5">
              <div className="overflow-hidden rounded-[12px] border border-[#DDD3CA] bg-white shadow-[0_1px_2px_rgba(36,25,22,0.04)]">
                <div className="flex items-center gap-3 border-b border-[#DDD3CA] bg-[#FCFAF7] px-4 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D9CFC5]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D9CFC5]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D9CFC5]" />
                  </div>
                  <div className="mx-auto rounded-md bg-[#F3EDEA] px-4 py-1 font-mono text-[10px] text-[#5F504A] ring-1 ring-[#E6DDD4]">
                    https://lumaforge.store
                  </div>
                  <div className="w-12" aria-hidden="true" />
                </div>
                <div className={cn("bg-[#F8F4EF] p-4 transition-all duration-300", previewMode === "mobile" ? "py-6" : "p-0")}>
                  <div className={cn("mx-auto transition-all duration-300 ease-out", previewMode === "mobile" ? "w-[390px] max-w-full" : "w-full")}>
                    <StorefrontPreview mode={previewMode} theme={theme} products={products} className={previewMode === "mobile" ? "" : "rounded-none border-0 shadow-none"} />
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-[11px] text-[#5F534E]">
                {previewMode === "mobile" ? "Mobile frame (390px)" : "Desktop storefront preview"}
              </p>
            </div>
          </section>
        </div>

        {/* Mobile layout */}
        <div className="lg:hidden">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#6B5E58] uppercase">Theme Studio</p>
              <h1 className="mt-2 font-display text-[2rem] leading-[1.05] font-semibold tracking-[-0.01em] text-[#241916]">
                Design your store.
              </h1>
              <p className="mt-1 text-sm text-[#5F504A]">Customize your experience.</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setConfirmResetOpen(true)} className="inline-flex h-9 items-center gap-1.5 rounded-md px-2 text-[13px] font-medium text-[#5F504A] hover:bg-[#EFE8E0]">
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
            </div>
          </div>

          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[12px] text-[#5F504A]" aria-live="polite">
              <Check className="h-4 w-4 text-[#6A8F5E]" />
              <span>{statusMessage ?? "Autosaved"}</span>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon-sm" aria-label="Undo" onClick={handleUndo} disabled={!canUndo} className="text-[#5F504A]"><Undo2 className="h-4 w-4" /></Button>
              <Button variant="ghost" size="icon-sm" aria-label="Redo" onClick={handleRedo} disabled={!canRedo} className="text-[#5F504A]"><Redo2 className="h-4 w-4" /></Button>
            </div>
          </div>

          <div className="mb-4 grid grid-cols-2 rounded-[10px] bg-[#EAE2D9] p-1 ring-1 ring-[#DDD3CA]">
            <button type="button" onClick={() => setMobileView("editor")} aria-pressed={mobileView === "editor"} className={cn("inline-flex items-center justify-center gap-2 rounded-[7px] px-3 py-2.5 text-sm font-medium transition-all", mobileView === "editor" ? "bg-white text-[#241916] shadow-sm" : "text-[#5F504A]")}>
              <PencilLine className="h-4 w-4" /> Editor
            </button>
            <button type="button" onClick={() => { setMobileView("preview"); setPreviewMode("mobile") }} aria-pressed={mobileView === "preview"} className={cn("inline-flex items-center justify-center gap-2 rounded-[7px] px-3 py-2.5 text-sm font-medium transition-all", mobileView === "preview" ? "bg-white text-[#241916] shadow-sm" : "text-[#5F504A]")}>
              <Eye className="h-4 w-4" /> Live preview
            </button>
          </div>

          {mobileView === "editor" ? (
            <section aria-label="Theme customization panel" className="rounded-[14px] border border-[#DDD3CA] bg-[#F7F3EE] p-4 shadow-[0_1px_2px_rgba(36,25,22,0.04)]">
              <div className="mb-4">
                <TabNavigation tabs={EDITOR_TABS} activeTab={activeTab} onTabChange={setActiveTab} variant="mobile" />
              </div>
              <div id={`editor-panel-${activeTab}`} role="tabpanel" aria-labelledby={`editor-tab-${activeTab}`}>
                {renderEditor("mobile")}
              </div>
            </section>
          ) : (
            <section aria-label="Mobile storefront preview" className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[#DDD3CA] bg-[#F5F0EA] px-3 py-3">
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-[#241916]">Mobile storefront preview</p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#5F534E]">lumaforge.store</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F0EA] px-2.5 py-1 text-[11px] font-medium text-[#3E5F56]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#5E8A78]" /> Live
                </span>
              </div>
              <div className="rounded-[14px] border border-[#DDD3CA] bg-[#F5F0EA] p-3">
                <div className="mx-auto w-full max-w-[390px]">
                  <StorefrontPreview mode="mobile" theme={theme} products={products} />
                </div>
              </div>
              <button type="button" onClick={() => setMobileView("editor")} className="inline-flex items-center gap-2 text-sm font-medium text-primary">
                <ArrowLeft className="h-4 w-4" /> Return to editor
              </button>
            </section>
          )}

          <div className="sticky bottom-3 mt-5 grid grid-cols-2 gap-3 rounded-[14px] border border-[#DDD3CA] bg-[#FAF8F5]/95 p-3 shadow-[0_8px_24px_-18px_rgba(36,25,22,0.35)] backdrop-blur">
            <Button variant="outline" className="bg-white/80" onClick={() => { setMobileView(mobileView === "preview" ? "editor" : "preview"); setPreviewMode("mobile") }}>
              {mobileView === "preview" ? <><PencilLine className="h-4 w-4" /> Back to editor</> : <><Eye className="h-4 w-4" /> Preview storefront</>}
            </Button>
            <Button onClick={handlePublish}>
              Publish
            </Button>
          </div>
        </div>
      </main>

      <ConfirmDialog
        open={confirmResetOpen}
        title="Reset theme changes?"
        description="This will discard your current customizations and restore the original LumaForge theme. This action can’t be undone."
        confirmLabel="Reset theme"
        cancelLabel="Keep editing"
        onConfirm={handleReset}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  )
}


