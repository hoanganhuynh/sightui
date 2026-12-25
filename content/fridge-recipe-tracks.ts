import type { DetectionFrame } from "@/registry/sightui/lib/sightui"

// Tracked A+B+C ingredients (scallions, 12 brown eggs, baby spinach) for R2 demo/fridge-recipe.{mp4,webm} (12 fps, 5.0s).
export const FRIDGE_RECIPE_FRAMES: DetectionFrame[] = [
  {
    "time": 0,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.28,
          0.24,
          0.43,
          0.21
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.33,
          0.58,
          0.36,
          0.2
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.31,
          0.82,
          0.38,
          0.14
        ]
      }
    ]
  },
  {
    "time": 0.083,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.271,
          0.232,
          0.449,
          0.211
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.319,
          0.571,
          0.381,
          0.202
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.3,
          0.815,
          0.4,
          0.145
        ]
      }
    ]
  },
  {
    "time": 0.167,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.261,
          0.224,
          0.468,
          0.212
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.309,
          0.563,
          0.402,
          0.205
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.29,
          0.809,
          0.42,
          0.151
        ]
      }
    ]
  },
  {
    "time": 0.25,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.252,
          0.216,
          0.487,
          0.212
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.298,
          0.554,
          0.422,
          0.207
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.28,
          0.804,
          0.44,
          0.156
        ]
      }
    ]
  },
  {
    "time": 0.333,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.242,
          0.208,
          0.506,
          0.213
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.288,
          0.545,
          0.443,
          0.209
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.271,
          0.799,
          0.46,
          0.161
        ]
      }
    ]
  },
  {
    "time": 0.417,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.233,
          0.2,
          0.525,
          0.214
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.277,
          0.536,
          0.464,
          0.211
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.261,
          0.793,
          0.48,
          0.167
        ]
      }
    ]
  },
  {
    "time": 0.5,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.223,
          0.192,
          0.544,
          0.215
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.266,
          0.528,
          0.485,
          0.214
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.251,
          0.788,
          0.5,
          0.172
        ]
      }
    ]
  },
  {
    "time": 0.583,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.214,
          0.184,
          0.563,
          0.215
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.256,
          0.519,
          0.506,
          0.216
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.241,
          0.783,
          0.52,
          0.177
        ]
      }
    ]
  },
  {
    "time": 0.667,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.204,
          0.176,
          0.582,
          0.216
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.245,
          0.51,
          0.527,
          0.218
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.231,
          0.778,
          0.541,
          0.182
        ]
      }
    ]
  },
  {
    "time": 0.75,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.195,
          0.168,
          0.6,
          0.217
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.235,
          0.502,
          0.547,
          0.22
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.221,
          0.772,
          0.561,
          0.188
        ]
      }
    ]
  },
  {
    "time": 0.833,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.185,
          0.16,
          0.619,
          0.218
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.224,
          0.493,
          0.568,
          0.223
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.212,
          0.767,
          0.581,
          0.193
        ]
      }
    ]
  },
  {
    "time": 0.917,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.176,
          0.152,
          0.638,
          0.218
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.213,
          0.484,
          0.589,
          0.225
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.202,
          0.762,
          0.601,
          0.198
        ]
      }
    ]
  },
  {
    "time": 1,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.166,
          0.145,
          0.657,
          0.219
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.203,
          0.475,
          0.61,
          0.227
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.192,
          0.756,
          0.621,
          0.204
        ]
      }
    ]
  },
  {
    "time": 1.083,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.157,
          0.137,
          0.676,
          0.22
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.192,
          0.467,
          0.631,
          0.23
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.182,
          0.751,
          0.641,
          0.209
        ]
      }
    ]
  },
  {
    "time": 1.167,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.147,
          0.129,
          0.695,
          0.221
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.181,
          0.458,
          0.652,
          0.232
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.172,
          0.746,
          0.661,
          0.214
        ]
      }
    ]
  },
  {
    "time": 1.25,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.138,
          0.121,
          0.714,
          0.221
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.171,
          0.449,
          0.672,
          0.234
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.162,
          0.74,
          0.681,
          0.22
        ]
      }
    ]
  },
  {
    "time": 1.333,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.129,
          0.113,
          0.733,
          0.222
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.16,
          0.441,
          0.693,
          0.236
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.152,
          0.735,
          0.701,
          0.225
        ]
      }
    ]
  },
  {
    "time": 1.417,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.119,
          0.105,
          0.752,
          0.223
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.15,
          0.432,
          0.714,
          0.239
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.143,
          0.73,
          0.721,
          0.23
        ]
      }
    ]
  },
  {
    "time": 1.5,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.11,
          0.097,
          0.771,
          0.224
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.139,
          0.423,
          0.735,
          0.241
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.133,
          0.725,
          0.741,
          0.235
        ]
      }
    ]
  },
  {
    "time": 1.583,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.1,
          0.089,
          0.79,
          0.224
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.129,
          0.415,
          0.756,
          0.243
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.123,
          0.719,
          0.761,
          0.241
        ]
      }
    ]
  },
  {
    "time": 1.667,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.091,
          0.081,
          0.809,
          0.225
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.118,
          0.406,
          0.777,
          0.245
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.113,
          0.714,
          0.782,
          0.246
        ]
      }
    ]
  },
  {
    "time": 1.75,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.081,
          0.073,
          0.828,
          0.226
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.107,
          0.397,
          0.797,
          0.248
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.103,
          0.709,
          0.802,
          0.251
        ]
      }
    ]
  },
  {
    "time": 1.833,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.072,
          0.065,
          0.847,
          0.227
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.097,
          0.388,
          0.818,
          0.25
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.093,
          0.703,
          0.822,
          0.257
        ]
      }
    ]
  },
  {
    "time": 1.917,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.062,
          0.057,
          0.866,
          0.227
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.086,
          0.38,
          0.839,
          0.252
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.083,
          0.698,
          0.842,
          0.262
        ]
      }
    ]
  },
  {
    "time": 2,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.053,
          0.049,
          0.885,
          0.228
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.075,
          0.371,
          0.86,
          0.255
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.074,
          0.693,
          0.862,
          0.267
        ]
      }
    ]
  },
  {
    "time": 2.083,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.043,
          0.041,
          0.903,
          0.229
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.065,
          0.362,
          0.881,
          0.257
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.064,
          0.687,
          0.882,
          0.273
        ]
      }
    ]
  },
  {
    "time": 2.167,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.034,
          0.033,
          0.922,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.054,
          0.353,
          0.902,
          0.259
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.054,
          0.682,
          0.902,
          0.278
        ]
      }
    ]
  },
  {
    "time": 2.25,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.348,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.678,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 2.333,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.344,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.674,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 2.417,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.34,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.67,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 2.5,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.337,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.667,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 2.583,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.333,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.663,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 2.667,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.329,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.659,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 2.75,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.326,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.656,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 2.833,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.322,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.652,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 2.917,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.318,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.648,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 3,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.314,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.644,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 3.083,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.311,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.641,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 3.167,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.307,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.637,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 3.25,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.303,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.633,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 3.333,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.3,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.63,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 3.417,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.296,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.626,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 3.5,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.292,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.622,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 3.583,
    "detections": [
      {
        "id": "scallions-a",
        "label": "A · scallions · fresh 5d",
        "confidence": 0.95,
        "box": [
          0.03,
          0.03,
          0.93,
          0.23
        ]
      },
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.289,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.619,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 3.667,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.285,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.615,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 3.75,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.281,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.611,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 3.833,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.277,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.607,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 3.917,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.274,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.604,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.27,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.6,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4.083,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.266,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.596,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4.167,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.263,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.593,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4.25,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.259,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.589,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4.333,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.255,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.585,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4.417,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.251,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.581,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4.5,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.248,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.578,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4.583,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.244,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.574,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4.667,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.24,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.57,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4.75,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.237,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.567,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4.833,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.233,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.563,
          0.91,
          0.28
        ]
      }
    ]
  },
  {
    "time": 4.917,
    "detections": [
      {
        "id": "eggs-b",
        "label": "B · 12 eggs · 3d left",
        "confidence": 0.96,
        "box": [
          0.05,
          0.229,
          0.91,
          0.26
        ]
      },
      {
        "id": "spinach-c",
        "label": "C · spinach · cook in 24h",
        "confidence": 0.96,
        "box": [
          0.05,
          0.559,
          0.91,
          0.28
        ]
      }
    ]
  }
]
