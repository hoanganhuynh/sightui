export type MuscleId =
  | "chest"
  | "shoulders"
  | "biceps"
  | "triceps"
  | "forearms"
  | "abs"
  | "obliques"
  | "traps"
  | "lats"
  | "lowerBack"
  | "glutes"
  | "quads"
  | "hamstrings"
  | "calves"

/** Order matters: it is the channel each muscle uses on the graphics card. */
export const MUSCLES: MuscleId[] = [
  "quads", "hamstrings", "calves", "glutes",
  "chest", "abs", "obliques", "lats",
  "shoulders", "biceps", "triceps", "forearms",
  "traps", "lowerBack",
]

export const MUSCLE_NAMES: Record<MuscleId, string> = {
  chest: "Chest",
  shoulders: "Shoulders",
  biceps: "Biceps",
  triceps: "Triceps",
  forearms: "Forearms",
  abs: "Abs",
  obliques: "Obliques",
  traps: "Traps",
  lats: "Lats",
  lowerBack: "Lower back",
  glutes: "Glutes",
  quads: "Quadriceps",
  hamstrings: "Hamstrings",
  calves: "Calves",
}

export type BodyRegion = "torso" | "thigh" | "shin" | "arm" | "forearm"

/** A place on the skin: how far along the body part (0 to 1), and the angle round it (0 front, 90 outside, 180 back). */
type Spot = [along: number, angle: number]

/** One muscle belly: a spindle lying on the skin from `from` to `to`, `radius` metres thick in the middle. */
export type Belly = { muscle: MuscleId; region: BodyRegion; from: Spot; to: Spot; radius: number }

const belly = (muscle: MuscleId, region: BodyRegion, from: Spot, to: Spot, radius: number): Belly => ({ muscle, region, from, to, radius })

/** Drawn for one side; the other side is mirrored. */
export const BELLIES: Belly[] = [
  belly("quads", "thigh", [0.14, 6], [0.86, 4], 0.04),
  belly("quads", "thigh", [0.2, 52], [0.9, 40], 0.038),
  belly("quads", "thigh", [0.46, -40], [0.95, -36], 0.033),
  belly("hamstrings", "thigh", [0.2, 156], [0.96, 134], 0.036),
  belly("hamstrings", "thigh", [0.2, 200], [0.96, 224], 0.036),
  belly("calves", "shin", [0.06, 206], [0.52, 204], 0.036),
  belly("calves", "shin", [0.06, 152], [0.48, 152], 0.034),
  belly("calves", "shin", [0.4, 180], [0.8, 180], 0.02),
  belly("glutes", "torso", [0.07, 128], [-0.13, 152], 0.088),
  belly("chest", "torso", [0.77, 52], [0.75, 9], 0.05),
  belly("chest", "torso", [0.69, 52], [0.65, 11], 0.046),
  belly("abs", "torso", [0.52, 8], [0.51, 25], 0.041),
  belly("abs", "torso", [0.38, 8], [0.375, 25], 0.041),
  belly("abs", "torso", [0.24, 8], [0.24, 24], 0.041),
  belly("abs", "torso", [0.13, 11], [-0.04, 9], 0.047),
  belly("obliques", "torso", [0.5, 56], [0.12, 40], 0.036),
  belly("obliques", "torso", [0.38, 80], [0.08, 72], 0.032),
  belly("lats", "torso", [0.74, 112], [0.3, 150], 0.056),
  belly("lats", "torso", [0.62, 134], [0.24, 164], 0.04),
  belly("traps", "torso", [1.02, 150], [0.92, 112], 0.04),
  belly("traps", "torso", [0.94, 158], [0.62, 174], 0.04),
  belly("lowerBack", "torso", [0.34, 170], [0.02, 170], 0.027),
  belly("shoulders", "arm", [-0.1, 30], [0.44, 62], 0.038),
  belly("shoulders", "arm", [-0.14, 92], [0.5, 90], 0.042),
  belly("shoulders", "arm", [-0.1, 150], [0.44, 118], 0.038),
  belly("biceps", "arm", [0.3, 8], [0.94, 2], 0.034),
  belly("triceps", "arm", [0.2, 158], [0.8, 172], 0.033),
  belly("triceps", "arm", [0.28, 206], [0.86, 192], 0.03),
  belly("forearms", "forearm", [0.02, 40], [0.62, 26], 0.03),
  belly("forearms", "forearm", [0.04, 140], [0.6, 130], 0.028),
]
