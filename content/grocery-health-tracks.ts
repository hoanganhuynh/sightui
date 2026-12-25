import type { DetectionFrame } from "@/registry/sightui/lib/sightui"

// Tracked shelf jars with OCR ingredient & allergen health warnings for R2 demo/grocery-health.{mp4,webm} (12 fps, 5.0s).
export const GROCERY_HEALTH_FRAMES: DetectionFrame[] = [
  {
    "time": 0,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.02,
          0.15,
          0.15,
          0.2
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.18,
          0.16,
          0.14,
          0.19
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.35,
          0.18,
          0.18,
          0.16
        ]
      }
    ]
  },
  {
    "time": 0.083,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.022,
          0.152,
          0.158,
          0.208
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.192,
          0.162,
          0.151,
          0.198
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.372,
          0.182,
          0.185,
          0.17
        ]
      }
    ]
  },
  {
    "time": 0.167,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.025,
          0.155,
          0.167,
          0.215
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.204,
          0.165,
          0.161,
          0.207
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.394,
          0.183,
          0.191,
          0.18
        ]
      }
    ]
  },
  {
    "time": 0.25,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.027,
          0.157,
          0.175,
          0.223
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.216,
          0.167,
          0.172,
          0.215
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.416,
          0.185,
          0.196,
          0.19
        ]
      }
    ]
  },
  {
    "time": 0.333,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.029,
          0.159,
          0.183,
          0.23
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.228,
          0.169,
          0.182,
          0.223
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.438,
          0.186,
          0.201,
          0.199
        ]
      }
    ]
  },
  {
    "time": 0.417,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.031,
          0.161,
          0.192,
          0.238
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.241,
          0.171,
          0.193,
          0.232
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.46,
          0.188,
          0.207,
          0.209
        ]
      }
    ]
  },
  {
    "time": 0.5,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.034,
          0.164,
          0.2,
          0.245
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.253,
          0.174,
          0.204,
          0.24
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.482,
          0.189,
          0.212,
          0.219
        ]
      }
    ]
  },
  {
    "time": 0.583,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.036,
          0.166,
          0.208,
          0.253
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.265,
          0.176,
          0.214,
          0.248
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.504,
          0.191,
          0.217,
          0.229
        ]
      }
    ]
  },
  {
    "time": 0.667,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.038,
          0.168,
          0.217,
          0.261
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.277,
          0.178,
          0.225,
          0.257
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.526,
          0.192,
          0.222,
          0.239
        ]
      }
    ]
  },
  {
    "time": 0.75,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.04,
          0.17,
          0.225,
          0.268
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.289,
          0.18,
          0.235,
          0.265
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.548,
          0.194,
          0.228,
          0.249
        ]
      }
    ]
  },
  {
    "time": 0.833,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.043,
          0.173,
          0.233,
          0.276
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.301,
          0.183,
          0.246,
          0.273
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.57,
          0.195,
          0.233,
          0.258
        ]
      }
    ]
  },
  {
    "time": 0.917,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.045,
          0.175,
          0.242,
          0.283
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.313,
          0.185,
          0.257,
          0.282
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.592,
          0.197,
          0.238,
          0.268
        ]
      }
    ]
  },
  {
    "time": 1,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.047,
          0.177,
          0.25,
          0.291
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.325,
          0.187,
          0.267,
          0.29
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.614,
          0.198,
          0.244,
          0.278
        ]
      }
    ]
  },
  {
    "time": 1.083,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.95,
        "box": [
          0.05,
          0.18,
          0.258,
          0.298
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.96,
        "box": [
          0.338,
          0.19,
          0.278,
          0.298
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.93,
        "box": [
          0.636,
          0.2,
          0.249,
          0.288
        ]
      }
    ]
  },
  {
    "time": 1.167,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.049,
          0.191,
          0.279,
          0.31
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.349,
          0.201,
          0.28,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.629,
          0.211,
          0.24,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.153,
          0.62,
          0.26,
          0.26
        ]
      }
    ]
  },
  {
    "time": 1.25,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.048,
          0.192,
          0.279,
          0.31
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.347,
          0.202,
          0.28,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.627,
          0.212,
          0.241,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.156,
          0.621,
          0.26,
          0.26
        ]
      }
    ]
  },
  {
    "time": 1.333,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.048,
          0.193,
          0.278,
          0.309
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.345,
          0.202,
          0.279,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.625,
          0.212,
          0.241,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.16,
          0.621,
          0.26,
          0.259
        ]
      }
    ]
  },
  {
    "time": 1.417,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.047,
          0.194,
          0.278,
          0.309
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.343,
          0.203,
          0.279,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.623,
          0.213,
          0.242,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.163,
          0.622,
          0.26,
          0.259
        ]
      }
    ]
  },
  {
    "time": 1.5,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.046,
          0.195,
          0.277,
          0.309
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.342,
          0.204,
          0.279,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.622,
          0.214,
          0.242,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.167,
          0.622,
          0.26,
          0.259
        ]
      }
    ]
  },
  {
    "time": 1.583,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.045,
          0.196,
          0.276,
          0.309
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.34,
          0.205,
          0.279,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.62,
          0.215,
          0.243,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.17,
          0.623,
          0.26,
          0.259
        ]
      }
    ]
  },
  {
    "time": 1.667,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.044,
          0.197,
          0.276,
          0.309
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.338,
          0.206,
          0.279,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.618,
          0.216,
          0.243,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.174,
          0.623,
          0.26,
          0.259
        ]
      }
    ]
  },
  {
    "time": 1.75,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.043,
          0.198,
          0.275,
          0.308
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.336,
          0.207,
          0.278,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.616,
          0.217,
          0.243,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.177,
          0.623,
          0.26,
          0.258
        ]
      }
    ]
  },
  {
    "time": 1.833,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.042,
          0.2,
          0.274,
          0.308
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.335,
          0.208,
          0.278,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.615,
          0.218,
          0.244,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.18,
          0.624,
          0.26,
          0.258
        ]
      }
    ]
  },
  {
    "time": 1.917,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.042,
          0.201,
          0.274,
          0.308
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.333,
          0.208,
          0.278,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.613,
          0.218,
          0.244,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.184,
          0.624,
          0.26,
          0.258
        ]
      }
    ]
  },
  {
    "time": 2,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.041,
          0.202,
          0.273,
          0.308
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.331,
          0.209,
          0.278,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.611,
          0.219,
          0.245,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.187,
          0.625,
          0.26,
          0.258
        ]
      }
    ]
  },
  {
    "time": 2.083,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.04,
          0.203,
          0.272,
          0.307
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.33,
          0.21,
          0.277,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.61,
          0.22,
          0.245,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.191,
          0.625,
          0.26,
          0.257
        ]
      }
    ]
  },
  {
    "time": 2.167,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.039,
          0.204,
          0.272,
          0.307
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.328,
          0.211,
          0.277,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.608,
          0.221,
          0.246,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.194,
          0.626,
          0.26,
          0.257
        ]
      }
    ]
  },
  {
    "time": 2.25,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.038,
          0.205,
          0.271,
          0.307
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.326,
          0.212,
          0.277,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.606,
          0.222,
          0.246,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.198,
          0.626,
          0.26,
          0.257
        ]
      }
    ]
  },
  {
    "time": 2.333,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.037,
          0.206,
          0.27,
          0.307
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.324,
          0.213,
          0.277,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.604,
          0.223,
          0.246,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.201,
          0.626,
          0.26,
          0.257
        ]
      }
    ]
  },
  {
    "time": 2.417,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.036,
          0.207,
          0.27,
          0.307
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.323,
          0.214,
          0.277,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.603,
          0.224,
          0.247,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.205,
          0.627,
          0.26,
          0.257
        ]
      }
    ]
  },
  {
    "time": 2.5,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.035,
          0.208,
          0.269,
          0.306
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.321,
          0.215,
          0.276,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.601,
          0.225,
          0.247,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.208,
          0.627,
          0.26,
          0.256
        ]
      }
    ]
  },
  {
    "time": 2.583,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.035,
          0.209,
          0.268,
          0.306
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.319,
          0.215,
          0.276,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.599,
          0.225,
          0.248,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.212,
          0.628,
          0.26,
          0.256
        ]
      }
    ]
  },
  {
    "time": 2.667,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.034,
          0.21,
          0.268,
          0.306
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.317,
          0.216,
          0.276,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.597,
          0.226,
          0.248,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.215,
          0.628,
          0.26,
          0.256
        ]
      }
    ]
  },
  {
    "time": 2.75,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.033,
          0.211,
          0.267,
          0.306
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.316,
          0.217,
          0.276,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.596,
          0.227,
          0.249,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.219,
          0.629,
          0.26,
          0.256
        ]
      }
    ]
  },
  {
    "time": 2.833,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.032,
          0.213,
          0.266,
          0.305
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.314,
          0.218,
          0.275,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.594,
          0.228,
          0.249,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.222,
          0.629,
          0.26,
          0.255
        ]
      }
    ]
  },
  {
    "time": 2.917,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.031,
          0.214,
          0.266,
          0.305
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.312,
          0.219,
          0.275,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.592,
          0.229,
          0.249,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.226,
          0.629,
          0.26,
          0.255
        ]
      }
    ]
  },
  {
    "time": 3,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.03,
          0.215,
          0.265,
          0.305
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.311,
          0.22,
          0.275,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.591,
          0.23,
          0.25,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.229,
          0.63,
          0.26,
          0.255
        ]
      }
    ]
  },
  {
    "time": 3.083,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.029,
          0.216,
          0.265,
          0.305
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.309,
          0.221,
          0.275,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.589,
          0.231,
          0.25,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.232,
          0.63,
          0.26,
          0.255
        ]
      }
    ]
  },
  {
    "time": 3.167,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.029,
          0.217,
          0.264,
          0.305
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.307,
          0.221,
          0.275,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.587,
          0.231,
          0.251,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.236,
          0.631,
          0.26,
          0.255
        ]
      }
    ]
  },
  {
    "time": 3.25,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.028,
          0.218,
          0.263,
          0.304
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.305,
          0.222,
          0.274,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.585,
          0.232,
          0.251,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.239,
          0.631,
          0.26,
          0.254
        ]
      }
    ]
  },
  {
    "time": 3.333,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.027,
          0.219,
          0.263,
          0.304
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.304,
          0.223,
          0.274,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.584,
          0.233,
          0.252,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.243,
          0.632,
          0.26,
          0.254
        ]
      }
    ]
  },
  {
    "time": 3.417,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.026,
          0.22,
          0.262,
          0.304
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.302,
          0.224,
          0.274,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.582,
          0.234,
          0.252,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.246,
          0.632,
          0.26,
          0.254
        ]
      }
    ]
  },
  {
    "time": 3.5,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.025,
          0.221,
          0.261,
          0.304
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.3,
          0.225,
          0.274,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.58,
          0.235,
          0.252,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.25,
          0.632,
          0.26,
          0.254
        ]
      }
    ]
  },
  {
    "time": 3.583,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.024,
          0.222,
          0.261,
          0.304
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.298,
          0.226,
          0.274,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.578,
          0.236,
          0.253,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.253,
          0.633,
          0.26,
          0.254
        ]
      }
    ]
  },
  {
    "time": 3.667,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.023,
          0.223,
          0.26,
          0.303
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.297,
          0.227,
          0.273,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.577,
          0.237,
          0.253,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.257,
          0.633,
          0.26,
          0.253
        ]
      }
    ]
  },
  {
    "time": 3.75,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.022,
          0.224,
          0.259,
          0.303
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.295,
          0.228,
          0.273,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.575,
          0.238,
          0.254,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.26,
          0.634,
          0.26,
          0.253
        ]
      }
    ]
  },
  {
    "time": 3.833,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.022,
          0.225,
          0.259,
          0.303
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.293,
          0.228,
          0.273,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.573,
          0.238,
          0.254,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.264,
          0.634,
          0.26,
          0.253
        ]
      }
    ]
  },
  {
    "time": 3.917,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.021,
          0.227,
          0.258,
          0.303
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.291,
          0.229,
          0.273,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.571,
          0.239,
          0.255,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.267,
          0.635,
          0.26,
          0.253
        ]
      }
    ]
  },
  {
    "time": 4,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.02,
          0.228,
          0.257,
          0.302
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.29,
          0.23,
          0.272,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.57,
          0.24,
          0.255,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.271,
          0.635,
          0.26,
          0.252
        ]
      }
    ]
  },
  {
    "time": 4.083,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.019,
          0.229,
          0.257,
          0.302
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.288,
          0.231,
          0.272,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.568,
          0.241,
          0.255,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.274,
          0.635,
          0.26,
          0.252
        ]
      }
    ]
  },
  {
    "time": 4.167,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.018,
          0.23,
          0.256,
          0.302
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.286,
          0.232,
          0.272,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.566,
          0.242,
          0.256,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.277,
          0.636,
          0.26,
          0.252
        ]
      }
    ]
  },
  {
    "time": 4.25,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.017,
          0.231,
          0.255,
          0.302
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.285,
          0.233,
          0.272,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.565,
          0.243,
          0.256,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.281,
          0.636,
          0.26,
          0.252
        ]
      }
    ]
  },
  {
    "time": 4.333,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.016,
          0.232,
          0.255,
          0.302
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.283,
          0.234,
          0.272,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.563,
          0.244,
          0.257,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.284,
          0.637,
          0.26,
          0.252
        ]
      }
    ]
  },
  {
    "time": 4.417,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.016,
          0.233,
          0.254,
          0.301
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.281,
          0.234,
          0.271,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.561,
          0.244,
          0.257,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.288,
          0.637,
          0.26,
          0.251
        ]
      }
    ]
  },
  {
    "time": 4.5,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.015,
          0.234,
          0.254,
          0.301
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.279,
          0.235,
          0.271,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.559,
          0.245,
          0.258,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.291,
          0.638,
          0.26,
          0.251
        ]
      }
    ]
  },
  {
    "time": 4.583,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.014,
          0.235,
          0.253,
          0.301
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.278,
          0.236,
          0.271,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.558,
          0.246,
          0.258,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.295,
          0.638,
          0.26,
          0.251
        ]
      }
    ]
  },
  {
    "time": 4.667,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.013,
          0.236,
          0.252,
          0.301
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.276,
          0.237,
          0.271,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.556,
          0.247,
          0.259,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.298,
          0.639,
          0.26,
          0.251
        ]
      }
    ]
  },
  {
    "time": 4.75,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.012,
          0.237,
          0.252,
          0.301
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.274,
          0.238,
          0.271,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.554,
          0.248,
          0.259,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.302,
          0.639,
          0.26,
          0.251
        ]
      }
    ]
  },
  {
    "time": 4.833,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.011,
          0.238,
          0.251,
          0.3
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.272,
          0.239,
          0.27,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.552,
          0.249,
          0.259,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.305,
          0.639,
          0.26,
          0.25
        ]
      }
    ]
  },
  {
    "time": 4.917,
    "detections": [
      {
        "id": "jar-safe",
        "label": "Basil Tomato · 2g sugar ✓",
        "confidence": 0.96,
        "box": [
          0.01,
          0.24,
          0.25,
          0.3
        ]
      },
      {
        "id": "jar-allergen",
        "label": "Sweet Sauce · 18g sugar · Peanut ✕",
        "confidence": 0.97,
        "box": [
          0.271,
          0.24,
          0.27,
          0.3
        ]
      },
      {
        "id": "jar-sodium",
        "label": "Roasted Sauce · 680mg Na ⚠",
        "confidence": 0.94,
        "box": [
          0.551,
          0.25,
          0.26,
          0.29
        ]
      },
      {
        "id": "jar-beans",
        "label": "Herb Beans · 7g fiber ✓",
        "confidence": 0.94,
        "box": [
          0.309,
          0.64,
          0.26,
          0.25
        ]
      }
    ]
  }
]
