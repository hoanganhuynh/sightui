"use client"

import { useMemo } from "react"
import { LazyBodyMap3D } from "@/components/site/lazy-3d"
import { MUSCLE_NAMES_VI } from "@/content/i18n/muscles-vi"
import { useTr } from "@/demos/tr"
import type { Control, DemoValues } from "@/demos/types"
import type { BodyPoseName } from "@/registry/sightui/lib/body-pose"
import type { BodyJointNote, MuscleLoad } from "@/registry/sightui/ui/body-map-3d"

type Exercise = { loads: MuscleLoad[]; joint?: BodyJointNote["joint"]; note?: [en: string, vi: string] }

const EXERCISES: Record<Exclude<BodyPoseName, "stand" | "seated">, Exercise> = {
  squat: { loads: [{ muscle: "quads", load: 0.78, isPinned: true }, { muscle: "glutes", load: 0.62, isPinned: true }, { muscle: "hamstrings", load: 0.4 }, { muscle: "calves", load: 0.25 }], joint: "kneeLeft", note: ["Knee 96°", "Gối 96°"] },
  lunge: { loads: [{ muscle: "quads", load: 0.82, isPinned: true }, { muscle: "glutes", load: 0.7 }, { muscle: "hamstrings", load: 0.45 }], joint: "kneeLeft", note: ["Knee over toes", "Gối ngay trên mũi chân"] },
  hinge: { loads: [{ muscle: "hamstrings", load: 0.85, isPinned: true }, { muscle: "glutes", load: 0.7 }, { muscle: "lowerBack", load: 0.55, isPinned: true }] },
  press: { loads: [{ muscle: "shoulders", load: 0.88, isPinned: true }, { muscle: "triceps", load: 0.6 }, { muscle: "abs", load: 0.3 }] },
  plank: { loads: [{ muscle: "abs", load: 0.8, isPinned: true }, { muscle: "shoulders", load: 0.5 }, { muscle: "quads", load: 0.3 }] },
  legRaise: { loads: [{ muscle: "quads", load: 0.6, side: "left", isPinned: true }, { muscle: "abs", load: 0.35 }] },
  swing: { loads: [{ muscle: "shoulders", load: 0.72, side: "right", isPinned: true }, { muscle: "obliques", load: 0.65 }, { muscle: "forearms", load: 0.5 }, { muscle: "quads", load: 0.4 }] },
}

export const controls: Control[] = [
  { name: "exercise", label: "Exercise", type: "select", options: Object.keys(EXERCISES), default: "squat" },
  { name: "facing", label: "Facing", type: "select", options: ["three-quarter", "front", "back", "left", "right"], default: "three-quarter" },
  { name: "colour", label: "Colour", type: "select", options: ["warm", "cool"], default: "warm" },
]

const COLOURS: Record<string, [string, string]> = { warm: ["#FFB36B", "#FF4A1C"], cool: ["#9BE7FF", "#2E7BFF"] }

export function Demo({ values }: { values: DemoValues }) {
  const t = useTr()
  const isVi = t("en", "vi") === "vi"
  const pose = String(values.exercise ?? "squat") as keyof typeof EXERCISES
  const exercise = EXERCISES[pose] ?? EXERCISES.squat
  const joints = useMemo<BodyJointNote[]>(
    () => (exercise.joint && exercise.note ? [{ joint: exercise.joint, text: exercise.note[isVi ? 1 : 0] }] : []),
    [exercise, isVi]
  )
  return (
    <LazyBodyMap3D
      pose={pose}
      loads={exercise.loads}
      joints={joints}
      facing={values.facing as "front"}
      accent={COLOURS[String(values.colour)] ?? COLOURS.warm}
      names={isVi ? MUSCLE_NAMES_VI : undefined}
      label={t("3D body doing the exercise", "Cơ thể 3D đang tập")}
      hint={t("Drag to turn", "Kéo để xoay")}
      className="mx-auto aspect-[4/5] max-w-[560px]"
    />
  )
}
