"use client"

import * as React from "react"
import { initialStoreTheme } from "@/data/mockData"
import {
  clearStoredTheme,
  loadStoredTheme,
  saveStoredTheme,
} from "@/lib/themeStorage"
import {
  DEFAULT_SECTION_ORDER,
  type FeaturedProductsSettings,
  type FooterSettings,
  type GeneralSettings,
  type HeaderSettings,
  type HeroSettings,
  type StoreTheme,
  type StorefrontSectionId,
} from "@/types/theme"

const HISTORY_LIMIT = 50

function cloneTheme(theme: StoreTheme): StoreTheme {
  // StoreTheme is plain JSON-safe data; structuredClone keeps updates immutable.
  if (typeof structuredClone === "function") return structuredClone(theme)
  return JSON.parse(JSON.stringify(theme)) as StoreTheme
}

function themesEqual(a: StoreTheme, b: StoreTheme): boolean {
  return JSON.stringify(a) === JSON.stringify(b)
}

function normalizeTheme(theme: StoreTheme): StoreTheme {
  return {
    ...theme,
    general: { ...initialStoreTheme.general, ...theme.general },
    header: {
      ...initialStoreTheme.header,
      ...theme.header,
      navigation: Array.isArray(theme.header?.navigation)
        ? [...theme.header.navigation]
        : [...initialStoreTheme.header.navigation],
      announcementBar: {
        ...initialStoreTheme.header.announcementBar,
        ...theme.header?.announcementBar,
      },
    },
    hero: { ...initialStoreTheme.hero, ...theme.hero },
    featuredProducts: {
      ...initialStoreTheme.featuredProducts,
      ...theme.featuredProducts,
      selectedProductIds: Array.isArray(
        theme.featuredProducts?.selectedProductIds
      )
        ? [...theme.featuredProducts.selectedProductIds]
        : [...initialStoreTheme.featuredProducts.selectedProductIds],
    },
    footer: {
      ...initialStoreTheme.footer,
      ...theme.footer,
      socialLinks: Array.isArray(theme.footer?.socialLinks)
        ? [...theme.footer.socialLinks]
        : [...initialStoreTheme.footer.socialLinks],
    },
    sectionOrder:
      Array.isArray(theme.sectionOrder) && theme.sectionOrder.length > 0
        ? [...theme.sectionOrder]
        : [...DEFAULT_SECTION_ORDER],
  }
}

export type UseThemeConfigReturn = {
  theme: StoreTheme
  canUndo: boolean
  canRedo: boolean
  updateGeneral: (general: GeneralSettings) => void
  updateHeader: (header: HeaderSettings) => void
  updateHero: (hero: HeroSettings) => void
  updateFeaturedProducts: (featuredProducts: FeaturedProductsSettings) => void
  updateFooter: (footer: FooterSettings) => void
  updateSectionOrder: (sectionOrder: StorefrontSectionId[]) => void
  applyTheme: (next: StoreTheme) => void
  undo: () => void
  redo: () => void
  resetTheme: () => void
}

export function useThemeConfig(
  initialTheme: StoreTheme = initialStoreTheme
): UseThemeConfigReturn {
  const [theme, setTheme] = React.useState<StoreTheme>(() =>
    normalizeTheme(initialTheme)
  )
  const [past, setPast] = React.useState<StoreTheme[]>([])
  const [future, setFuture] = React.useState<StoreTheme[]>([])
  const [hydrated, setHydrated] = React.useState(false)

  // Load saved theme after mount (avoids SSR/client mismatch and window access on server)
  React.useEffect(() => {
    const stored = loadStoredTheme()
    if (stored && !themesEqual(stored, initialTheme)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from localStorage after mount to avoid SSR mismatch
      setTheme(normalizeTheme(stored))
    }
    setHydrated(true)
  }, [initialTheme])

  // Persist on changes after hydration
  React.useEffect(() => {
    if (!hydrated) return
    saveStoredTheme(theme)
  }, [theme, hydrated])

  const commit = React.useCallback(
    (updater: (prev: StoreTheme) => StoreTheme) => {
      setTheme((prev) => {
        const next = updater(prev)
        if (themesEqual(prev, next)) return prev
        setPast((history) => [
          ...history.slice(-(HISTORY_LIMIT - 1)),
          cloneTheme(prev),
        ])
        setFuture([])
        return next
      })
    },
    []
  )

  const updateGeneral = React.useCallback(
    (general: GeneralSettings) => {
      commit((prev) => ({ ...prev, general }))
    },
    [commit]
  )

  const updateHeader = React.useCallback(
    (header: HeaderSettings) => {
      commit((prev) => ({ ...prev, header }))
    },
    [commit]
  )

  const updateHero = React.useCallback(
    (hero: HeroSettings) => {
      commit((prev) => ({ ...prev, hero }))
    },
    [commit]
  )

  const updateFeaturedProducts = React.useCallback(
    (featuredProducts: FeaturedProductsSettings) => {
      commit((prev) => ({ ...prev, featuredProducts }))
    },
    [commit]
  )

  const updateFooter = React.useCallback(
    (footer: FooterSettings) => {
      commit((prev) => ({ ...prev, footer }))
    },
    [commit]
  )

  const updateSectionOrder = React.useCallback(
    (sectionOrder: StorefrontSectionId[]) => {
      commit((prev) => ({ ...prev, sectionOrder }))
    },
    [commit]
  )

  const undo = React.useCallback(() => {
    setPast((history) => {
      if (history.length === 0) return history
      const previous = history[history.length - 1]
      setTheme((current) => {
        setFuture((f) => [cloneTheme(current), ...f].slice(0, HISTORY_LIMIT))
        return previous
      })
      return history.slice(0, -1)
    })
  }, [])

  const redo = React.useCallback(() => {
    setFuture((f) => {
      if (f.length === 0) return f
      const [next, ...rest] = f
      setTheme((current) => {
        setPast((history) => [
          ...history.slice(-(HISTORY_LIMIT - 1)),
          cloneTheme(current),
        ])
        return next
      })
      return rest
    })
  }, [])

  const applyTheme = React.useCallback(
    (next: StoreTheme) => {
      commit(() => normalizeTheme(next))
    },
    [commit]
  )

  const resetTheme = React.useCallback(() => {
    setPast([])
    setFuture([])
    setTheme(cloneTheme(normalizeTheme(initialTheme)))
    clearStoredTheme()
  }, [initialTheme])

  return {
    theme,
    canUndo: past.length > 0,
    canRedo: future.length > 0,
    updateGeneral,
    updateHeader,
    updateHero,
    updateFeaturedProducts,
    updateFooter,
    updateSectionOrder,
    applyTheme,
    undo,
    redo,
    resetTheme,
  }
}
