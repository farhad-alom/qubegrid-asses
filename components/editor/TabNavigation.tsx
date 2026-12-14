"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import type { TabItem, EditorTab } from "@/components/editor/tabs"

type TabNavigationProps = {
  tabs: TabItem[]
  activeTab: EditorTab
  onTabChange: (tab: EditorTab) => void
}

export function TabNavigation({
  tabs,
  activeTab,
  onTabChange,
}: TabNavigationProps) {
  return (
    <div className="-mx-1 overflow-x-auto px-1">
      <div
        className="flex min-w-max gap-1 rounded-xl bg-muted/60 p-1"
        role="tablist"
        aria-label="Customization sections"
      >
        {tabs.map((tab) => {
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
                "rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-all duration-150 focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none",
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
  )
}
