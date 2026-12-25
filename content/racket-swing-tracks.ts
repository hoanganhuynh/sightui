import type { DetectionFrame } from "@/registry/sightui/lib/sightui"

// Tracked player stance, paddle arc & impact ball for R2 demo/racket-swing.{mp4,webm} (12 fps, 5.0s).
export const RACKET_SWING_FRAMES: DetectionFrame[] = [
  {
    "time": 0.0,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.72,
          0.01,
          0.27,
          0.76
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.55,
          0.25,
          0.26,
          0.21
        ]
      }
    ]
  },
  {
    "time": 0.083,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.714,
          0.01,
          0.276,
          0.763
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.546,
          0.245,
          0.261,
          0.205
        ]
      }
    ]
  },
  {
    "time": 0.167,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.707,
          0.01,
          0.283,
          0.765
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.543,
          0.239,
          0.262,
          0.199
        ]
      }
    ]
  },
  {
    "time": 0.25,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.701,
          0.01,
          0.289,
          0.768
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.539,
          0.234,
          0.263,
          0.194
        ]
      }
    ]
  },
  {
    "time": 0.333,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.695,
          0.01,
          0.295,
          0.771
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.536,
          0.228,
          0.264,
          0.188
        ]
      }
    ]
  },
  {
    "time": 0.417,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.688,
          0.01,
          0.302,
          0.774
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.532,
          0.223,
          0.265,
          0.183
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.194,
          0.42,
          0.14,
          0.1
        ]
      }
    ]
  },
  {
    "time": 0.5,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.682,
          0.01,
          0.308,
          0.776
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.528,
          0.217,
          0.265,
          0.177
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.163,
          0.422,
          0.138,
          0.1
        ]
      }
    ]
  },
  {
    "time": 0.583,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.676,
          0.01,
          0.314,
          0.779
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.525,
          0.212,
          0.266,
          0.172
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.133,
          0.424,
          0.136,
          0.1
        ]
      }
    ]
  },
  {
    "time": 0.667,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.669,
          0.01,
          0.321,
          0.782
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.521,
          0.207,
          0.267,
          0.166
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.102,
          0.425,
          0.135,
          0.1
        ]
      }
    ]
  },
  {
    "time": 0.75,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.663,
          0.01,
          0.327,
          0.784
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.517,
          0.201,
          0.268,
          0.161
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.072,
          0.427,
          0.133,
          0.1
        ]
      }
    ]
  },
  {
    "time": 0.833,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.657,
          0.01,
          0.333,
          0.787
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.514,
          0.196,
          0.269,
          0.156
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.042,
          0.428,
          0.132,
          0.1
        ]
      }
    ]
  },
  {
    "time": 0.917,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.65,
          0.01,
          0.34,
          0.79
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.51,
          0.19,
          0.27,
          0.15
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.011,
          0.43,
          0.13,
          0.1
        ]
      }
    ]
  },
  {
    "time": 1.0,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.643,
          0.01,
          0.346,
          0.792
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.528,
          0.198,
          0.265,
          0.157
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.01,
          0.425,
          0.128,
          0.1
        ]
      }
    ]
  },
  {
    "time": 1.083,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.636,
          0.01,
          0.353,
          0.794
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.548,
          0.206,
          0.259,
          0.164
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.01,
          0.421,
          0.127,
          0.1
        ]
      }
    ]
  },
  {
    "time": 1.167,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.629,
          0.01,
          0.36,
          0.796
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.567,
          0.214,
          0.254,
          0.172
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.01,
          0.416,
          0.125,
          0.1
        ]
      }
    ]
  },
  {
    "time": 1.25,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.622,
          0.01,
          0.366,
          0.798
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.586,
          0.223,
          0.248,
          0.179
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.01,
          0.411,
          0.124,
          0.1
        ]
      }
    ]
  },
  {
    "time": 1.333,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.615,
          0.01,
          0.373,
          0.801
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.605,
          0.231,
          0.243,
          0.186
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.01,
          0.407,
          0.122,
          0.1
        ]
      }
    ]
  },
  {
    "time": 1.417,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.608,
          0.01,
          0.38,
          0.803
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.625,
          0.239,
          0.237,
          0.194
        ]
      },
      {
        "id": "ball-1",
        "label": "ball \u00b7 net arc",
        "confidence": 0.93,
        "box": [
          0.01,
          0.402,
          0.121,
          0.1
        ]
      }
    ]
  },
  {
    "time": 1.5,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.601,
          0.01,
          0.386,
          0.805
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.644,
          0.247,
          0.232,
          0.201
        ]
      }
    ]
  },
  {
    "time": 1.583,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.595,
          0.01,
          0.393,
          0.807
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.663,
          0.256,
          0.226,
          0.208
        ]
      }
    ]
  },
  {
    "time": 1.667,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.588,
          0.01,
          0.4,
          0.809
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.682,
          0.264,
          0.221,
          0.216
        ]
      }
    ]
  },
  {
    "time": 1.75,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.581,
          0.01,
          0.406,
          0.811
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.702,
          0.272,
          0.215,
          0.223
        ]
      }
    ]
  },
  {
    "time": 1.833,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.574,
          0.01,
          0.413,
          0.813
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.719,
          0.28,
          0.21,
          0.23
        ]
      }
    ]
  },
  {
    "time": 1.917,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.567,
          0.01,
          0.42,
          0.815
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.695,
          0.277,
          0.216,
          0.225
        ]
      }
    ]
  },
  {
    "time": 2.0,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.56,
          0.01,
          0.426,
          0.817
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.672,
          0.274,
          0.221,
          0.221
        ]
      }
    ]
  },
  {
    "time": 2.083,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.553,
          0.01,
          0.433,
          0.82
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.648,
          0.272,
          0.227,
          0.216
        ]
      }
    ]
  },
  {
    "time": 2.167,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.546,
          0.01,
          0.44,
          0.822
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.625,
          0.269,
          0.232,
          0.212
        ]
      }
    ]
  },
  {
    "time": 2.25,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.539,
          0.01,
          0.446,
          0.824
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.601,
          0.266,
          0.237,
          0.207
        ]
      }
    ]
  },
  {
    "time": 2.333,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.532,
          0.01,
          0.453,
          0.826
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.578,
          0.264,
          0.243,
          0.203
        ]
      }
    ]
  },
  {
    "time": 2.417,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.525,
          0.01,
          0.46,
          0.828
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.554,
          0.261,
          0.248,
          0.198
        ]
      }
    ]
  },
  {
    "time": 2.5,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.518,
          0.01,
          0.466,
          0.83
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.531,
          0.258,
          0.254,
          0.194
        ]
      }
    ]
  },
  {
    "time": 2.583,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.511,
          0.01,
          0.473,
          0.832
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.507,
          0.255,
          0.259,
          0.189
        ]
      }
    ]
  },
  {
    "time": 2.667,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.504,
          0.01,
          0.48,
          0.834
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.483,
          0.253,
          0.265,
          0.185
        ]
      }
    ]
  },
  {
    "time": 2.75,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.497,
          0.01,
          0.486,
          0.837
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.46,
          0.25,
          0.27,
          0.18
        ]
      }
    ]
  },
  {
    "time": 2.833,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.49,
          0.01,
          0.493,
          0.839
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.438,
          0.24,
          0.266,
          0.183
        ]
      }
    ]
  },
  {
    "time": 2.917,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.483,
          0.01,
          0.5,
          0.841
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.416,
          0.23,
          0.263,
          0.185
        ]
      }
    ]
  },
  {
    "time": 3.0,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.476,
          0.01,
          0.506,
          0.843
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.395,
          0.22,
          0.259,
          0.188
        ]
      }
    ]
  },
  {
    "time": 3.083,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.469,
          0.01,
          0.513,
          0.845
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.373,
          0.21,
          0.256,
          0.191
        ]
      }
    ]
  },
  {
    "time": 3.167,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.462,
          0.01,
          0.52,
          0.847
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.351,
          0.2,
          0.252,
          0.194
        ]
      }
    ]
  },
  {
    "time": 3.25,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.455,
          0.01,
          0.526,
          0.849
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.33,
          0.19,
          0.248,
          0.196
        ]
      }
    ]
  },
  {
    "time": 3.333,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.448,
          0.01,
          0.533,
          0.851
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.308,
          0.18,
          0.245,
          0.199
        ]
      }
    ]
  },
  {
    "time": 3.417,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.441,
          0.01,
          0.54,
          0.854
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.286,
          0.17,
          0.241,
          0.202
        ]
      }
    ]
  },
  {
    "time": 3.5,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.434,
          0.01,
          0.546,
          0.856
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.264,
          0.16,
          0.237,
          0.204
        ]
      }
    ]
  },
  {
    "time": 3.583,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.427,
          0.01,
          0.553,
          0.858
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.243,
          0.15,
          0.234,
          0.207
        ]
      }
    ]
  },
  {
    "time": 3.667,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.42,
          0.01,
          0.56,
          0.86
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.221,
          0.14,
          0.23,
          0.21
        ]
      }
    ]
  },
  {
    "time": 3.75,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.441,
          0.01,
          0.539,
          0.857
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.247,
          0.152,
          0.233,
          0.209
        ]
      }
    ]
  },
  {
    "time": 3.833,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.464,
          0.01,
          0.518,
          0.854
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.275,
          0.165,
          0.236,
          0.207
        ]
      }
    ]
  },
  {
    "time": 3.917,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.486,
          0.01,
          0.496,
          0.851
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.304,
          0.177,
          0.239,
          0.206
        ]
      }
    ]
  },
  {
    "time": 4.0,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.508,
          0.01,
          0.475,
          0.848
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.332,
          0.19,
          0.242,
          0.204
        ]
      }
    ]
  },
  {
    "time": 4.083,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.531,
          0.01,
          0.453,
          0.845
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.36,
          0.203,
          0.245,
          0.203
        ]
      }
    ]
  },
  {
    "time": 4.167,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.553,
          0.01,
          0.431,
          0.842
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.389,
          0.215,
          0.248,
          0.201
        ]
      }
    ]
  },
  {
    "time": 4.25,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.575,
          0.01,
          0.41,
          0.839
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.417,
          0.228,
          0.251,
          0.2
        ]
      }
    ]
  },
  {
    "time": 4.333,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.598,
          0.01,
          0.388,
          0.836
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.445,
          0.241,
          0.254,
          0.198
        ]
      }
    ]
  },
  {
    "time": 4.417,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.62,
          0.01,
          0.367,
          0.833
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.473,
          0.253,
          0.257,
          0.197
        ]
      }
    ]
  },
  {
    "time": 4.5,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.642,
          0.01,
          0.345,
          0.83
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.502,
          0.266,
          0.26,
          0.195
        ]
      }
    ]
  },
  {
    "time": 4.583,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.665,
          0.01,
          0.324,
          0.827
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.53,
          0.279,
          0.263,
          0.194
        ]
      }
    ]
  },
  {
    "time": 4.667,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.687,
          0.01,
          0.302,
          0.824
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.558,
          0.291,
          0.266,
          0.192
        ]
      }
    ]
  },
  {
    "time": 4.75,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.709,
          0.01,
          0.28,
          0.821
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.586,
          0.304,
          0.269,
          0.191
        ]
      }
    ]
  },
  {
    "time": 4.833,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.72,
          0.01,
          0.27,
          0.82
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.6,
          0.31,
          0.27,
          0.19
        ]
      }
    ]
  },
  {
    "time": 4.917,
    "detections": [
      {
        "id": "player-1",
        "label": "hip rotation \u00b7 72%",
        "confidence": 0.95,
        "box": [
          0.72,
          0.01,
          0.27,
          0.82
        ]
      },
      {
        "id": "paddle-1",
        "label": "paddle arc",
        "confidence": 0.94,
        "box": [
          0.6,
          0.31,
          0.27,
          0.19
        ]
      }
    ]
  }
]
