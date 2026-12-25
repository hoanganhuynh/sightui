import type { DetectionFrame } from "@/registry/sightui/lib/sightui"

// Tracked goblet squat depth, knee alignment & floor weight for R2 demo/home-gym.{mp4,webm} (12 fps, 5.0s).
export const HOME_GYM_FRAMES: DetectionFrame[] = [
  {
    "time": 0.0,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.34,
          0.01,
          0.58,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.36,
          0.34,
          0.26,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 0.083,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.323,
          0.01,
          0.6,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.341,
          0.345,
          0.267,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 0.167,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.306,
          0.01,
          0.62,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.322,
          0.351,
          0.275,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 0.25,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.288,
          0.01,
          0.64,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.303,
          0.356,
          0.282,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 0.333,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.271,
          0.01,
          0.66,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.284,
          0.362,
          0.289,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 0.417,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.254,
          0.01,
          0.68,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.265,
          0.367,
          0.296,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 0.5,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.237,
          0.01,
          0.7,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.246,
          0.373,
          0.303,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 0.583,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.22,
          0.01,
          0.719,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.227,
          0.378,
          0.311,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 0.667,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.202,
          0.01,
          0.74,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.208,
          0.384,
          0.318,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 0.75,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.185,
          0.01,
          0.759,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.189,
          0.389,
          0.325,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 0.833,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.168,
          0.01,
          0.779,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.17,
          0.394,
          0.332,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 0.917,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.151,
          0.01,
          0.799,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.151,
          0.4,
          0.34,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 1.0,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.158,
          0.01,
          0.791,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.16,
          0.396,
          0.335,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 1.083,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.166,
          0.01,
          0.782,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.17,
          0.391,
          0.329,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 1.167,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.174,
          0.01,
          0.773,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.18,
          0.386,
          0.324,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 1.25,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.183,
          0.01,
          0.764,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.19,
          0.382,
          0.318,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 1.333,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.191,
          0.01,
          0.755,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.2,
          0.377,
          0.313,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 1.417,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.199,
          0.01,
          0.745,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.21,
          0.373,
          0.307,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 1.5,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.207,
          0.01,
          0.736,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.22,
          0.368,
          0.302,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 1.583,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.216,
          0.01,
          0.727,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.23,
          0.364,
          0.296,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 1.667,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.224,
          0.01,
          0.718,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.24,
          0.359,
          0.291,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 1.75,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.232,
          0.01,
          0.709,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.25,
          0.354,
          0.285,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 1.833,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.24,
          0.01,
          0.7,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.26,
          0.35,
          0.28,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 1.917,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.249,
          0.01,
          0.689,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.269,
          0.349,
          0.278,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 2.0,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.258,
          0.01,
          0.678,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.278,
          0.348,
          0.276,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 2.083,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.268,
          0.01,
          0.667,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.288,
          0.347,
          0.275,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 2.167,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.277,
          0.01,
          0.656,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.297,
          0.346,
          0.273,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 2.25,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.286,
          0.01,
          0.645,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.306,
          0.345,
          0.271,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 2.333,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.295,
          0.01,
          0.634,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.315,
          0.345,
          0.269,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 2.417,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.304,
          0.01,
          0.623,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.324,
          0.344,
          0.267,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 2.5,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.313,
          0.01,
          0.613,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.333,
          0.343,
          0.265,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 2.583,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.322,
          0.01,
          0.602,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.342,
          0.342,
          0.264,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 2.667,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.331,
          0.01,
          0.591,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.351,
          0.341,
          0.262,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 2.75,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.34,
          0.01,
          0.58,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.36,
          0.34,
          0.26,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 2.833,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.323,
          0.01,
          0.6,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.341,
          0.345,
          0.267,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 2.917,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.306,
          0.01,
          0.62,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.322,
          0.351,
          0.275,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 3.0,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.288,
          0.01,
          0.64,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.303,
          0.356,
          0.282,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 3.083,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.271,
          0.01,
          0.66,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.284,
          0.362,
          0.289,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 3.167,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.254,
          0.01,
          0.68,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.265,
          0.367,
          0.296,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 3.25,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.237,
          0.01,
          0.7,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.246,
          0.373,
          0.303,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 3.333,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.22,
          0.01,
          0.719,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.227,
          0.378,
          0.311,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 3.417,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.202,
          0.01,
          0.74,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.208,
          0.384,
          0.318,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 3.5,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.185,
          0.01,
          0.759,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.189,
          0.389,
          0.325,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 3.583,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.168,
          0.01,
          0.779,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.17,
          0.394,
          0.332,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 3.667,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.151,
          0.01,
          0.799,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.151,
          0.4,
          0.34,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 3.75,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.164,
          0.01,
          0.784,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.165,
          0.396,
          0.334,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 3.833,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.178,
          0.01,
          0.768,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.181,
          0.391,
          0.328,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 3.917,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.192,
          0.01,
          0.751,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.196,
          0.387,
          0.322,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.0,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.206,
          0.01,
          0.735,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.212,
          0.382,
          0.316,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.083,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.22,
          0.01,
          0.719,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.227,
          0.378,
          0.31,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.167,
    "detections": [
      {
        "id": "lifter-1",
        "label": "squat \u00b7 88\u00b0 depth",
        "confidence": 0.96,
        "box": [
          0.234,
          0.01,
          0.702,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.243,
          0.373,
          0.305,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.25,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.248,
          0.01,
          0.686,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.259,
          0.369,
          0.299,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.333,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.262,
          0.01,
          0.67,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.274,
          0.364,
          0.293,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.417,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.277,
          0.01,
          0.653,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.29,
          0.36,
          0.287,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.5,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.291,
          0.01,
          0.637,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.306,
          0.356,
          0.281,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.583,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.305,
          0.01,
          0.621,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.321,
          0.351,
          0.275,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.667,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.319,
          0.01,
          0.604,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.337,
          0.347,
          0.269,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.75,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.333,
          0.01,
          0.588,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.352,
          0.342,
          0.263,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.833,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.34,
          0.01,
          0.58,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.36,
          0.34,
          0.26,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.917,
    "detections": [
      {
        "id": "lifter-1",
        "label": "posture \u00b7 neutral",
        "confidence": 0.96,
        "box": [
          0.34,
          0.01,
          0.58,
          0.78
        ]
      },
      {
        "id": "knee-1",
        "label": "knee \u00b7 aligned",
        "confidence": 0.95,
        "box": [
          0.36,
          0.34,
          0.26,
          0.22
        ]
      },
      {
        "id": "db-floor",
        "label": "spare dumbbell",
        "confidence": 0.91,
        "box": [
          0.01,
          0.74,
          0.3,
          0.25
        ]
      }
    ]
  }
]
