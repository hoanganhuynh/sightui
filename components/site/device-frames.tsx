/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react"
import { AirVent, Armchair, Fan, Map as MapIcon, Music, Volume2 } from "lucide-react"
import { CarIcon as CarFront, HomeIcon as House } from "@/registry/sightui/icons"
import { cn } from "@/lib/utils"

type DeviceFrameProps = {
  /** Fills the 16:9 screen area; give it `h-full w-full`. */
  children: ReactNode
  className?: string
}

/** Desktop UI on an iMac. The photo is 1214×1023 with a transparent backdrop; its screen sits at 31,30.5 · 1152×649.5. */
export function IMacFrame({
  children,
  className,
  inset = false,
}: DeviceFrameProps & {
  /** Breathing room for a mockup placed inside a bordered panel. */
  inset?: boolean
}) {
  const frame = (
    <div data-device-frame="imac" className={cn("relative isolate aspect-[1214/1023] w-full", className)}>
      <img
        src="/demo/imac-frame.webp"
        alt=""
        width={1214}
        height={1023}
        className="pointer-events-none absolute inset-0 h-full w-full select-none drop-shadow-[0_22px_30px_rgba(9,9,11,0.22)]"
      />
      <div
        data-device-screen=""
        className="absolute left-[2.553%] top-[2.981%] h-[63.49%] w-[94.893%] overflow-hidden bg-black"
      >
        {children}
      </div>
    </div>
  )
  return inset ? <div className="px-1 py-2 sm:px-4 sm:py-4 lg:px-7 lg:py-6">{frame}</div> : frame
}

const DOCK_ICONS = [House, CarFront, MapIcon, Music, Armchair, Fan, AirVent, Volume2]

/**
 * In-car UI on the centre screen. The photo is 1298×832; its screen sits at 140.5,80.5 · 1014.5×653, which is
 * taller than 16:9, so the car's own dock fills the strip under the picture. On narrow containers the crop
 * closes in to the bezel (88,29 · 1122×770) to keep the picture as large as possible.
 */
export function CarScreenFrame({ children, className }: DeviceFrameProps) {
  return (
    <div className={cn("@container w-full", className)}>
      <div data-device-frame="car" className="relative isolate aspect-[1122/770] w-full overflow-hidden rounded-2xl bg-[#0b0b0d] @xl:aspect-[1298/832]">
        <div className="absolute left-[-7.843%] top-[-3.766%] aspect-[1298/832] w-[115.686%] @xl:left-0 @xl:top-0 @xl:w-full">
          <img
            src="/demo/car-screen-frame.webp"
            alt=""
            width={1298}
            height={832}
            className="pointer-events-none absolute inset-0 h-full w-full select-none"
          />
          <div
            data-device-screen=""
            className="absolute left-[10.824%] top-[9.675%] flex h-[78.486%] w-[78.159%] flex-col overflow-hidden rounded-[0.9cqw] bg-[#0b0b0d]"
          >
            <div className="relative aspect-video w-full shrink-0">{children}</div>
            <div
              aria-hidden="true"
              className="flex min-h-0 flex-1 items-center justify-between border-t border-white/10 bg-[#131317] px-[4%] text-zinc-400"
            >
              {DOCK_ICONS.map((Icon, i) => (
                <Icon
                  key={i}
                  strokeWidth={1.6}
                  className={cn("size-[2.5cqw]", i === 1 && "text-zinc-50")}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
