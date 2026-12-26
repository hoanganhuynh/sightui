/* eslint-disable @next/next/no-img-element */
"use client"

import type { ReactNode } from "react"
import { BadgeCheck, CircleHelp } from "lucide-react"
import { cn } from "@/lib/utils"

export type PersonFact = {
  id: string
  label: string
  value: string
  icon?: ReactNode
}

export type PersonCardProps = {
  name: string
  role?: string
  photo?: string
  verified?: boolean
  facts?: PersonFact[]
  action?: ReactNode
  variant?: "portrait" | "row"
  labels?: { verified?: string; unverified?: string }
  className?: string
}

const initialsOf = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")

function Badge({ verified, labels, className }: Pick<PersonCardProps, "verified" | "labels"> & { className?: string }) {
  if (verified === undefined) return null
  const text = verified ? (labels?.verified ?? "Verified") : (labels?.unverified ?? "Not verified")
  const Icon = verified ? BadgeCheck : CircleHelp
  return (
    <span role="img" aria-label={text} title={text} data-verified={verified} className={cn("inline-flex shrink-0", className)}>
      <Icon aria-hidden="true" className={cn("size-[18px]", verified && "fill-current [&>path:last-child]:stroke-[var(--badge-tick)]")} />
    </span>
  )
}

function Photo({ name, photo, className }: Pick<PersonCardProps, "name" | "photo"> & { className?: string }) {
  if (photo) return <img src={photo} alt="" loading="lazy" decoding="async" className={cn("object-cover", className)} />
  return (
    <span aria-hidden="true" className={cn("grid place-items-center bg-[linear-gradient(180deg,#3a3d40,#1d1f21)] font-semibold text-white/85", className)}>
      {initialsOf(name)}
    </span>
  )
}

/** Someone your own system already confirmed: staff on shift, a checked-in guest, a named patient. */
export function PersonCard({
  name,
  role,
  photo,
  verified,
  facts = [],
  action,
  variant = "portrait",
  labels,
  className,
}: PersonCardProps) {
  if (variant === "row") {
    return (
      <article data-person-card="row" className={cn("flex items-center gap-3", className)}>
        <Photo name={name} photo={photo} className="size-11 shrink-0 rounded-[14px] text-[14px] shadow-[0_0_0_1px_var(--border)]" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="flex items-center gap-1.5 text-[14px] font-semibold leading-tight text-foreground">
            <span className="truncate">{name}</span>
            <Badge verified={verified} labels={labels} className={verified ? "text-[var(--sight-active,#2563eb)] [--badge-tick:var(--background)]" : "text-[var(--sight-warning,#b45309)]"} />
          </span>
          <span className="truncate text-[12.5px] leading-snug text-muted-foreground">
            {[role, ...facts.map((f) => f.value)].filter(Boolean).join(" · ")}
          </span>
        </div>
        {action}
      </article>
    )
  }

  return (
    <article
      data-person-card="portrait"
      className={cn(
        "relative isolate flex aspect-[3/4] w-full max-w-[280px] flex-col justify-end overflow-hidden rounded-[26px] bg-[#1d1f21] text-white shadow-[0_0_0_5px_rgba(127,130,134,.16),0_0_0_6px_rgba(127,130,134,.14),0_24px_48px_-24px_rgba(0,0,0,.6)]",
        className
      )}
    >
      <Photo name={name} photo={photo} className="absolute inset-0 -z-10 h-full w-full text-[56px]" />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-[64%] bg-[linear-gradient(180deg,transparent,rgba(24,27,29,.62)_48%,rgba(24,27,29,.86))] backdrop-blur-md [mask-image:linear-gradient(180deg,transparent,#000_46%)]"
      />
      <div className="flex flex-col gap-1.5 p-4">
        <span className="flex items-center gap-1.5 text-[18px] font-semibold leading-tight tracking-[-0.01em]">
          {name}
          <Badge verified={verified} labels={labels} className={verified ? "text-white [--badge-tick:#1d1f21]" : "text-[#FFB84D]"} />
        </span>
        {role && <span className="text-pretty text-[13.5px] leading-snug text-white/85">{role}</span>}
        {(facts.length > 0 || action) && (
          <div className="flex items-center justify-between gap-3 pt-2">
            <dl className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
              {facts.map((fact) => (
                <div key={fact.id} className="flex items-center gap-1.5 text-[13px] font-medium tabular-nums [&_svg]:size-3.5">
                  <dt className={cn(fact.icon ? "text-white/80" : "text-white/75")}>
                    {fact.icon ? <span aria-hidden="true">{fact.icon}</span> : fact.label}
                    {fact.icon && <span className="sr-only">{fact.label}</span>}
                  </dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            {action}
          </div>
        )}
      </div>
    </article>
  )
}
