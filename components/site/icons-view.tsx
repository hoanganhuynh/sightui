"use client"

import { useDeferredValue, useMemo, useRef, useState, type KeyboardEvent } from "react"
import { CopyButton } from "@/components/site/copy-button"
import { SegIndicator } from "@/components/site/motion"
import { ViewfinderCorners } from "@/components/site/viewfinder-mark"
import {
  ICON_CATEGORIES,
  ICON_STYLES,
  iconComponentName,
  icons,
  type IconCategoryId,
  type IconEntry,
} from "@/content/icons"
import { useLang, type Lang } from "@/lib/i18n"
import { CloseIcon, DownloadIcon, SearchIcon, SightIcon, type SightIconVariant } from "@/registry/sightui/icons"
import { sightIconToSvg } from "@/registry/sightui/icons/to-svg"

const SIZES = [16, 24, 32, 48] as const
const PREVIEW_SIZES = [16, 20, 24, 32, 48] as const
const DEFAULT_ICON = "detection-frame"
const GRID_LINES = Array.from({ length: 23 }, (_, i) => i + 1)
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"

type IconSize = (typeof SIZES)[number]
type CategoryFilter = "all" | IconCategoryId

const TEXT = {
  en: {
    badge: "MIT · Free to use",
    title: "Icons",
    intro:
      "Icons drawn for apps that see: cameras, detection, tracking, privacy, and the things a camera looks at. Every icon comes in three styles and takes the colour of your text.",
    search: "Search icons",
    searchHint: "Try camera, helmet, blur…",
    clear: "Clear search",
    style: "Style",
    size: "Size",
    category: "Category",
    all: "All",
    styles: { linear: "Linear", bulk: "Bulk", bold: "Bold" },
    count: (n: number) => `${n} ${n === 1 ? "icon" : "icons"}`,
    emptyTitle: "No icon matches",
    emptyBody: "Try a shorter word, or look in all categories.",
    reset: "Show all icons",
    selected: "Selected icon",
    grid: "24 px grid",
    copyJsx: "Copy JSX",
    copySvg: "Copy SVG",
    copied: "Copied",
    download: "Download SVG",
    use: "Use in React",
  },
  vi: {
    badge: "MIT · Dùng miễn phí",
    title: "Biểu tượng",
    intro:
      "Bộ icon vẽ riêng cho ứng dụng camera AI: camera, nhận diện, theo dõi, riêng tư và những thứ camera nhìn thấy. Mỗi icon có ba kiểu và tự theo màu chữ của bạn.",
    search: "Tìm icon",
    searchHint: "Thử: camera, mũ, làm mờ…",
    clear: "Xóa từ khóa",
    style: "Kiểu",
    size: "Cỡ",
    category: "Nhóm",
    all: "Tất cả",
    styles: { linear: "Nét", bulk: "Hai tông", bold: "Đặc" },
    count: (n: number) => `${n} icon`,
    emptyTitle: "Không tìm thấy icon",
    emptyBody: "Thử từ ngắn hơn, hoặc tìm trong tất cả các nhóm.",
    reset: "Xem tất cả icon",
    selected: "Icon đang chọn",
    grid: "Lưới 24 px",
    copyJsx: "Chép JSX",
    copySvg: "Chép SVG",
    copied: "Đã chép",
    download: "Tải SVG",
    use: "Dùng trong React",
  },
} satisfies Record<Lang, unknown>

/** Lower case without accents, so "mu bao ho" finds "Mũ bảo hộ". */
function toSearchText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
}

const SEARCH_INDEX = new Map(
  icons.map((icon) => [icon.name, toSearchText(`${icon.name} ${icon.name.replaceAll("-", " ")} ${icon.en} ${icon.vi} ${icon.keywords}`)])
)

function findIcons(query: string, category: CategoryFilter): readonly IconEntry[] {
  const words = toSearchText(query).split(/\s+/).filter(Boolean)
  return icons.filter((icon) => {
    if (category !== "all" && icon.category !== category) return false
    const text = SEARCH_INDEX.get(icon.name) ?? ""
    return words.every((word) => text.includes(word))
  })
}

function toJsx(name: string, variant: SightIconVariant, size: number): string {
  const props = [variant === "linear" ? "" : ` variant="${variant}"`, size === 24 ? "" : ` size={${size}}`].join("")
  return `<${iconComponentName(name)}${props} />`
}

/** Arrow keys move between tiles, so each group is a single Tab stop. */
function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
  const tiles = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="option"]')]
  const index = tiles.indexOf(event.target as HTMLElement)
  if (index < 0) return

  const rowTop = tiles[0].offsetTop
  const columns = Math.max(1, tiles.filter((tile) => tile.offsetTop === rowTop).length)
  const steps: Record<string, number> = {
    ArrowRight: index + 1,
    ArrowLeft: index - 1,
    ArrowDown: index + columns,
    ArrowUp: index - columns,
    Home: 0,
    End: tiles.length - 1,
  }
  const next = steps[event.key]
  if (next === undefined) return
  event.preventDefault()
  tiles[next]?.focus()
}

function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: readonly { value: T; label: string }[]
  onChange: (value: T) => void
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className="sight-seg sight-surface inline-flex shrink-0 gap-0.5 rounded-full border border-border bg-card p-1"
    >
      <SegIndicator containerRef={ref} activeKey={`${value}-${options.map((option) => option.label).join()}`} />
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          data-seg-item=""
          aria-pressed={option.value === value}
          onClick={() => {
            onChange(option.value)
          }}
          className={`inline-flex h-9 items-center justify-center rounded-full px-2.5 text-[12px] font-medium tabular-nums sm:px-3 transition-colors duration-[250ms] sm:h-8 ${FOCUS} ${
            option.value === value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

function IconTile({
  icon,
  label,
  variant,
  size,
  isSelected,
  isTabStop,
  onSelect,
}: {
  icon: IconEntry
  label: string
  variant: SightIconVariant
  size: IconSize
  isSelected: boolean
  isTabStop: boolean
  onSelect: (name: string) => void
}) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={isSelected}
      tabIndex={isTabStop ? 0 : -1}
      onClick={() => {
        onSelect(icon.name)
      }}
      className={`relative flex h-[116px] min-w-0 flex-col items-center rounded-2xl px-2 pb-3 pt-3 transition-colors duration-150 ${FOCUS} ${
        isSelected ? "bg-secondary text-foreground" : "text-foreground hover:bg-secondary/70"
      }`}
    >
      {isSelected ? <ViewfinderCorners size={8} className="inset-1" /> : null}
      <span className="flex flex-1 items-center justify-center">
        <SightIcon art={icon.art} variant={variant} size={size} />
      </span>
      <span
        className={`line-clamp-2 h-7 max-w-full text-center text-[11px] leading-[14px] ${isSelected ? "text-foreground" : "text-muted-foreground"}`}
      >
        {label}
      </span>
    </button>
  )
}

function GridPreview({ icon, variant, caption }: { icon: IconEntry; variant: SightIconVariant; caption: string }) {
  return (
    <figure className="shrink-0 rounded-2xl border border-border bg-background pt-3">
      <div className="relative mx-auto aspect-square w-[clamp(108px,20dvh,216px)]">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="absolute inset-0 size-full text-foreground" fill="none">
          <g stroke="currentColor" strokeWidth="0.03" opacity="0.13">
            {GRID_LINES.map((at) => (
              <path key={at} d={`M${at} 0v24M0 ${at}h24`} />
            ))}
          </g>
          <g stroke="var(--sight-active)" strokeWidth="0.05" opacity="0.55">
            <rect x="2" y="2" width="20" height="20" rx="5" />
            <circle cx="12" cy="12" r="10" />
          </g>
        </svg>
        <SightIcon art={icon.art} variant={variant} className="absolute inset-0 size-full" />
      </div>
      <figcaption className="px-3 pb-2 pt-1 font-mono text-[11px] leading-4 text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  )
}

function Inspector({
  icon,
  lang,
  variant,
  size,
  onVariantChange,
}: {
  icon: IconEntry
  lang: Lang
  variant: SightIconVariant
  size: IconSize
  onVariantChange: (variant: SightIconVariant) => void
}) {
  const t = TEXT[lang]
  const jsx = toJsx(icon.name, variant, size)

  return (
    <aside
      aria-label={t.selected}
      className="sight-surface sticky top-20 hidden max-h-[calc(100dvh-6rem)] self-start flex-col gap-4 overflow-y-auto rounded-3xl border border-border bg-card p-4 lg:flex"
    >
      <GridPreview icon={icon} variant={variant} caption={t.grid} />

      <div className="flex min-w-0 flex-col gap-0.5 px-1">
        <h2 className="text-[19px] font-medium leading-tight tracking-[-0.02em] text-foreground">{icon[lang]}</h2>
        <p className="break-words font-mono text-[12px] text-muted-foreground">{iconComponentName(icon.name)}</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <CopyButton text={jsx} label={t.copyJsx} copiedLabel={t.copied} variant="primary" />
        <CopyButton text={sightIconToSvg(icon.art, variant, size)} label={t.copySvg} copiedLabel={t.copied} />
      </div>

      <div role="group" aria-label={t.style} className="grid grid-cols-3 gap-2">
        {ICON_STYLES.map((style) => (
          <button
            key={style}
            type="button"
            aria-pressed={style === variant}
            onClick={() => {
              onVariantChange(style)
            }}
            className={`flex flex-col items-center gap-2 rounded-2xl border px-2 pb-2 pt-3 text-[11px] font-medium transition-colors ${FOCUS} ${
              style === variant
                ? "border-foreground/40 bg-background text-foreground"
                : "border-border text-muted-foreground hover:bg-background hover:text-foreground"
            }`}
          >
            <SightIcon art={icon.art} variant={style} size={28} className="text-foreground" />
            {t.styles[style]}
          </button>
        ))}
      </div>

      <div aria-hidden="true" className="flex items-end justify-between rounded-2xl border border-border bg-background px-4 py-3">
        {PREVIEW_SIZES.map((px) => (
          <span key={px} className="flex flex-col items-center gap-2 font-mono text-[11px] tabular-nums text-muted-foreground">
            <SightIcon art={icon.art} variant={variant} size={px} className="text-foreground" />
            {px}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="px-1 text-[12px] font-medium text-muted-foreground">{t.use}</h3>
        <pre className="whitespace-pre-wrap break-words rounded-2xl border border-border bg-background p-3 font-mono text-[12px] leading-relaxed text-foreground">
          <code>{jsx}</code>
        </pre>
      </div>

      <a
        href={`/icons/sightui/${variant}/${icon.name}.svg`}
        download={`${icon.name}-${variant}.svg`}
        className={`inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground ${FOCUS}`}
      >
        <DownloadIcon size={16} />
        {t.download}
      </a>
    </aside>
  )
}

/** Small-screen version of the inspector: one bar with the icon and both copy actions. */
function CopyBar({ icon, lang, variant, size }: { icon: IconEntry; lang: Lang; variant: SightIconVariant; size: IconSize }) {
  const t = TEXT[lang]
  return (
    <aside
      aria-label={t.selected}
      className="sight-surface sticky bottom-3 z-20 flex items-center gap-2 rounded-3xl border border-border bg-popover p-2 shadow-lg lg:hidden"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-foreground">
        <SightIcon art={icon.art} variant={variant} size={26} />
      </span>
      <span className="min-w-0 flex-1 text-[13px] font-medium leading-tight text-foreground">
        <span className="line-clamp-2 max-[359px]:sr-only">{icon[lang]}</span>
      </span>
      <CopyButton text={toJsx(icon.name, variant, size)} label="JSX" copiedLabel={t.copied} variant="primary" className="px-3" />
      <CopyButton text={sightIconToSvg(icon.art, variant, size)} label="SVG" copiedLabel={t.copied} className="px-3" />
    </aside>
  )
}

function SearchField({ lang, query, onChange }: { lang: Lang; query: string; onChange: (query: string) => void }) {
  const t = TEXT[lang]
  const inputRef = useRef<HTMLInputElement | null>(null)
  return (
    <div className="relative min-w-0 flex-1 basis-full sm:basis-60">
      <SearchIcon size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
      <input
        ref={inputRef}
        type="text"
        role="searchbox"
        aria-label={t.search}
        placeholder={t.searchHint}
        value={query}
        onChange={(event) => onChange(event.target.value)}
        className={`sight-surface h-11 w-full rounded-full border border-input bg-card pl-11 pr-11 text-[16px] text-foreground placeholder:text-muted-foreground sm:text-[14px] ${FOCUS}`}
      />
      {query ? (
        <button
          type="button"
          aria-label={t.clear}
          onClick={() => {
            onChange("")
            inputRef.current?.focus()
          }}
          className={`absolute right-1 top-1 inline-flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground ${FOCUS}`}
        >
          <CloseIcon size={18} />
        </button>
      ) : null}
    </div>
  )
}

function CategoryChips({
  lang,
  value,
  onChange,
}: {
  lang: Lang
  value: CategoryFilter
  onChange: (value: CategoryFilter) => void
}) {
  const t = TEXT[lang]
  const options: { id: CategoryFilter; label: string; count: number }[] = [
    { id: "all", label: t.all, count: icons.length },
    ...ICON_CATEGORIES.map((category) => ({
      id: category.id,
      label: category[lang],
      count: icons.filter((icon) => icon.category === category.id).length,
    })),
  ]
  return (
    <div role="group" aria-label={t.category} className="sight-no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => {
            onChange(option.id)
          }}
          className={`inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-[12px] font-medium transition-colors sm:h-8 ${FOCUS} ${
            option.id === value
              ? "border-transparent bg-primary text-primary-foreground"
              : "border-border bg-card text-muted-foreground hover:text-foreground"
          }`}
        >
          {option.label}
          <span className="font-mono text-[11px] tabular-nums">{option.count}</span>
        </button>
      ))}
    </div>
  )
}

export function IconsView() {
  const lang = useLang()
  const t = TEXT[lang]
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<CategoryFilter>("all")
  const [variant, setVariant] = useState<SightIconVariant>("linear")
  const [size, setSize] = useState<IconSize>(32)
  const [selectedName, setSelectedName] = useState(DEFAULT_ICON)

  const deferredQuery = useDeferredValue(query)
  const found = useMemo(() => findIcons(deferredQuery, category), [deferredQuery, category])
  const selected = icons.find((icon) => icon.name === selectedName) ?? icons[0]
  const groups = ICON_CATEGORIES.map((group) => ({
    ...group,
    items: found.filter((icon) => icon.category === group.id),
  })).filter((group) => group.items.length > 0)

  return (
    <div className="sight-container-wide pb-10 pt-10 sm:pt-14">
      <header className="flex flex-col gap-4">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-[11px] font-medium text-muted-foreground">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--sight-rec)]" />
          {t.badge}
        </div>
        <h1 className="text-[38px] font-medium leading-[1.05] tracking-[-0.035em] text-foreground sm:text-[54px]">
          {t.title}
          <sup className="ml-2 font-mono text-[15px] font-medium tracking-normal text-muted-foreground">{icons.length}</sup>
        </h1>
        <p className="max-w-2xl text-pretty text-[16px] leading-relaxed text-muted-foreground">{t.intro}</p>
      </header>

      <div className="mt-8 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          <SearchField lang={lang} query={query} onChange={setQuery} />
          <Segmented
            label={t.style}
            value={variant}
            options={ICON_STYLES.map((style) => ({ value: style, label: t.styles[style] }))}
            onChange={setVariant}
          />
          <Segmented
            label={`${t.size} (px)`}
            value={size}
            options={SIZES.map((px) => ({ value: px, label: String(px) }))}
            onChange={setSize}
          />
        </div>
        <CategoryChips lang={lang} value={category} onChange={setCategory} />
      </div>

      <p role="status" className="sr-only">
        {t.count(found.length)}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-10">
          {groups.map((group) => {
            const tabStop = group.items.some((icon) => icon.name === selected.name) ? selected.name : group.items[0].name
            return (
              <section key={group.id} className="flex flex-col gap-3">
                <div className="flex items-baseline justify-between border-b border-border/70 pb-2.5">
                  <h2 id={`icons-${group.id}`} className="text-[17px] font-medium tracking-[-0.02em] text-foreground">
                    {group[lang]}
                  </h2>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">{t.count(group.items.length)}</span>
                </div>
                <div
                  role="listbox"
                  aria-labelledby={`icons-${group.id}`}
                  aria-orientation="horizontal"
                  onKeyDown={moveFocus}
                  className="grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] gap-1"
                >
                  {group.items.map((icon) => (
                    <IconTile
                      key={icon.name}
                      icon={icon}
                      label={icon[lang]}
                      variant={variant}
                      size={size}
                      isSelected={icon.name === selected.name}
                      isTabStop={icon.name === tabStop}
                      onSelect={setSelectedName}
                    />
                  ))}
                </div>
              </section>
            )
          })}

          {groups.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border px-6 py-16 text-center">
              <SearchIcon size={32} variant="bulk" className="text-muted-foreground" />
              <h2 className="text-[17px] font-medium text-foreground">{t.emptyTitle}</h2>
              <p className="text-[14px] text-muted-foreground">{t.emptyBody}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("")
                  setCategory("all")
                }}
                className={`inline-flex h-10 items-center rounded-full border border-border bg-card px-4 text-[13px] font-medium text-foreground hover:bg-muted ${FOCUS}`}
              >
                {t.reset}
              </button>
            </div>
          ) : null}
        </div>

        <Inspector icon={selected} lang={lang} variant={variant} size={size} onVariantChange={setVariant} />
        <CopyBar icon={selected} lang={lang} variant={variant} size={size} />
      </div>
    </div>
  )
}
