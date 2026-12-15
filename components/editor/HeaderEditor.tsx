"use client"

import * as React from "react"
import { Plus, Trash2, Upload } from "lucide-react"
import type { HeaderSettings, NavigationItem } from "@/types/theme"
import {
  Field,
  SectionHeading,
  TextArea,
  TextInput,
  ToggleRow,
} from "@/components/editor/EditorField"
import { Button } from "@/components/ui/button"

type HeaderEditorProps = {
  value: HeaderSettings
  onChange: (next: HeaderSettings) => void
}

function createNavItem(index: number): NavigationItem {
  return {
    id: `nav-${Date.now()}-${index}`,
    label: "New link",
    href: "/",
  }
}

export function HeaderEditor({ value, onChange }: HeaderEditorProps) {
  const fileInputRef = React.useRef<HTMLInputElement | null>(null)
  const localObjectUrlRef = React.useRef<string | null>(null)

  React.useEffect(() => {
    return () => {
      if (localObjectUrlRef.current?.startsWith("blob:")) {
        URL.revokeObjectURL(localObjectUrlRef.current)
      }
    }
  }, [])

  const setLogoUrl = (logoUrl: string) => {
    onChange({ ...value, logoUrl })
  }

  const handleLocalLogo = (file: File | null) => {
    if (!file) return
    const nextUrl = URL.createObjectURL(file)
    const previous = localObjectUrlRef.current
    localObjectUrlRef.current = nextUrl
    setLogoUrl(nextUrl)
    if (previous && previous.startsWith("blob:") && previous !== nextUrl) {
      URL.revokeObjectURL(previous)
    }
  }

  const updateNav = (id: string, patch: Partial<NavigationItem>) => {
    onChange({
      ...value,
      navigation: value.navigation.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    })
  }

  const addNavItem = () => {
    onChange({
      ...value,
      navigation: [
        ...value.navigation,
        createNavItem(value.navigation.length + 1),
      ],
    })
  }

  const removeNavItem = (id: string) => {
    onChange({
      ...value,
      navigation: value.navigation.filter((item) => item.id !== id),
    })
  }

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Header & navigation"
        description="Control your logo, menu links, and the announcement message above the header."
      />

      <div className="space-y-4">
        <Field
          label="Logo URL"
          htmlFor="logo-url"
          description="Use a full URL or a local path. You can also pick a local image for preview (stored as a temporary browser URL)."
        >
          <div className="space-y-2">
            <TextInput
              id="logo-url"
              type="text"
              value={value.logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://example.com/logo.png"
              spellCheck={false}
            />
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  handleLocalLogo(e.target.files?.[0] ?? null)
                  e.currentTarget.value = ""
                }}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="h-4 w-4" />
                Upload local image
              </Button>
              {value.logoUrl ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setLogoUrl("")}
                >
                  Remove logo
                </Button>
              ) : null}
            </div>
          </div>
        </Field>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-foreground">
                Navigation menu
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Edit link labels and destinations. Add or remove items as
                needed.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addNavItem}
            >
              <Plus className="h-4 w-4" />
              Add link
            </Button>
          </div>

          <div className="space-y-3">
            {value.navigation.map((item, index) => (
              <div
                key={item.id}
                className="rounded-[10px] border border-[#DDD3CA] bg-[#FCFAF8] p-3"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Link {index + 1}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeNavItem(item.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"
                    aria-label={`Remove ${item.label || `link ${index + 1}`}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Label" htmlFor={`nav-label-${item.id}`}>
                    <TextInput
                      id={`nav-label-${item.id}`}
                      value={item.label}
                      onChange={(e) =>
                        updateNav(item.id, { label: e.target.value })
                      }
                      placeholder="Shop"
                    />
                  </Field>
                  <Field label="URL" htmlFor={`nav-href-${item.id}`}>
                    <TextInput
                      id={`nav-href-${item.id}`}
                      value={item.href}
                      onChange={(e) =>
                        updateNav(item.id, { href: e.target.value })
                      }
                      placeholder="/shop"
                      spellCheck={false}
                    />
                  </Field>
                </div>
              </div>
            ))}
            {value.navigation.length === 0 ? (
              <div className="rounded-[10px] border border-dashed border-[#D8CEC4] bg-[#FAF7F3] px-4 py-6 text-center text-sm text-muted-foreground">
                No navigation links yet. Add a link to show it in the header.
              </div>
            ) : null}
          </div>
        </div>

        <div className="space-y-3">
          <ToggleRow
            id="announcement-enabled"
            label="Show announcement bar"
            description="Display a short message above the store header."
            checked={value.announcementBar.enabled}
            onCheckedChange={(enabled) =>
              onChange({
                ...value,
                announcementBar: { ...value.announcementBar, enabled },
              })
            }
          />
          <Field
            label="Announcement text"
            htmlFor="announcement-text"
            description="Shown when the announcement bar is enabled."
          >
            <TextArea
              id="announcement-text"
              value={value.announcementBar.text}
              onChange={(e) =>
                onChange({
                  ...value,
                  announcementBar: {
                    ...value.announcementBar,
                    text: e.target.value,
                  },
                })
              }
              placeholder="Free shipping on orders over $75"
              rows={2}
              className="min-h-[72px]"
            />
          </Field>
        </div>
      </div>
    </div>
  )
}
