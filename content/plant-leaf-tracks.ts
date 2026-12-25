import type { DetectionFrame } from "@/registry/sightui/lib/sightui"

// Tracked greenhouse canopy & early blight spots for R2 demo/plant-leaf.{mp4,webm} (12 fps, 5.0s).
export const PLANT_LEAF_FRAMES: DetectionFrame[] = [
  {
    "time": 0.0,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.02,
          0.12,
          0.56,
          0.64
        ]
      }
    ]
  },
  {
    "time": 0.083,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.025,
          0.125,
          0.566,
          0.64
        ]
      }
    ]
  },
  {
    "time": 0.167,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.03,
          0.13,
          0.571,
          0.64
        ]
      }
    ]
  },
  {
    "time": 0.25,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.035,
          0.135,
          0.577,
          0.64
        ]
      }
    ]
  },
  {
    "time": 0.333,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.04,
          0.14,
          0.582,
          0.64
        ]
      }
    ]
  },
  {
    "time": 0.417,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.045,
          0.145,
          0.588,
          0.64
        ]
      }
    ]
  },
  {
    "time": 0.5,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.05,
          0.15,
          0.593,
          0.64
        ]
      }
    ]
  },
  {
    "time": 0.583,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.055,
          0.155,
          0.599,
          0.64
        ]
      }
    ]
  },
  {
    "time": 0.667,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.06,
          0.16,
          0.604,
          0.64
        ]
      }
    ]
  },
  {
    "time": 0.75,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.064,
          0.164,
          0.61,
          0.64
        ]
      }
    ]
  },
  {
    "time": 0.833,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.069,
          0.169,
          0.616,
          0.64
        ]
      }
    ]
  },
  {
    "time": 0.917,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.074,
          0.174,
          0.621,
          0.64
        ]
      }
    ]
  },
  {
    "time": 1.0,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.079,
          0.179,
          0.627,
          0.64
        ]
      }
    ]
  },
  {
    "time": 1.083,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.084,
          0.184,
          0.632,
          0.64
        ]
      }
    ]
  },
  {
    "time": 1.167,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.089,
          0.189,
          0.638,
          0.64
        ]
      }
    ]
  },
  {
    "time": 1.25,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.094,
          0.194,
          0.643,
          0.64
        ]
      }
    ]
  },
  {
    "time": 1.333,
    "detections": [
      {
        "id": "row-1",
        "label": "tomato canopy",
        "confidence": 0.92,
        "box": [
          0.099,
          0.199,
          0.649,
          0.64
        ]
      }
    ]
  },
  {
    "time": 1.417,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      }
    ]
  },
  {
    "time": 1.5,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 1.583,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 1.667,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 1.75,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 1.833,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 1.917,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 2.0,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 2.083,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 2.167,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 2.25,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 2.333,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 2.417,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 2.5,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 2.583,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 2.667,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 2.75,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 2.833,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 2.917,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 3.0,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 3.083,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 3.167,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 3.25,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 3.333,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 3.417,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 3.5,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 3.583,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 3.667,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 3.75,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 3.833,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 3.917,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 4.0,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 4.083,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 4.167,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 4.25,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 4.333,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 4.417,
    "detections": [
      {
        "id": "tomato-leaf",
        "label": "leaf \u00b7 early blight",
        "confidence": 0.96,
        "box": [
          0.09,
          0.25,
          0.9,
          0.72
        ]
      },
      {
        "id": "lesion-1",
        "label": "concentric spot",
        "confidence": 0.94,
        "box": [
          0.23,
          0.45,
          0.24,
          0.26
        ]
      },
      {
        "id": "lesion-2",
        "label": "yellowing margin",
        "confidence": 0.91,
        "box": [
          0.48,
          0.65,
          0.44,
          0.26
        ]
      }
    ]
  },
  {
    "time": 4.5,
    "detections": [
      {
        "id": "row-2",
        "label": "stem & fruit",
        "confidence": 0.93,
        "box": [
          0.42,
          0.15,
          0.55,
          0.8
        ]
      }
    ]
  },
  {
    "time": 4.583,
    "detections": [
      {
        "id": "row-2",
        "label": "stem & fruit",
        "confidence": 0.93,
        "box": [
          0.42,
          0.15,
          0.55,
          0.8
        ]
      }
    ]
  },
  {
    "time": 4.667,
    "detections": [
      {
        "id": "row-2",
        "label": "stem & fruit",
        "confidence": 0.93,
        "box": [
          0.42,
          0.15,
          0.55,
          0.8
        ]
      }
    ]
  },
  {
    "time": 4.75,
    "detections": [
      {
        "id": "row-2",
        "label": "stem & fruit",
        "confidence": 0.93,
        "box": [
          0.42,
          0.15,
          0.55,
          0.8
        ]
      }
    ]
  },
  {
    "time": 4.833,
    "detections": [
      {
        "id": "row-2",
        "label": "stem & fruit",
        "confidence": 0.93,
        "box": [
          0.42,
          0.15,
          0.55,
          0.8
        ]
      }
    ]
  },
  {
    "time": 4.917,
    "detections": [
      {
        "id": "row-2",
        "label": "stem & fruit",
        "confidence": 0.93,
        "box": [
          0.42,
          0.15,
          0.55,
          0.8
        ]
      }
    ]
  }
]
