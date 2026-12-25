import type { Detection } from "@/registry/sightui/lib/sightui"

/**
 * Hand-calibrated detections for every still in /public/demo.
 * Coordinates are normalized [x, y, w, h] in 0–1 of the source image.
 */
export const SCENE_DETECTIONS = {
  nursing: [
    { id: "door-104", label: "Room 104 · open", confidence: 0.91, box: [0.24, 0.195, 0.08, 0.53] },
    { id: "door-105", label: "Room 105 · open", confidence: 0.9, box: [0.7225, 0.195, 0.078, 0.55] },
  ],
  retail: [
    { id: "p-1", label: "shopper", confidence: 0.93, box: [0.475, 0.613, 0.153, 0.387] },
    { id: "p-2", label: "shopper", confidence: 0.92, box: [0.314, 0.689, 0.139, 0.311] },
    { id: "p-3", label: "shopper", confidence: 0.9, box: [0.316, 0.378, 0.109, 0.324] },
    { id: "p-4", label: "shopper", confidence: 0.86, box: [0.37, 0.182, 0.078, 0.236] },
    { id: "staff-1", label: "cashier", confidence: 0.88, box: [0.53, 0.302, 0.083, 0.245] },
  ],
  gate: [
    { id: "truck-1", label: "box truck", confidence: 0.96, box: [0.119, 0.092, 0.605, 0.68] },
    { id: "gate-1", label: "exit gate", confidence: 0.93, box: [0.7, 0.495, 0.052, 0.195] },
  ],
  construction: [
    { id: "car-1", label: "pickup", confidence: 0.94, box: [0.05, 0.285, 0.258, 0.24] },
    { id: "gate-4", label: "gate", confidence: 0.88, box: [0.39, 0.075, 0.165, 0.205] },
    { id: "truck-2", label: "utility truck", confidence: 0.89, box: [0.558, 0.252, 0.224, 0.24] },
    { id: "worker-3", label: "worker · PPE", confidence: 0.91, box: [0.77, 0.455, 0.068, 0.26] },
    { id: "cone-5", label: "cone", confidence: 0.77, box: [0.884, 0.568, 0.034, 0.102] },
  ],
  dashcam: [
    { id: "cyclist-1", label: "cyclist", confidence: 0.93, box: [0.69, 0.411, 0.068, 0.3] },
  ],
  glasses: [
    { id: "sign-1", label: "no-entry sign", confidence: 0.96, box: [0.52, 0.163, 0.08, 0.153] },
  ],
  privacy: [
    { id: "face-1", label: "face", confidence: 0.94, box: [0.2532, 0.2128, 0.0472, 0.1075] },
    { id: "plate-1", label: "plate", confidence: 0.91, box: [0.7961, 0.6639, 0.0922, 0.0847] },
  ],
  fnb: [
    { id: "barista-1", label: "barista", confidence: 0.95, box: [0.258, 0.278, 0.195, 0.495] },
    { id: "cup-1", label: "iced drink", confidence: 0.92, box: [0.348, 0.798, 0.056, 0.138] },
    { id: "cup-2", label: "matcha", confidence: 0.91, box: [0.491, 0.672, 0.056, 0.125] },
    { id: "cups-3", label: "cups ×5", confidence: 0.89, box: [0.57, 0.492, 0.175, 0.22] },
    { id: "pos-1", label: "POS terminal", confidence: 0.94, box: [0.768, 0.195, 0.18, 0.25] },
  ],
} satisfies Record<string, Detection[]>
