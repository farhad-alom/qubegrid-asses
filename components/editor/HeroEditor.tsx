"use client"

import * as React from "react"
import { Upload } from "lucide-react"
import type { HeroSettings } from "@/types/theme"
import {
  Field,
  SectionHeading,
  TextArea,
  TextInput,
  ToggleRow,
} from "@/components/editor/EditorField"
import { Button } from "@/components/ui/button"

type HeroEditorProps = {
  value: HeroSettings
  onChange: (next: HeroSettings) => void
}

export function HeroEditor({ value, onChange }: HeroEditorProps) {
  const fileInputRef = React.useRef<HTMLInputElement | null>(null)
  const localObjectUrlRef = React.useRef<string | null>(null)

  React.useEffect(() => {
    return () => {
      if (localObjectUrlRef.current?.startsWith("blob:")) {
        URL.revokeObjectURL(localObjectUrlRef.current)
      }
    }
  }, [])

  const setBackgroundImage = (backgroundImage: string) => {
    onChange({ ...value, backgroundImage })
  }

  const handleLocalImage = (file: File | null) => {
    if (!file) return
    const nextUrl = URL.createObjectURL(file)
    const previous = localObjectUrlRef.current
    localObjectUrlRef.current = nextUrl
    setBackgroundImage(nextUrl)
    if (previous && previous.startsWith("blob:") && previous !== nextUrl) {
      URL.revokeObjectURL(previous)
    }
  }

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
          description="Use a full URL or a local path. You can also pick a local image for preview (temporary browser URL)."
        >
          <div className="space-y-2">
            <TextInput
              id="hero-bg"
              type="text"
              value={value.backgroundImage}
              onChange={(e) => setBackgroundImage(e.target.value)}
              placeholder="/Images/hero-banner.jpg"
              spellCheck={false}
            />
            <div className="flex flex-wrap items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  handleLocalImage(e.target.files?.[0] ?? null)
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
              {value.backgroundImage ? (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setBackgroundImage("")}
                >
                  Remove image
                </Button>
              ) : null}
            </div>
          </div>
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
