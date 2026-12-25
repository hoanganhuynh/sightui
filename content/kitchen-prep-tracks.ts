import type { DetectionFrame } from "@/registry/sightui/lib/sightui"

// Tracked green/red cutting boards & cross-contamination hand alert for R2 demo/kitchen-prep.{mp4,webm} (12 fps, 5.0s).
export const KITCHEN_PREP_FRAMES: DetectionFrame[] = [
  {
    "time": 0.0,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.14,
          0.01,
          0.66,
          0.14
        ]
      }
    ]
  },
  {
    "time": 0.083,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.152,
          0.01,
          0.632,
          0.165
        ]
      }
    ]
  },
  {
    "time": 0.167,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.164,
          0.01,
          0.604,
          0.19
        ]
      }
    ]
  },
  {
    "time": 0.25,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.176,
          0.01,
          0.577,
          0.215
        ]
      }
    ]
  },
  {
    "time": 0.333,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.188,
          0.01,
          0.549,
          0.24
        ]
      }
    ]
  },
  {
    "time": 0.417,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.2,
          0.01,
          0.521,
          0.265
        ]
      }
    ]
  },
  {
    "time": 0.5,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.212,
          0.01,
          0.493,
          0.29
        ]
      }
    ]
  },
  {
    "time": 0.583,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.224,
          0.01,
          0.466,
          0.315
        ]
      }
    ]
  },
  {
    "time": 0.667,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.236,
          0.01,
          0.438,
          0.34
        ]
      }
    ]
  },
  {
    "time": 0.75,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.248,
          0.01,
          0.41,
          0.365
        ]
      }
    ]
  },
  {
    "time": 0.833,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.26,
          0.01,
          0.382,
          0.39
        ]
      }
    ]
  },
  {
    "time": 0.917,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.27,
          0.01,
          0.36,
          0.41
        ]
      }
    ]
  },
  {
    "time": 1.0,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.273,
          0.011,
          0.358,
          0.409
        ]
      }
    ]
  },
  {
    "time": 1.083,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.275,
          0.011,
          0.357,
          0.409
        ]
      }
    ]
  },
  {
    "time": 1.167,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.277,
          0.011,
          0.356,
          0.409
        ]
      }
    ]
  },
  {
    "time": 1.25,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.279,
          0.012,
          0.354,
          0.408
        ]
      }
    ]
  },
  {
    "time": 1.333,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.282,
          0.012,
          0.353,
          0.408
        ]
      }
    ]
  },
  {
    "time": 1.417,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.284,
          0.013,
          0.352,
          0.407
        ]
      }
    ]
  },
  {
    "time": 1.5,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.286,
          0.013,
          0.35,
          0.407
        ]
      }
    ]
  },
  {
    "time": 1.583,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.288,
          0.014,
          0.349,
          0.406
        ]
      }
    ]
  },
  {
    "time": 1.667,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.291,
          0.014,
          0.348,
          0.406
        ]
      }
    ]
  },
  {
    "time": 1.75,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.293,
          0.015,
          0.346,
          0.405
        ]
      }
    ]
  },
  {
    "time": 1.833,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.295,
          0.015,
          0.345,
          0.405
        ]
      }
    ]
  },
  {
    "time": 1.917,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.297,
          0.015,
          0.344,
          0.405
        ]
      }
    ]
  },
  {
    "time": 2.0,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.3,
          0.016,
          0.342,
          0.404
        ]
      }
    ]
  },
  {
    "time": 2.083,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.302,
          0.016,
          0.341,
          0.404
        ]
      }
    ]
  },
  {
    "time": 2.167,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.304,
          0.017,
          0.339,
          0.403
        ]
      }
    ]
  },
  {
    "time": 2.25,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.306,
          0.017,
          0.338,
          0.403
        ]
      }
    ]
  },
  {
    "time": 2.333,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.309,
          0.018,
          0.337,
          0.402
        ]
      }
    ]
  },
  {
    "time": 2.417,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.311,
          0.018,
          0.335,
          0.402
        ]
      }
    ]
  },
  {
    "time": 2.5,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.313,
          0.019,
          0.334,
          0.401
        ]
      }
    ]
  },
  {
    "time": 2.583,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.315,
          0.019,
          0.333,
          0.401
        ]
      }
    ]
  },
  {
    "time": 2.667,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.318,
          0.02,
          0.331,
          0.4
        ]
      }
    ]
  },
  {
    "time": 2.75,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.32,
          0.02,
          0.33,
          0.4
        ]
      }
    ]
  },
  {
    "time": 2.833,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.319,
          0.035,
          0.348,
          0.397
        ]
      }
    ]
  },
  {
    "time": 2.917,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.318,
          0.05,
          0.367,
          0.393
        ]
      }
    ]
  },
  {
    "time": 3.0,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.317,
          0.065,
          0.385,
          0.389
        ]
      }
    ]
  },
  {
    "time": 3.083,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.316,
          0.08,
          0.404,
          0.386
        ]
      }
    ]
  },
  {
    "time": 3.167,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.316,
          0.095,
          0.422,
          0.382
        ]
      }
    ]
  },
  {
    "time": 3.25,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.315,
          0.109,
          0.441,
          0.379
        ]
      }
    ]
  },
  {
    "time": 3.333,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "gloved hands \u00b7 ok",
        "confidence": 0.94,
        "box": [
          0.314,
          0.124,
          0.459,
          0.375
        ]
      }
    ]
  },
  {
    "time": 3.417,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.313,
          0.139,
          0.477,
          0.372
        ]
      }
    ]
  },
  {
    "time": 3.5,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.312,
          0.154,
          0.496,
          0.368
        ]
      }
    ]
  },
  {
    "time": 3.583,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.311,
          0.169,
          0.514,
          0.365
        ]
      }
    ]
  },
  {
    "time": 3.667,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.31,
          0.184,
          0.533,
          0.361
        ]
      }
    ]
  },
  {
    "time": 3.75,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.325,
          0.193,
          0.531,
          0.356
        ]
      }
    ]
  },
  {
    "time": 3.833,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.351,
          0.197,
          0.517,
          0.35
        ]
      }
    ]
  },
  {
    "time": 3.917,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.377,
          0.202,
          0.503,
          0.344
        ]
      }
    ]
  },
  {
    "time": 4.0,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.403,
          0.206,
          0.488,
          0.338
        ]
      }
    ]
  },
  {
    "time": 4.083,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.428,
          0.211,
          0.474,
          0.332
        ]
      }
    ]
  },
  {
    "time": 4.167,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.454,
          0.215,
          0.459,
          0.326
        ]
      }
    ]
  },
  {
    "time": 4.25,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.48,
          0.22,
          0.445,
          0.32
        ]
      }
    ]
  },
  {
    "time": 4.333,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.506,
          0.225,
          0.431,
          0.314
        ]
      }
    ]
  },
  {
    "time": 4.417,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.532,
          0.229,
          0.416,
          0.308
        ]
      }
    ]
  },
  {
    "time": 4.5,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.557,
          0.234,
          0.402,
          0.302
        ]
      }
    ]
  },
  {
    "time": 4.583,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.583,
          0.238,
          0.387,
          0.296
        ]
      }
    ]
  },
  {
    "time": 4.667,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.609,
          0.243,
          0.373,
          0.29
        ]
      }
    ]
  },
  {
    "time": 4.75,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.635,
          0.247,
          0.359,
          0.284
        ]
      }
    ]
  },
  {
    "time": 4.833,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.65,
          0.25,
          0.35,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4.917,
    "detections": [
      {
        "id": "board-green",
        "label": "veg board",
        "confidence": 0.95,
        "box": [
          0.09,
          0.17,
          0.55,
          0.72
        ]
      },
      {
        "id": "board-red",
        "label": "raw-meat board",
        "confidence": 0.96,
        "box": [
          0.7,
          0.17,
          0.3,
          0.69
        ]
      },
      {
        "id": "beef-1",
        "label": "raw beef",
        "confidence": 0.92,
        "box": [
          0.8,
          0.37,
          0.2,
          0.18
        ]
      },
      {
        "id": "hands-1",
        "label": "cross-board slip \u00b7 alert",
        "confidence": 0.94,
        "box": [
          0.65,
          0.25,
          0.35,
          0.28
        ]
      }
    ]
  }
]
