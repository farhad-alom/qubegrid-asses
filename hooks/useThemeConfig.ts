"use client"

import * as React from "react"
import { initialStoreTheme } from "@/data/mockData"
import type {
  FeaturedProductsSettings,
  FooterSettings,
  GeneralSettings,
  HeaderSettings,
  HeroSettings,
  StoreTheme,
} from "@/types/theme"

export type UseThemeConfigReturn = {
  theme: StoreTheme
  updateGeneral: (general: GeneralSettings) => void
  updateHeader: (header: HeaderSettings) => void
  updateHero: (hero: HeroSettings) => void
  updateFeaturedProducts: (featuredProducts: FeaturedProductsSettings) => void
  updateFooter: (footer: FooterSettings) => void
  resetTheme: () => void
}

export function useThemeConfig(
  initialTheme: StoreTheme = initialStoreTheme
): UseThemeConfigReturn {
  const [theme, setTheme] = React.useState<StoreTheme>(initialTheme)

  const updateGeneral = React.useCallback((general: GeneralSettings) => {
    setTheme((prev) => ({ ...prev, general }))
  }, [])

  const updateHeader = React.useCallback((header: HeaderSettings) => {
    setTheme((prev) => ({ ...prev, header }))
  }, [])

  const updateHero = React.useCallback((hero: HeroSettings) => {
    setTheme((prev) => ({ ...prev, hero }))
  }, [])

  const updateFeaturedProducts = React.useCallback(
    (featuredProducts: FeaturedProductsSettings) => {
      setTheme((prev) => ({ ...prev, featuredProducts }))
    },
    []
  )

  const updateFooter = React.useCallback((footer: FooterSettings) => {
    setTheme((prev) => ({ ...prev, footer }))
  }, [])

  const resetTheme = React.useCallback(() => {
    setTheme(initialTheme)
  }, [initialTheme])

  return {
    theme,
    updateGeneral,
    updateHeader,
    updateHero,
    updateFeaturedProducts,
    updateFooter,
    resetTheme,
  }
}
