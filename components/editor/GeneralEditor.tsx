"use client"

import type { GeneralSettings, StorefrontSectionId } from "@/types/theme"
import { Field, SelectInput, SectionHeading, TextInput } from "@/components/editor/EditorField"
import { StudioPresets } from "@/components/editor/StudioPresets"
import { SectionVisibilityOrder } from "@/components/editor/SectionVisibilityOrder"

const FONT_OPTIONS = [
  { value: "Manrope", label: "Manrope (Studio default)" },
  { value: "Geist", label: "Geist" },
  { value: "Inter", label: "Inter" },
  { value: "DM Sans", label: "DM Sans" },
  { value: "Playfair Display", label: "Playfair Display" },
]

type GeneralEditorProps = {
  value: GeneralSettings
  sectionOrder: StorefrontSectionId[]
  announcementEnabled: boolean
  heroEnabled: boolean
  featuredEnabled: boolean
  onChange: (next: GeneralSettings) => void
  onSectionOrderChange: (next: StorefrontSectionId[]) => void
  onAnnouncementEnabledChange: (enabled: boolean) => void
  onHeroEnabledChange: (enabled: boolean) => void
  onFeaturedEnabledChange: (enabled: boolean) => void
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
        <input
          type="color"
          aria-label={`${label} picker`}
          value={safePickerValue}
          onChange={(e) => onChange(e.target.value)}
          className="h-10 w-12 cursor-pointer rounded-[8px] border border-[#DDD3CA] bg-white p-1"
        />
        <div className="relative min-w-0 flex-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 rounded-full border border-[#D8CEC4]"
            style={{ backgroundColor: isHexColor(value) ? value : "transparent" }}
          />
          <TextInput
            id={id}
            value={value}
            onChange={(e) => onChange(normalizeHex(e.target.value))}
            placeholder="#9A3412"
            className="pl-9 font-mono text-[13px]"
            spellCheck={false}
            autoComplete="off"
          />
        </div>
      </div>
      {!isHexColor(value) && value.trim().length > 0 ? (
        <p className="text-[12px] text-amber-700">Use a hex color like #9A3412.</p>
      ) : null}
    </Field>
  )
}

export function GeneralEditor({
  value,
  sectionOrder,
  announcementEnabled,
  heroEnabled,
  featuredEnabled,
  onChange,
  onSectionOrderChange,
  onAnnouncementEnabledChange,
  onHeroEnabledChange,
  onFeaturedEnabledChange,
}: GeneralEditorProps) {
  return (
    <div className="space-y-5">
      <StudioPresets
        primary={value.primaryColor}
        secondary={value.secondaryColor}
        fontFamily={value.fontFamily}
        onApply={(patch) =>
          onChange({
            ...value,
            primaryColor: patch.primaryColor,
            secondaryColor: patch.secondaryColor,
            fontFamily: patch.fontFamily,
          })
        }
      />

      <div className="space-y-5 rounded-[10px] border border-[#DDD3CA] bg-white p-4 sm:p-5">
        <SectionHeading
          title="Brand identity"
          description="Set your store name, core colors, and storefront typography."
        />

        <div className="space-y-4">
          <Field
            label="Store name"
            htmlFor="store-name"
            description="Updates the storefront wordmark and footer copyright."
          >
            <TextInput
              id="store-name"
              value={value.storeName}
              onChange={(e) => onChange({ ...value, storeName: e.target.value })}
              placeholder="LumaForge"
              maxLength={60}
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <ColorField
              id="primary-color"
              label="Primary accent"
              value={value.primaryColor}
              description="Buttons, highlights, key accents."
              onChange={(primaryColor) => onChange({ ...value, primaryColor })}
            />
            <ColorField
              id="secondary-color"
              label="Secondary tone"
              value={value.secondaryColor}
              description="Supporting accents and labels."
              onChange={(secondaryColor) => onChange({ ...value, secondaryColor })}
            />
          </div>

          <Field
            label="Storefront typography"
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
        </div>
      </div>

      <SectionVisibilityOrder
        sectionOrder={sectionOrder}
        onSectionOrderChange={onSectionOrderChange}
        announcementEnabled={announcementEnabled}
        onAnnouncementEnabledChange={onAnnouncementEnabledChange}
        heroEnabled={heroEnabled}
        onHeroEnabledChange={onHeroEnabledChange}
        featuredEnabled={featuredEnabled}
        onFeaturedEnabledChange={onFeaturedEnabledChange}
      />
    </div>
  )
}
