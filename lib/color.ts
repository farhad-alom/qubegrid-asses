import { cn } from "@/lib/utils"

export function cnJoin(...values: Array<string | false | null | undefined>) {
  return cn(values)
}

export function getReadableTextColor(hexColor: string): "#FFFFFF" | "#111827" {
  const normalized = hexColor.replace("#", "").trim()
  const hex =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => char + char)
          .join("")
      : normalized

  if (!/^[0-9a-fA-F]{6}$/.test(hex)) {
    return "#FFFFFF"
  }

  const r = parseInt(hex.slice(0, 2), 16)
  const g = parseInt(hex.slice(2, 4), 16)
  const b = parseInt(hex.slice(4, 6), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255

  return luminance > 0.62 ? "#111827" : "#FFFFFF"
}
