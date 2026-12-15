"use client"

import { cn } from "@/lib/utils"
import type { TabItem, EditorTab } from "@/components/editor/tabs"

type TabNavigationProps = {
  tabs: TabItem[]
  activeTab: EditorTab
  onTabChange: (tab: EditorTab) => void
  variant?: "desktop" | "mobile"
}

export function TabNavigation({
  tabs,
  activeTab,
  onTabChange,
  variant = "desktop",
}: TabNavigationProps) {
  const isMobile = variant === "mobile"
  return (
    <div className={cn("-mx-1 overflow-x-auto px-1", isMobile && "-mx-0 px-0")}>
      <div
        className={cn(
          "flex min-w-max gap-1",
          isMobile
            ? "gap-2 pb-1"
            : "rounded-[10px] bg-[#EFE8E0] p-1 ring-1 ring-[#DDD3CA]"
        )}
        role="tablist"
        aria-label="Customization sections"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab
          const label = isMobile
            ? tab.id === "products"
              ? "Products"
              : tab.id === "hero"
                ? "Hero"
                : tab.label
            : tab.label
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
                "whitespace-nowrap transition-all duration-150 focus-visible:ring-3 focus-visible:ring-primary/15 focus-visible:outline-none",
                isMobile
                  ? "rounded-full px-3.5 py-2 text-[13px] font-medium"
                  : "rounded-[7px] px-3 py-2 text-sm font-medium",
                isActive
                  ? isMobile
                    ? "bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(36,25,22,0.1)]"
                    : "bg-[#FFFCFA] text-primary shadow-sm ring-1 ring-[#DDD3CA]"
                  : isMobile
                    ? "border border-[#DDD3CA] bg-white text-[#5F504A] hover:text-foreground"
                    : "text-[#5F504A] hover:text-foreground"
              )}
            >
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

