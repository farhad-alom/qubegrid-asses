"use client"

import * as React from "react"

const COLOR_THEME_STORAGE_KEY = "lumaforge.color-theme"

/**
 * Lightweight class-based theme initializer.
 * Avoids injecting a <script> element during React rendering, which is not
 * supported by the App Router client renderer.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    const stored = window.localStorage.getItem(COLOR_THEME_STORAGE_KEY)
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches
    const isDark = stored === "dark" || (!stored && prefersDark)

    document.documentElement.classList.toggle("dark", isDark)
  }, [])

  return <>{children}</>
}
