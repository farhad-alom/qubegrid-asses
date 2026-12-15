"use client"

import { Plus, Trash2 } from "lucide-react"
import type { FooterSettings, SocialLink } from "@/types/theme"
import { Button } from "@/components/ui/button"
import {
  Field,
  SectionHeading,
  TextArea,
  TextInput,
} from "@/components/editor/EditorField"

type FooterEditorProps = {
  value: FooterSettings
  onChange: (next: FooterSettings) => void
}

function createSocialLink(index: number): SocialLink {
  return {
    id: `social-${Date.now()}-${index}`,
    platform: "New platform",
    url: "https://",
  }
}

export function FooterEditor({ value, onChange }: FooterEditorProps) {
  const updateSocial = (id: string, patch: Partial<SocialLink>) => {
    onChange({
      ...value,
      socialLinks: value.socialLinks.map((link) =>
        link.id === id ? { ...link, ...patch } : link
      ),
    })
  }

  const addSocial = () => {
    onChange({
      ...value,
      socialLinks: [
        ...value.socialLinks,
        createSocialLink(value.socialLinks.length + 1),
      ],
    })
  }

  const removeSocial = (id: string) => {
    onChange({
      ...value,
      socialLinks: value.socialLinks.filter((link) => link.id !== id),
    })
  }

  return (
    <div className="space-y-6">
      <SectionHeading
        title="Footer details"
        description="Add supporting brand copy, social destinations, and copyright information."
      />

      <div className="space-y-4">
        <Field
          label="Footer description"
          htmlFor="footer-description"
          description="A short brand statement shown in the footer."
        >
          <TextArea
            id="footer-description"
            value={value.description}
            onChange={(e) =>
              onChange({ ...value, description: e.target.value })
            }
            placeholder="Describe your brand in a sentence or two."
            rows={3}
          />
        </Field>

        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-foreground">
                Social media links
              </p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Add platforms and URLs. Links appear as social buttons in the
                footer.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addSocial}
            >
              <Plus className="h-4 w-4" />
              Add social link
            </Button>
          </div>

          <div className="space-y-3">
            {value.socialLinks.map((link, index) => (
              <div
                key={link.id}
                className="rounded-[10px] border border-[#DDD3CA] bg-[#FCFAF8] p-3"
              >
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Social {index + 1}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeSocial(link.id)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30 focus-visible:outline-none"
                    aria-label={`Remove ${link.platform || `social link ${index + 1}`}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field
                    label="Platform"
                    htmlFor={`social-platform-${link.id}`}
                  >
                    <TextInput
                      id={`social-platform-${link.id}`}
                      value={link.platform}
                      onChange={(e) =>
                        updateSocial(link.id, { platform: e.target.value })
                      }
                      placeholder="Instagram"
                    />
                  </Field>
                  <Field label="URL" htmlFor={`social-url-${link.id}`}>
                    <TextInput
                      id={`social-url-${link.id}`}
                      type="text"
                      value={link.url}
                      onChange={(e) =>
                        updateSocial(link.id, { url: e.target.value })
                      }
                      placeholder="https://instagram.com/yourbrand"
                      spellCheck={false}
                    />
                  </Field>
                </div>
              </div>
            ))}
            {value.socialLinks.length === 0 ? (
              <div className="rounded-[10px] border border-dashed border-[#D8CEC4] bg-[#FAF7F3] px-4 py-6 text-center text-sm text-muted-foreground">
                No social links yet. Add one to display it in the footer.
              </div>
            ) : null}
          </div>
        </div>

        <Field
          label="Copyright text"
          htmlFor="footer-copyright"
          description="Shown at the bottom of the footer."
        >
          <TextInput
            id="footer-copyright"
            value={value.copyrightText}
            onChange={(e) =>
              onChange({ ...value, copyrightText: e.target.value })
            }
            placeholder="© 2026 Your Store. All rights reserved."
          />
        </Field>
      </div>
    </div>
  )
}
