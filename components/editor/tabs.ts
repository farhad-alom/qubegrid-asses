export type EditorTab = "general" | "header" | "hero" | "products" | "footer"

export type TabItem = {
  id: EditorTab
  label: string
  description: string
}

export const EDITOR_TABS: TabItem[] = [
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
