import type { DetectionFrame } from "@/registry/sightui/lib/sightui"

// Tracked knee angle, ankle height & seated posture for R2 demo/physio-knee.{mp4,webm} (12 fps, 5.0s).
export const PHYSIO_KNEE_FRAMES: DetectionFrame[] = [
  {
    "time": 0.0,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.45,
          0.37,
          0.29,
          0.49
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.25,
          0.82,
          0.32,
          0.11
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 0.083,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.41,
          0.354,
          0.35,
          0.477
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.228,
          0.784,
          0.309,
          0.113
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 0.167,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.37,
          0.337,
          0.41,
          0.465
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.206,
          0.747,
          0.298,
          0.115
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 0.25,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.33,
          0.321,
          0.469,
          0.452
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.185,
          0.711,
          0.287,
          0.118
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 0.333,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.291,
          0.305,
          0.529,
          0.439
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.163,
          0.675,
          0.277,
          0.121
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 0.417,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.251,
          0.288,
          0.589,
          0.427
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.141,
          0.639,
          0.266,
          0.124
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 0.5,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.211,
          0.272,
          0.649,
          0.414
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.12,
          0.603,
          0.255,
          0.126
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 0.583,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.171,
          0.256,
          0.708,
          0.401
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.098,
          0.567,
          0.244,
          0.129
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 0.667,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.131,
          0.239,
          0.768,
          0.388
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.076,
          0.53,
          0.233,
          0.132
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 0.75,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.091,
          0.223,
          0.828,
          0.376
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.054,
          0.494,
          0.222,
          0.134
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 0.833,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.052,
          0.207,
          0.888,
          0.363
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.033,
          0.458,
          0.211,
          0.137
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 0.917,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.011,
          0.191,
          0.948,
          0.35
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.011,
          0.421,
          0.2,
          0.14
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.0,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.01,
          0.191,
          0.95,
          0.35
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.01,
          0.412,
          0.2,
          0.143
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.083,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.01,
          0.192,
          0.95,
          0.35
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.01,
          0.404,
          0.2,
          0.145
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.167,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.01,
          0.193,
          0.95,
          0.35
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.01,
          0.396,
          0.2,
          0.148
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.25,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.01,
          0.194,
          0.95,
          0.35
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.01,
          0.387,
          0.2,
          0.151
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.333,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.01,
          0.195,
          0.95,
          0.35
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.01,
          0.379,
          0.2,
          0.154
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.417,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.01,
          0.195,
          0.95,
          0.35
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.01,
          0.371,
          0.2,
          0.156
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.5,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.01,
          0.196,
          0.95,
          0.35
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.01,
          0.363,
          0.2,
          0.159
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.583,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.01,
          0.197,
          0.95,
          0.35
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.01,
          0.354,
          0.2,
          0.162
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.667,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.01,
          0.198,
          0.95,
          0.35
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.01,
          0.346,
          0.2,
          0.165
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.75,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.01,
          0.199,
          0.95,
          0.35
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.01,
          0.338,
          0.2,
          0.167
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.833,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.011,
          0.201,
          0.948,
          0.35
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.011,
          0.332,
          0.2,
          0.17
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.917,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.051,
          0.217,
          0.889,
          0.363
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.032,
          0.376,
          0.211,
          0.164
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 2.0,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.089,
          0.233,
          0.832,
          0.376
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.052,
          0.421,
          0.222,
          0.159
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 2.083,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.128,
          0.25,
          0.774,
          0.389
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.073,
          0.465,
          0.233,
          0.153
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 2.167,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.168,
          0.266,
          0.716,
          0.401
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.094,
          0.509,
          0.244,
          0.148
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 2.25,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 155\u00b0 extending",
        "confidence": 0.96,
        "box": [
          0.206,
          0.282,
          0.658,
          0.414
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.115,
          0.554,
          0.255,
          0.143
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 2.333,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.245,
          0.298,
          0.6,
          0.427
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.136,
          0.598,
          0.266,
          0.137
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 2.417,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.284,
          0.315,
          0.542,
          0.439
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.157,
          0.643,
          0.277,
          0.132
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 2.5,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.323,
          0.331,
          0.484,
          0.452
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.177,
          0.687,
          0.287,
          0.126
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 2.583,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.362,
          0.347,
          0.426,
          0.465
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.198,
          0.731,
          0.298,
          0.121
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 2.667,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.401,
          0.364,
          0.368,
          0.477
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.219,
          0.776,
          0.309,
          0.115
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 2.75,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.44,
          0.38,
          0.31,
          0.49
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.24,
          0.82,
          0.32,
          0.11
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 2.833,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.405,
          0.347,
          0.364,
          0.489
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.223,
          0.76,
          0.307,
          0.115
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 2.917,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.369,
          0.313,
          0.419,
          0.488
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.206,
          0.698,
          0.295,
          0.119
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 3.0,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.334,
          0.279,
          0.473,
          0.487
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.188,
          0.638,
          0.282,
          0.124
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 3.083,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.299,
          0.246,
          0.527,
          0.486
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.171,
          0.577,
          0.269,
          0.128
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 3.167,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.263,
          0.212,
          0.582,
          0.485
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.154,
          0.516,
          0.257,
          0.133
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 3.25,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 168\u00b0 target",
        "confidence": 0.96,
        "box": [
          0.228,
          0.179,
          0.636,
          0.485
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.137,
          0.456,
          0.244,
          0.137
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 3.333,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 168\u00b0 target",
        "confidence": 0.96,
        "box": [
          0.193,
          0.146,
          0.69,
          0.484
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.12,
          0.395,
          0.231,
          0.142
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 3.417,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 168\u00b0 target",
        "confidence": 0.96,
        "box": [
          0.157,
          0.112,
          0.745,
          0.483
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.102,
          0.334,
          0.219,
          0.146
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 3.5,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 168\u00b0 target",
        "confidence": 0.96,
        "box": [
          0.122,
          0.078,
          0.799,
          0.482
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.085,
          0.274,
          0.206,
          0.151
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 3.583,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 168\u00b0 target",
        "confidence": 0.96,
        "box": [
          0.087,
          0.045,
          0.853,
          0.481
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.068,
          0.213,
          0.193,
          0.155
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 3.667,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 168\u00b0 target",
        "confidence": 0.96,
        "box": [
          0.051,
          0.011,
          0.908,
          0.48
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.051,
          0.152,
          0.18,
          0.16
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 3.75,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 168\u00b0 target",
        "confidence": 0.96,
        "box": [
          0.054,
          0.034,
          0.902,
          0.481
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.053,
          0.191,
          0.19,
          0.158
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 3.833,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 168\u00b0 target",
        "confidence": 0.96,
        "box": [
          0.057,
          0.058,
          0.894,
          0.483
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.056,
          0.233,
          0.2,
          0.156
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 3.917,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 168\u00b0 target",
        "confidence": 0.96,
        "box": [
          0.061,
          0.083,
          0.886,
          0.484
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.059,
          0.276,
          0.211,
          0.153
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 4.0,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 168\u00b0 target",
        "confidence": 0.96,
        "box": [
          0.065,
          0.107,
          0.878,
          0.486
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.062,
          0.318,
          0.221,
          0.151
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 4.083,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 168\u00b0 target",
        "confidence": 0.96,
        "box": [
          0.068,
          0.132,
          0.869,
          0.487
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.065,
          0.36,
          0.232,
          0.149
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 4.167,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 90\u00b0 rest",
        "confidence": 0.96,
        "box": [
          0.072,
          0.156,
          0.861,
          0.489
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.068,
          0.403,
          0.242,
          0.147
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 4.25,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 115\u00b0 lowering",
        "confidence": 0.96,
        "box": [
          0.076,
          0.181,
          0.853,
          0.49
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.071,
          0.445,
          0.253,
          0.144
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 4.333,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 115\u00b0 lowering",
        "confidence": 0.96,
        "box": [
          0.08,
          0.205,
          0.845,
          0.492
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.074,
          0.487,
          0.263,
          0.142
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 4.417,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 115\u00b0 lowering",
        "confidence": 0.96,
        "box": [
          0.083,
          0.23,
          0.837,
          0.493
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.077,
          0.53,
          0.273,
          0.14
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 4.5,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 115\u00b0 lowering",
        "confidence": 0.96,
        "box": [
          0.087,
          0.255,
          0.828,
          0.495
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.08,
          0.572,
          0.284,
          0.138
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 4.583,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 115\u00b0 lowering",
        "confidence": 0.96,
        "box": [
          0.091,
          0.279,
          0.82,
          0.496
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.083,
          0.615,
          0.294,
          0.136
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 4.667,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 115\u00b0 lowering",
        "confidence": 0.96,
        "box": [
          0.095,
          0.304,
          0.812,
          0.498
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.086,
          0.657,
          0.305,
          0.133
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 4.75,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 115\u00b0 lowering",
        "confidence": 0.96,
        "box": [
          0.098,
          0.328,
          0.804,
          0.499
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.089,
          0.7,
          0.315,
          0.131
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 4.833,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 115\u00b0 lowering",
        "confidence": 0.96,
        "box": [
          0.1,
          0.34,
          0.8,
          0.5
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.09,
          0.72,
          0.32,
          0.13
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  },
  {
    "time": 4.917,
    "detections": [
      {
        "id": "thigh-leg",
        "label": "knee \u00b7 115\u00b0 lowering",
        "confidence": 0.96,
        "box": [
          0.1,
          0.34,
          0.8,
          0.5
        ]
      },
      {
        "id": "ankle-1",
        "label": "ankle lift",
        "confidence": 0.93,
        "box": [
          0.09,
          0.72,
          0.32,
          0.13
        ]
      },
      {
        "id": "hand-rest",
        "label": "armrest posture",
        "confidence": 0.91,
        "box": [
          0.65,
          0.29,
          0.34,
          0.24
        ]
      }
    ]
  }
]
