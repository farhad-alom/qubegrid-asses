"use client"

import type { GeneralSettings, StorefrontSectionId } from "@/types/theme"
import {
  Field,
  SelectInput,
  SectionHeading,
  TextInput,
} from "@/components/editor/EditorField"
import { SectionOrderEditor } from "@/components/editor/SectionOrderEditor"

const FONT_OPTIONS = [
  { value: "Geist", label: "Geist (Default)" },
  { value: "Inter", label: "Inter" },
  { value: "DM Sans", label: "DM Sans" },
  { value: "Playfair Display", label: "Playfair Display" },
]

type GeneralEditorProps = {
  value: GeneralSettings
  sectionOrder: StorefrontSectionId[]
  onChange: (next: GeneralSettings) => void
  onSectionOrderChange: (next: StorefrontSectionId[]) => void
}

function normalizeHex(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) return trimmed
  return trimmed.startsWith("#") ? trimmed : `#${trimmed}`
}

function isHexColor(value: string): boolean {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(value.trim())
}

function ColorField({
  id,
  label,
  value,
  description,
  onChange,
}: {
  id: string
  label: string
  value: string
  description: string
  onChange: (value: string) => void
}) {
  const safePickerValue = isHexColor(value)
    ? value.length === 4
      ? `#${value[1]}${value[1]}${value[2]}${value[2]}${value[3]}${value[3]}`
      : value
    : "#000000"

  return (
    <Field label={label} htmlFor={id} description={description}>
      <div className="flex items-center gap-3">
        <div className="relative">
          <input
            type="color"
            aria-label={`${label} picker`}
            value={safePickerValue}
            onChange={(e) => onChange(e.target.value)}
            className="h-10 w-12 cursor-pointer rounded-xl border border-input bg-background p-1"
          />
        </div>
        <div className="relative min-w-0 flex-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 rounded-full border border-border/70"
            style={{
              backgroundColor: isHexColor(value) ? value : "transparent",
            }}
          />
          <TextInput
            id={id}
            value={value}
            onChange={(e) => onChange(normalizeHex(e.target.value))}
            placeholder="#1F2937"
            className="pl-9 font-mono text-[13px]"
            spellCheck={false}
            autoComplete="off"
          />
        </div>
      </div>
      {!isHexColor(value) && value.trim().length > 0 ? (
        <p className="text-xs text-amber-700">Use a hex color like #1F2937.</p>
      ) : null}
    </Field>
  )
}

export function GeneralEditor({
  value,
  sectionOrder,
  onChange,
  onSectionOrderChange,
}: GeneralEditorProps) {
  return (
    <div className="space-y-6">
      <SectionHeading
        title="Brand basics"
        description="Set the core identity and theme tokens used across your storefront."
      />

      <div className="space-y-4">
        <Field
          label="Store name"
          htmlFor="store-name"
          description="Shown in the header, footer, and preview details."
        >
          <TextInput
            id="store-name"
            value={value.storeName}
            onChange={(e) => onChange({ ...value, storeName: e.target.value })}
            placeholder="Your store name"
            maxLength={60}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <ColorField
            id="primary-color"
            label="Primary color"
            value={value.primaryColor}
            description="Used for key accents and prominent UI."
            onChange={(primaryColor) => onChange({ ...value, primaryColor })}
          />
          <ColorField
            id="secondary-color"
            label="Secondary color"
            value={value.secondaryColor}
            description="Used for highlights and supporting accents."
            onChange={(secondaryColor) =>
              onChange({ ...value, secondaryColor })
            }
          />
        </div>

        <Field
          label="Font family"
          htmlFor="font-family"
          description="Choose the typeface used across the storefront preview."
        >
          <SelectInput
            id="font-family"
            value={value.fontFamily}
            onChange={(e) => onChange({ ...value, fontFamily: e.target.value })}
          >
            {FONT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </SelectInput>
        </Field>

        <SectionOrderEditor
          value={sectionOrder}
          onChange={onSectionOrderChange}
        />
      </div>
    </div>
  )
}
