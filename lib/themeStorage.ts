import { initialStoreTheme } from "@/data/mockData"
import {
  DEFAULT_SECTION_ORDER,
  type FeaturedProductsSettings,
  type FooterSettings,
  type GeneralSettings,
  type HeaderSettings,
  type HeroSettings,
  type NavigationItem,
  type SocialLink,
  type StoreTheme,
  type StorefrontSectionId,
} from "@/types/theme"

export const THEME_STORAGE_KEY = "lumaforge.store-theme.v2"
const LEGACY_THEME_STORAGE_KEY = "lumaforge.store-theme.v1"
const STORAGE_VERSION = 2
const SUPPORTED_VERSIONS = new Set([1, 2])

type StoredThemePayload = {
  version: number
  theme: unknown
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function asString(value: unknown, fallback: string): string {
  return typeof value === "string" ? value : fallback
}

function asBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback
}

function sanitizeNavItem(value: unknown, index: number): NavigationItem | null {
  if (!isRecord(value)) return null
  const id = asString(value.id, `nav-${index + 1}`).trim() || `nav-${index + 1}`
  const label = asString(value.label, "")
  const href = asString(value.href, "#")
  return { id, label, href }
}

function sanitizeSocialLink(value: unknown, index: number): SocialLink | null {
  if (!isRecord(value)) return null
  const id =
    asString(value.id, `social-${index + 1}`).trim() || `social-${index + 1}`
  const platform = asString(value.platform, "")
  const url = asString(value.url, "")
  return { id, platform, url }
}

function sanitizeSectionOrder(value: unknown): StorefrontSectionId[] {
  if (!Array.isArray(value)) return [...DEFAULT_SECTION_ORDER]
  const valid = new Set<StorefrontSectionId>(DEFAULT_SECTION_ORDER)
  const picked: StorefrontSectionId[] = []
  for (const item of value) {
    if (typeof item === "string" && valid.has(item as StorefrontSectionId)) {
      const id = item as StorefrontSectionId
      if (!picked.includes(id)) picked.push(id)
    }
  }
  for (const id of DEFAULT_SECTION_ORDER) {
    if (!picked.includes(id)) picked.push(id)
  }
  return picked
}

export function sanitizeTheme(input: unknown): StoreTheme | null {
  if (!isRecord(input)) return null

  const generalRaw = isRecord(input.general) ? input.general : {}
  const headerRaw = isRecord(input.header) ? input.header : {}
  const heroRaw = isRecord(input.hero) ? input.hero : {}
  const productsRaw = isRecord(input.featuredProducts)
    ? input.featuredProducts
    : {}
  const footerRaw = isRecord(input.footer) ? input.footer : {}

  const general: GeneralSettings = {
    storeName: asString(
      generalRaw.storeName,
      initialStoreTheme.general.storeName
    ),
    primaryColor: asString(
      generalRaw.primaryColor,
      initialStoreTheme.general.primaryColor
    ),
    secondaryColor: asString(
      generalRaw.secondaryColor,
      initialStoreTheme.general.secondaryColor
    ),
    fontFamily: asString(
      generalRaw.fontFamily,
      initialStoreTheme.general.fontFamily
    ),
  }

  const navRaw = Array.isArray(headerRaw.navigation) ? headerRaw.navigation : []
  const navigation = navRaw
    .map(sanitizeNavItem)
    .filter((item): item is NavigationItem => item !== null)

  const announcementRaw = isRecord(headerRaw.announcementBar)
    ? headerRaw.announcementBar
    : {}

  const logoUrlRaw = asString(
    headerRaw.logoUrl,
    initialStoreTheme.header.logoUrl
  )
  const header: HeaderSettings = {
    // blob: object URLs are session-only; don't persist them across reloads
    logoUrl: logoUrlRaw.startsWith("blob:") ? "" : logoUrlRaw,
    navigation:
      navigation.length > 0 ? navigation : initialStoreTheme.header.navigation,
    announcementBar: {
      enabled: asBoolean(
        announcementRaw.enabled,
        initialStoreTheme.header.announcementBar.enabled
      ),
      text: asString(
        announcementRaw.text,
        initialStoreTheme.header.announcementBar.text
      ),
    },
  }

  const bgRaw = asString(
    heroRaw.backgroundImage,
    initialStoreTheme.hero.backgroundImage
  )
  const hero: HeroSettings = {
    heading: asString(heroRaw.heading, initialStoreTheme.hero.heading),
    subheading: asString(heroRaw.subheading, initialStoreTheme.hero.subheading),
    backgroundImage: bgRaw.startsWith("blob:")
      ? initialStoreTheme.hero.backgroundImage
      : bgRaw,
    buttonText: asString(heroRaw.buttonText, initialStoreTheme.hero.buttonText),
    buttonUrl: asString(heroRaw.buttonUrl, initialStoreTheme.hero.buttonUrl),
    enabled: asBoolean(heroRaw.enabled, initialStoreTheme.hero.enabled),
  }

  const selectedRaw = Array.isArray(productsRaw.selectedProductIds)
    ? productsRaw.selectedProductIds
    : initialStoreTheme.featuredProducts.selectedProductIds
  const selectedProductIds = selectedRaw.filter(
    (id): id is string => typeof id === "string"
  )
  const rawCount = asNumber(
    productsRaw.displayCount,
    initialStoreTheme.featuredProducts.displayCount
  )
  const displayCount = Math.max(
    0,
    Math.min(Math.floor(rawCount), selectedProductIds.length || 0)
  )

  const featuredProducts: FeaturedProductsSettings = {
    sectionHeading: asString(
      productsRaw.sectionHeading,
      initialStoreTheme.featuredProducts.sectionHeading
    ),
    selectedProductIds,
    displayCount,
    enabled: asBoolean(
      productsRaw.enabled,
      initialStoreTheme.featuredProducts.enabled
    ),
  }

  const socialRaw = Array.isArray(footerRaw.socialLinks)
    ? footerRaw.socialLinks
    : []
  const socialLinks = socialRaw
    .map(sanitizeSocialLink)
    .filter((item): item is SocialLink => item !== null)

  const footer: FooterSettings = {
    description: asString(
      footerRaw.description,
      initialStoreTheme.footer.description
    ),
    socialLinks:
      socialLinks.length > 0
        ? socialLinks
        : initialStoreTheme.footer.socialLinks,
    copyrightText: asString(
      footerRaw.copyrightText,
      initialStoreTheme.footer.copyrightText
    ),
  }

  return {
    general,
    header,
    hero,
    featuredProducts,
    footer,
    sectionOrder: sanitizeSectionOrder(input.sectionOrder),
  }
}

function parseStoredTheme(raw: string): StoreTheme | null {
  const parsed = JSON.parse(raw) as unknown
  // support both versioned payload and raw theme (back-compat)
  if (isRecord(parsed) && "version" in parsed && "theme" in parsed) {
    const payload = parsed as StoredThemePayload
    if (
      typeof payload.version !== "number" ||
      !SUPPORTED_VERSIONS.has(payload.version)
    ) {
      return null
    }
    return sanitizeTheme(payload.theme)
  }
  return sanitizeTheme(parsed)
}

export function loadStoredTheme(): StoreTheme | null {
  if (typeof window === "undefined") return null
  try {
    let raw = window.localStorage.getItem(THEME_STORAGE_KEY)
    let isLegacy = false

    if (!raw) {
      raw = window.localStorage.getItem(LEGACY_THEME_STORAGE_KEY)
      isLegacy = raw !== null
    }
    if (!raw) return null

    const stored = parseStoredTheme(raw)
    if (!stored) {
      window.localStorage.removeItem(THEME_STORAGE_KEY)
      window.localStorage.removeItem(LEGACY_THEME_STORAGE_KEY)
      return null
    }

    if (isLegacy) {
      saveStoredTheme(stored)
      window.localStorage.removeItem(LEGACY_THEME_STORAGE_KEY)
    }

    return stored
  } catch {
    return null
  }
}

export function saveStoredTheme(theme: StoreTheme): void {
  if (typeof window === "undefined") return
  try {
    const payload: StoredThemePayload = { version: STORAGE_VERSION, theme }
    window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // ignore quota/private-mode errors; app should continue working
  }
}

export function clearStoredTheme(): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.removeItem(THEME_STORAGE_KEY)
    window.localStorage.removeItem(LEGACY_THEME_STORAGE_KEY)
  } catch {
    // ignore
  }
}
