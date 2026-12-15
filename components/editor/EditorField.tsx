"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type FieldLabelProps = {
  htmlFor: string
  children: React.ReactNode
  hint?: string
}

export function FieldLabel({ htmlFor, children, hint }: FieldLabelProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <label
        htmlFor={htmlFor}
        className="text-[13px] font-medium tracking-[0.01em] text-foreground"
      >
        {children}
      </label>
      {hint ? (
        <span className="text-[11px] text-muted-foreground">{hint}</span>
      ) : null}
    </div>
  )
}

type FieldProps = {
  label: string
  htmlFor: string
  hint?: string
  description?: string
  error?: string
  children: React.ReactNode
  className?: string
}

export function Field({
  label,
  htmlFor,
  hint,
  description,
  error,
  children,
  className,
}: FieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <FieldLabel htmlFor={htmlFor} hint={hint}>
        {label}
      </FieldLabel>
      {children}
      {description ? (
        <p className="text-[12px] leading-5 text-muted-foreground">
          {description}
        </p>
      ) : null}
      {error ? (
        <p className="text-[12px] leading-5 text-destructive">{error}</p>
      ) : null}
    </div>
  )
}

export const inputClassName =
  "flex h-10 w-full rounded-[8px] border border-[#DDD3CA] bg-[#FFFCFA] px-3 py-2 text-sm text-foreground shadow-none outline-none transition-[border-color,box-shadow,background-color] placeholder:text-muted-foreground/80 hover:border-[#C9B8AA] focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-50"

export const textareaClassName =
  "flex min-h-[96px] w-full rounded-[8px] border border-[#DDD3CA] bg-[#FFFCFA] px-3 py-2.5 text-sm leading-6 text-foreground shadow-none outline-none transition-[border-color,box-shadow,background-color] placeholder:text-muted-foreground/80 hover:border-[#C9B8AA] focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-primary/10 disabled:cursor-not-allowed disabled:opacity-50"

type TextInputProps = Omit<React.ComponentProps<"input">, "className"> & {
  className?: string
}

export function TextInput({ className, ...props }: TextInputProps) {
  return <input className={cn(inputClassName, className)} {...props} />
}

type TextAreaProps = Omit<React.ComponentProps<"textarea">, "className"> & {
  className?: string
}

export function TextArea({ className, ...props }: TextAreaProps) {
  return <textarea className={cn(textareaClassName, className)} {...props} />
}

type SelectInputProps = Omit<React.ComponentProps<"select">, "className"> & {
  className?: string
}

export function SelectInput({
  className,
  children,
  ...props
}: SelectInputProps) {
  return (
    <select
      className={cn(
        inputClassName,
        "appearance-none bg-[linear-gradient(45deg,transparent_50%,currentColor_50%),linear-gradient(135deg,currentColor_50%,transparent_50%)] bg-[size:5px_5px,5px_5px] bg-[position:calc(100%-18px)_calc(50%-2px),calc(100%-13px)_calc(50%-2px)] bg-no-repeat pr-9",
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
}

type ToggleRowProps = {
  id: string
  label: string
  description?: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}

export function ToggleRow({
  id,
  label,
  description,
  checked,
  onCheckedChange,
}: ToggleRowProps) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-[10px] border border-[#DDD3CA] bg-[#FBF7F3] px-4 py-3.5">
      <div className="min-w-0">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
        {description ? (
          <p className="mt-1 text-[12px] leading-5 text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          "relative mt-0.5 inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors focus-visible:ring-3 focus-visible:ring-primary/15 focus-visible:outline-none",
          checked ? "border-primary bg-primary" : "border-[#D8CEC4] bg-[#E7DDD3]"
        )}
      >
        <span
          className={cn(
            "pointer-events-none inline-block size-5 rounded-full bg-white shadow-sm ring-1 ring-black/5 transition-transform",
            checked ? "translate-x-5" : "translate-x-0.5"
          )}
        />
      </button>
    </div>
  )
}

type SectionHeadingProps = {
  title: string
  description: string
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div>
      <h3 className="font-display text-[1.7rem] leading-none font-semibold tracking-[-0.01em] text-foreground">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}

