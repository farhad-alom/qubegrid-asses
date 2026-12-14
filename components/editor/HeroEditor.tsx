"use client"

import type { HeroSettings } from "@/types/theme"
import {
  Field,
  SectionHeading,
  TextArea,
  TextInput,
  ToggleRow,
} from "@/components/editor/EditorField"

type HeroEditorProps = {
  value: HeroSettings
  onChange: (next: HeroSettings) => void
}

export function HeroEditor({ value, onChange }: HeroEditorProps) {
  return (
    <div className="space-y-6">
      <SectionHeading
        title="Hero section"
        description="Craft the main message visitors see first, including imagery and the primary call to action."
      />

      <div className="space-y-4">
        <ToggleRow
          id="hero-enabled"
          label="Show hero section"
          description="Turn off to hide the hero banner from the storefront preview."
          checked={value.enabled}
          onCheckedChange={(enabled) => onChange({ ...value, enabled })}
        />

        <Field
          label="Heading"
          htmlFor="hero-heading"
          description="The main headline for your hero banner."
        >
          <TextInput
            id="hero-heading"
            value={value.heading}
            onChange={(e) => onChange({ ...value, heading: e.target.value })}
            placeholder="Elevate your everyday essentials."
            maxLength={90}
          />
        </Field>

        <Field
          label="Subheading"
          htmlFor="hero-subheading"
          description="Supporting copy that appears below the headline."
        >
          <TextArea
            id="hero-subheading"
            value={value.subheading}
            onChange={(e) => onChange({ ...value, subheading: e.target.value })}
            placeholder="Describe your collection or value proposition."
            rows={3}
          />
        </Field>

        <Field
          label="Background image URL"
          htmlFor="hero-bg"
          description="Use a full URL or a local path like /Images/hero-banner.jpg."
        >
          <TextInput
            id="hero-bg"
            type="url"
            value={value.backgroundImage}
            onChange={(e) =>
              onChange({ ...value, backgroundImage: e.target.value })
            }
            placeholder="/Images/hero-banner.jpg"
            spellCheck={false}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Button text"
            htmlFor="hero-button-text"
            description="Primary call-to-action label."
          >
            <TextInput
              id="hero-button-text"
              value={value.buttonText}
              onChange={(e) =>
                onChange({ ...value, buttonText: e.target.value })
              }
              placeholder="Shop the collection"
              maxLength={40}
            />
          </Field>
          <Field
            label="Button URL"
            htmlFor="hero-button-url"
            description="Where the button should link."
          >
            <TextInput
              id="hero-button-url"
              value={value.buttonUrl}
              onChange={(e) =>
                onChange({ ...value, buttonUrl: e.target.value })
              }
              placeholder="/collections/new"
              spellCheck={false}
            />
          </Field>
        </div>
      </div>
    </div>
  )
}
