"use client"

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react"
import Link from "next/link"
import { WarningIcon } from "@/registry/sightui/icons"
import { InsightCard } from "@/registry/sightui/ui/insight-card"
import { PersonCard } from "@/registry/sightui/ui/person-card"
import { StatStrip } from "@/registry/sightui/ui/stat-strip"
import { StepChecklist } from "@/registry/sightui/ui/step-checklist"
import { SceneArt, sceneArtSlug, type SceneArtKey } from "@/components/site/hero-scene-art"
import { useLang } from "@/lib/i18n"

const STEP_MS = 3400
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect

type WallItem = { key: string; scene?: SceneArtKey; node: ReactNode }

/** Labels sit on the side nearest the headline, where the wall is never cut by the window edge. */
function sceneItem(scene: SceneArtKey, chipSide: "left" | "right"): WallItem {
  return { key: scene, scene, node: <SceneArt scene={scene} chipSide={chipSide} className="rounded-[15px]" /> }
}

/* ---------- One wall ---------- */

function useWallPosition(count: number, direction: 1 | -1, isRunning: boolean, delayMs: number) {
  // The list is rendered three times; staying in the middle copy leaves neighbours on both sides.
  const [state, setState] = useState({ index: count, isJump: true })

  useEffect(() => {
    if (!isRunning) return
    let interval = 0
    const step = () => setState((s) => ({ index: s.index + direction, isJump: false }))
    const timeout = window.setTimeout(() => {
      step()
      interval = window.setInterval(step, STEP_MS)
    }, delayMs)
    return () => {
      window.clearTimeout(timeout)
      window.clearInterval(interval)
    }
  }, [direction, isRunning, delayMs])

  const settle = () =>
    setState((s) => {
      if (s.index >= count && s.index < count * 2) return s
      return { index: s.index - direction * count, isJump: true }
    })

  return { ...state, settle }
}

function SceneWall({
  items,
  side,
  isRunning,
  delayMs,
}: {
  items: WallItem[]
  side: "left" | "right"
  isRunning: boolean
  delayMs: number
}) {
  const wallRef = useRef<HTMLDivElement | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)
  const { index, isJump, settle } = useWallPosition(items.length, side === "left" ? 1 : -1, isRunning, delayMs)

  useIsoLayoutEffect(() => {
    const wall = wallRef.current
    const list = listRef.current
    if (!wall || !list) return
    const center = () => {
      const item = list.children[index] as HTMLElement | undefined
      if (!item) return
      const y = wall.clientHeight / 2 - item.offsetTop - item.offsetHeight / 2
      list.style.transform = `translate3d(0, ${Math.round(y)}px, 0)`
    }
    center()
    const observer = new ResizeObserver(center)
    observer.observe(wall)
    observer.observe(list)
    return () => observer.disconnect()
  }, [index])

  return (
    <div className="sight-wall" data-side={side}>
      <div className="sight-wall-tilt">
        <div ref={wallRef} className="sight-wall-window">
          <div
            ref={listRef}
            className="sight-wall-list"
            data-jump={isJump}
            onTransitionEnd={(e) => {
              if (e.target === e.currentTarget) settle()
            }}
          >
            {[0, 1, 2].flatMap((copy) =>
              items.map((item, i) => {
                const position = copy * items.length + i
                return (
                  <div key={`${copy}-${item.key}`} className="sight-wall-item" data-active={position === index}>
                    {item.scene ? (
                      <Link href={`/use-cases/${sceneArtSlug(item.scene)}`} tabIndex={-1} className="block">
                        {item.node}
                      </Link>
                    ) : (
                      <div className="rounded-[15px] bg-card">{item.node}</div>
                    )}
                    <span className="sight-lock">
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Two tilted walls of real SightUI output beside the headline. Each one moves on by an item at a time and
 * the viewfinder locks onto whatever reaches the middle. Decorative: the gallery below links the same scenes.
 */
export function HeroSceneWalls({ isRunning }: { isRunning: boolean }) {
  const isVi = useLang() === "vi"

  const left: WallItem[] = [
    sceneItem("door", "right"),
    {
      key: "alert",
      node: (
        <InsightCard
          icon={<WarningIcon className="size-5 text-[var(--sight-warning)]" />}
          title={isVi ? "Cửa xe bên phải đang mở" : "Car door opening on the right"}
        >
          {isVi ? "Giữ khoảng cách với xe đang đỗ." : "Leave space beside the parked car."}
        </InsightCard>
      ),
    },
    sceneItem("leaf", "right"),
    {
      key: "steps",
      node: (
        <StepChecklist
          className="p-4"
          title={isVi ? "Kiểm tra cây" : "Crop inspection"}
          labels={isVi ? { done: "Xong", current: "Đang làm", todo: "Tiếp theo" } : undefined}
          steps={[
            { id: "scan", label: isVi ? "Quét lá" : "Scan leaf", state: "done" },
            { id: "spots", label: isVi ? "Đánh dấu đốm bệnh" : "Mark leaf spots", state: "done" },
            { id: "review", label: isVi ? "Xem lại ảnh" : "Review photo", state: "current" },
          ]}
        />
      ),
    },
    sceneItem("meal", "right"),
  ]

  const right: WallItem[] = [
    sceneItem("robot", "left"),
    {
      key: "machine",
      node: (
        <StatStrip items={[
          { id: "speed", label: isVi ? "Vận tốc" : "Speed", value: "0 m/s", progress: 0, tone: "warn" },
          { id: "range", label: isVi ? "Khoảng cách" : "Clearance", value: isVi ? "1,8 m" : "1.8 m", progress: 0.36, tone: "active" },
          { id: "power", label: isVi ? "Pin" : "Battery", value: "84%", progress: 0.84, tone: "ok" },
          { id: "mode", label: isVi ? "Trạng thái" : "Status", value: isVi ? "Đã dừng" : "Paused", tone: "warn" },
        ]} />
      ),
    },
    sceneItem("solar", "left"),
    {
      key: "crew",
      node: (
        <PersonCard
          className="p-4"
          variant="row"
          verified
          photo="/demo/faces/huynh-hoang-an.png"
          name={isVi ? "Huỳnh Hoàng Ẩn" : "Anthony Huynh"}
          role={isVi ? "Tổ trưởng bảo trì · Khu 05" : "Maintenance lead · Zone 05"}
        />
      ),
    },
    sceneItem("ball", "left"),
  ]

  return (
    <div aria-hidden="true" className="sight-walls" data-hero-walls="">
      <SceneWall items={left} side="left" isRunning={isRunning} delayMs={1800} />
      <SceneWall items={right} side="right" isRunning={isRunning} delayMs={3500} />
    </div>
  )
}
