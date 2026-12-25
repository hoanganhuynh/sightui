import type { DetectionFrame } from "@/registry/sightui/lib/sightui"

// Tracked solenoid block, brass valve, left nut & gloved hand for R2 demo/repair-appliance.{mp4,webm} (12 fps, 10.0s).
export const REPAIR_APPLIANCE_FRAMES: DetectionFrame[] = [
  {
    "time": 0.0,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.45,
          0.25,
          0.11,
          0.16
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.38,
          0.45,
          0.07,
          0.09
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.46,
          0.59,
          0.08,
          0.2
        ]
      }
    ]
  },
  {
    "time": 0.083,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.45,
          0.245,
          0.112,
          0.163
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.377,
          0.45,
          0.071,
          0.092
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.46,
          0.591,
          0.081,
          0.202
        ]
      }
    ]
  },
  {
    "time": 0.167,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.449,
          0.24,
          0.114,
          0.166
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.374,
          0.449,
          0.073,
          0.094
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.459,
          0.592,
          0.082,
          0.204
        ]
      }
    ]
  },
  {
    "time": 0.25,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.449,
          0.235,
          0.116,
          0.168
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.37,
          0.449,
          0.074,
          0.096
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.459,
          0.593,
          0.083,
          0.206
        ]
      }
    ]
  },
  {
    "time": 0.333,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.448,
          0.23,
          0.117,
          0.171
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.367,
          0.448,
          0.076,
          0.097
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.458,
          0.594,
          0.084,
          0.207
        ]
      }
    ]
  },
  {
    "time": 0.417,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.448,
          0.225,
          0.119,
          0.174
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.364,
          0.448,
          0.077,
          0.099
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.458,
          0.595,
          0.085,
          0.209
        ]
      }
    ]
  },
  {
    "time": 0.5,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.447,
          0.219,
          0.121,
          0.177
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.361,
          0.447,
          0.078,
          0.101
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.457,
          0.596,
          0.086,
          0.211
        ]
      }
    ]
  },
  {
    "time": 0.583,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.447,
          0.214,
          0.123,
          0.179
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.357,
          0.447,
          0.08,
          0.103
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.457,
          0.596,
          0.086,
          0.213
        ]
      }
    ]
  },
  {
    "time": 0.667,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.446,
          0.209,
          0.125,
          0.182
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.354,
          0.446,
          0.081,
          0.105
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.456,
          0.597,
          0.087,
          0.215
        ]
      }
    ]
  },
  {
    "time": 0.75,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.446,
          0.204,
          0.127,
          0.185
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.351,
          0.446,
          0.083,
          0.107
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.456,
          0.598,
          0.088,
          0.217
        ]
      }
    ]
  },
  {
    "time": 0.833,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.445,
          0.199,
          0.129,
          0.188
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.348,
          0.445,
          0.084,
          0.109
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.455,
          0.599,
          0.089,
          0.219
        ]
      }
    ]
  },
  {
    "time": 0.917,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.445,
          0.194,
          0.13,
          0.191
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.344,
          0.445,
          0.085,
          0.11
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.455,
          0.6,
          0.09,
          0.22
        ]
      }
    ]
  },
  {
    "time": 1.0,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.444,
          0.189,
          0.132,
          0.193
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.341,
          0.444,
          0.087,
          0.112
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.454,
          0.601,
          0.091,
          0.222
        ]
      }
    ]
  },
  {
    "time": 1.083,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.444,
          0.184,
          0.134,
          0.196
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.338,
          0.444,
          0.088,
          0.114
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.454,
          0.602,
          0.092,
          0.224
        ]
      }
    ]
  },
  {
    "time": 1.167,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.444,
          0.179,
          0.136,
          0.199
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.335,
          0.444,
          0.089,
          0.116
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.454,
          0.603,
          0.093,
          0.226
        ]
      }
    ]
  },
  {
    "time": 1.25,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.443,
          0.174,
          0.138,
          0.202
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.331,
          0.443,
          0.091,
          0.118
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.453,
          0.604,
          0.094,
          0.228
        ]
      }
    ]
  },
  {
    "time": 1.333,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.443,
          0.169,
          0.14,
          0.204
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.328,
          0.443,
          0.092,
          0.12
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.453,
          0.605,
          0.095,
          0.23
        ]
      }
    ]
  },
  {
    "time": 1.417,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.442,
          0.163,
          0.141,
          0.207
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.325,
          0.442,
          0.094,
          0.121
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.452,
          0.606,
          0.096,
          0.231
        ]
      }
    ]
  },
  {
    "time": 1.5,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.442,
          0.158,
          0.143,
          0.21
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.322,
          0.442,
          0.095,
          0.123
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.452,
          0.607,
          0.097,
          0.233
        ]
      }
    ]
  },
  {
    "time": 1.583,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.441,
          0.153,
          0.145,
          0.213
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.318,
          0.441,
          0.096,
          0.125
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.451,
          0.608,
          0.098,
          0.235
        ]
      }
    ]
  },
  {
    "time": 1.667,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.441,
          0.148,
          0.147,
          0.216
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.315,
          0.441,
          0.098,
          0.127
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.451,
          0.609,
          0.099,
          0.237
        ]
      }
    ]
  },
  {
    "time": 1.75,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.44,
          0.143,
          0.149,
          0.218
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.312,
          0.44,
          0.099,
          0.129
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.45,
          0.609,
          0.099,
          0.239
        ]
      }
    ]
  },
  {
    "time": 1.833,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.44,
          0.14,
          0.15,
          0.22
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.309,
          0.44,
          0.1,
          0.13
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.45,
          0.611,
          0.101,
          0.24
        ]
      }
    ]
  },
  {
    "time": 1.917,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.439,
          0.139,
          0.151,
          0.221
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.306,
          0.441,
          0.101,
          0.131
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.449,
          0.613,
          0.102,
          0.241
        ]
      }
    ]
  },
  {
    "time": 2.0,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.439,
          0.139,
          0.151,
          0.222
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.303,
          0.441,
          0.102,
          0.131
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.448,
          0.616,
          0.103,
          0.242
        ]
      }
    ]
  },
  {
    "time": 2.083,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.438,
          0.138,
          0.152,
          0.223
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.301,
          0.442,
          0.103,
          0.132
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.447,
          0.618,
          0.105,
          0.243
        ]
      }
    ]
  },
  {
    "time": 2.167,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.438,
          0.138,
          0.152,
          0.224
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.298,
          0.442,
          0.104,
          0.132
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.446,
          0.62,
          0.106,
          0.244
        ]
      }
    ]
  },
  {
    "time": 2.25,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.438,
          0.138,
          0.152,
          0.225
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.295,
          0.443,
          0.105,
          0.133
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.445,
          0.622,
          0.107,
          0.245
        ]
      }
    ]
  },
  {
    "time": 2.333,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.437,
          0.137,
          0.153,
          0.226
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.292,
          0.443,
          0.106,
          0.133
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.444,
          0.625,
          0.109,
          0.246
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.579,
          0.223,
          0.351
        ]
      }
    ]
  },
  {
    "time": 2.417,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.437,
          0.137,
          0.153,
          0.227
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.289,
          0.443,
          0.107,
          0.133
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.443,
          0.627,
          0.11,
          0.247
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.576,
          0.231,
          0.354
        ]
      }
    ]
  },
  {
    "time": 2.5,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.436,
          0.136,
          0.154,
          0.228
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.287,
          0.444,
          0.108,
          0.134
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.442,
          0.629,
          0.112,
          0.248
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.574,
          0.238,
          0.358
        ]
      }
    ]
  },
  {
    "time": 2.583,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.436,
          0.136,
          0.154,
          0.229
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.284,
          0.444,
          0.109,
          0.134
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.441,
          0.632,
          0.113,
          0.249
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.571,
          0.246,
          0.361
        ]
      }
    ]
  },
  {
    "time": 2.667,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.435,
          0.135,
          0.155,
          0.23
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.281,
          0.445,
          0.11,
          0.135
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.44,
          0.634,
          0.114,
          0.25
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.569,
          0.254,
          0.364
        ]
      }
    ]
  },
  {
    "time": 2.75,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.435,
          0.135,
          0.155,
          0.231
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.278,
          0.445,
          0.111,
          0.135
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.439,
          0.636,
          0.116,
          0.251
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.566,
          0.262,
          0.367
        ]
      }
    ]
  },
  {
    "time": 2.833,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.434,
          0.134,
          0.156,
          0.231
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.276,
          0.446,
          0.111,
          0.136
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.439,
          0.639,
          0.117,
          0.251
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.564,
          0.269,
          0.37
        ]
      }
    ]
  },
  {
    "time": 2.917,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.434,
          0.134,
          0.156,
          0.232
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.273,
          0.446,
          0.112,
          0.136
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.438,
          0.641,
          0.119,
          0.252
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.561,
          0.277,
          0.374
        ]
      }
    ]
  },
  {
    "time": 3.0,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.433,
          0.133,
          0.157,
          0.233
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.27,
          0.447,
          0.113,
          0.137
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.437,
          0.643,
          0.12,
          0.253
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.558,
          0.285,
          0.377
        ]
      }
    ]
  },
  {
    "time": 3.083,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.433,
          0.133,
          0.157,
          0.234
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.267,
          0.447,
          0.114,
          0.137
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.436,
          0.646,
          0.121,
          0.254
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.556,
          0.292,
          0.38
        ]
      }
    ]
  },
  {
    "time": 3.167,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.432,
          0.132,
          0.158,
          0.235
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.264,
          0.448,
          0.115,
          0.138
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.435,
          0.648,
          0.123,
          0.255
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.553,
          0.3,
          0.383
        ]
      }
    ]
  },
  {
    "time": 3.25,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.432,
          0.132,
          0.158,
          0.236
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.262,
          0.448,
          0.116,
          0.138
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.434,
          0.65,
          0.124,
          0.256
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.551,
          0.308,
          0.387
        ]
      }
    ]
  },
  {
    "time": 3.333,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.431,
          0.131,
          0.159,
          0.237
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.259,
          0.449,
          0.117,
          0.139
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.433,
          0.653,
          0.126,
          0.257
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.548,
          0.315,
          0.39
        ]
      }
    ]
  },
  {
    "time": 3.417,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.431,
          0.131,
          0.159,
          0.238
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.256,
          0.449,
          0.118,
          0.139
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.432,
          0.655,
          0.127,
          0.258
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.546,
          0.323,
          0.393
        ]
      }
    ]
  },
  {
    "time": 3.5,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.431,
          0.131,
          0.159,
          0.239
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.253,
          0.449,
          0.119,
          0.139
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.431,
          0.657,
          0.128,
          0.259
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.543,
          0.331,
          0.396
        ]
      }
    ]
  },
  {
    "time": 3.583,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.43,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.251,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.541,
          0.338,
          0.399
        ]
      }
    ]
  },
  {
    "time": 3.667,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.43,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.4
        ]
      }
    ]
  },
  {
    "time": 3.75,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.43,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.401
        ]
      }
    ]
  },
  {
    "time": 3.833,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.429,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.401
        ]
      }
    ]
  },
  {
    "time": 3.917,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.429,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.402
        ]
      }
    ]
  },
  {
    "time": 4.0,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.429,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.402
        ]
      }
    ]
  },
  {
    "time": 4.083,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.429,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.403
        ]
      }
    ]
  },
  {
    "time": 4.167,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.428,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.403
        ]
      }
    ]
  },
  {
    "time": 4.25,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.428,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.404
        ]
      }
    ]
  },
  {
    "time": 4.333,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.428,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.404
        ]
      }
    ]
  },
  {
    "time": 4.417,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.428,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.404
        ]
      }
    ]
  },
  {
    "time": 4.5,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.428,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.405
        ]
      }
    ]
  },
  {
    "time": 4.583,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.427,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.405
        ]
      }
    ]
  },
  {
    "time": 4.667,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.427,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.406
        ]
      }
    ]
  },
  {
    "time": 4.75,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.427,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.406
        ]
      }
    ]
  },
  {
    "time": 4.833,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.427,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.407
        ]
      }
    ]
  },
  {
    "time": 4.917,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.426,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.407
        ]
      }
    ]
  },
  {
    "time": 5.0,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.426,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.408
        ]
      }
    ]
  },
  {
    "time": 5.083,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.426,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.408
        ]
      }
    ]
  },
  {
    "time": 5.167,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.426,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.408
        ]
      }
    ]
  },
  {
    "time": 5.25,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.426,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.409
        ]
      }
    ]
  },
  {
    "time": 5.333,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.425,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.409
        ]
      }
    ]
  },
  {
    "time": 5.417,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.425,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.41
        ]
      }
    ]
  },
  {
    "time": 5.5,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.425,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.41
        ]
      }
    ]
  },
  {
    "time": 5.583,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.425,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.411
        ]
      }
    ]
  },
  {
    "time": 5.667,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.424,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.411
        ]
      }
    ]
  },
  {
    "time": 5.75,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.424,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.412
        ]
      }
    ]
  },
  {
    "time": 5.833,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.424,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.412
        ]
      }
    ]
  },
  {
    "time": 5.917,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.424,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.413
        ]
      }
    ]
  },
  {
    "time": 6.0,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.424,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.413
        ]
      }
    ]
  },
  {
    "time": 6.083,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.423,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.413
        ]
      }
    ]
  },
  {
    "time": 6.167,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.423,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.414
        ]
      }
    ]
  },
  {
    "time": 6.25,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.423,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.414
        ]
      }
    ]
  },
  {
    "time": 6.333,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.423,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.415
        ]
      }
    ]
  },
  {
    "time": 6.417,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.422,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.415
        ]
      }
    ]
  },
  {
    "time": 6.5,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.422,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.416
        ]
      }
    ]
  },
  {
    "time": 6.583,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.422,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.416
        ]
      }
    ]
  },
  {
    "time": 6.667,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.422,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.417
        ]
      }
    ]
  },
  {
    "time": 6.75,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.421,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.417
        ]
      }
    ]
  },
  {
    "time": 6.833,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.421,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.417
        ]
      }
    ]
  },
  {
    "time": 6.917,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.421,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.418
        ]
      }
    ]
  },
  {
    "time": 7.0,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.421,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.418
        ]
      }
    ]
  },
  {
    "time": 7.083,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.421,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.419
        ]
      }
    ]
  },
  {
    "time": 7.167,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.42,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.419
        ]
      }
    ]
  },
  {
    "time": 7.25,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.42,
          0.13,
          0.16,
          0.24
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.66,
          0.13,
          0.26
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.54,
          0.34,
          0.42
        ]
      }
    ]
  },
  {
    "time": 7.333,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.42,
          0.131,
          0.16,
          0.239
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.25,
          0.45,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.659,
          0.13,
          0.259
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.543,
          0.338,
          0.417
        ]
      }
    ]
  },
  {
    "time": 7.417,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.42,
          0.134,
          0.159,
          0.237
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.251,
          0.449,
          0.12,
          0.14
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.43,
          0.658,
          0.129,
          0.258
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.55,
          0.334,
          0.41
        ]
      }
    ]
  },
  {
    "time": 7.5,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.421,
          0.137,
          0.158,
          0.235
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.252,
          0.448,
          0.119,
          0.139
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.431,
          0.656,
          0.128,
          0.257
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.556,
          0.329,
          0.404
        ]
      }
    ]
  },
  {
    "time": 7.583,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.421,
          0.14,
          0.158,
          0.233
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.253,
          0.448,
          0.119,
          0.139
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.431,
          0.654,
          0.127,
          0.255
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.563,
          0.325,
          0.397
        ]
      }
    ]
  },
  {
    "time": 7.667,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.421,
          0.143,
          0.157,
          0.231
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.254,
          0.447,
          0.119,
          0.139
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.431,
          0.653,
          0.126,
          0.254
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.57,
          0.32,
          0.39
        ]
      }
    ]
  },
  {
    "time": 7.75,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.422,
          0.146,
          0.156,
          0.229
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.255,
          0.446,
          0.118,
          0.138
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.432,
          0.651,
          0.125,
          0.253
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.577,
          0.315,
          0.383
        ]
      }
    ]
  },
  {
    "time": 7.833,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.422,
          0.149,
          0.156,
          0.227
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.256,
          0.446,
          0.118,
          0.138
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.432,
          0.649,
          0.124,
          0.251
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.584,
          0.311,
          0.376
        ]
      }
    ]
  },
  {
    "time": 7.917,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.422,
          0.152,
          0.155,
          0.225
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.257,
          0.445,
          0.118,
          0.138
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.432,
          0.648,
          0.123,
          0.25
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.59,
          0.306,
          0.37
        ]
      }
    ]
  },
  {
    "time": 8.0,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.423,
          0.155,
          0.154,
          0.223
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.258,
          0.444,
          0.117,
          0.137
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.433,
          0.646,
          0.122,
          0.249
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.597,
          0.302,
          0.363
        ]
      }
    ]
  },
  {
    "time": 8.083,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.423,
          0.158,
          0.154,
          0.221
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.259,
          0.444,
          0.117,
          0.137
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.433,
          0.644,
          0.121,
          0.247
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.604,
          0.297,
          0.356
        ]
      }
    ]
  },
  {
    "time": 8.167,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.423,
          0.161,
          0.153,
          0.219
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.26,
          0.443,
          0.117,
          0.137
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.433,
          0.643,
          0.12,
          0.246
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.611,
          0.293,
          0.349
        ]
      }
    ]
  },
  {
    "time": 8.25,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.424,
          0.164,
          0.152,
          0.217
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.261,
          0.442,
          0.116,
          0.136
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.434,
          0.641,
          0.119,
          0.245
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.618,
          0.288,
          0.342
        ]
      }
    ]
  },
  {
    "time": 8.333,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.424,
          0.167,
          0.152,
          0.215
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.262,
          0.442,
          0.116,
          0.136
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.434,
          0.639,
          0.118,
          0.243
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.625,
          0.284,
          0.335
        ]
      }
    ]
  },
  {
    "time": 8.417,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.424,
          0.17,
          0.151,
          0.213
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.263,
          0.441,
          0.116,
          0.136
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.434,
          0.638,
          0.117,
          0.242
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.631,
          0.279,
          0.329
        ]
      }
    ]
  },
  {
    "time": 8.5,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.425,
          0.173,
          0.15,
          0.211
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.264,
          0.44,
          0.115,
          0.135
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.435,
          0.636,
          0.116,
          0.241
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.638,
          0.275,
          0.322
        ]
      }
    ]
  },
  {
    "time": 8.583,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.425,
          0.176,
          0.15,
          0.209
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.265,
          0.44,
          0.115,
          0.135
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.435,
          0.634,
          0.115,
          0.239
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.645,
          0.27,
          0.315
        ]
      }
    ]
  },
  {
    "time": 8.667,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.425,
          0.179,
          0.149,
          0.207
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.266,
          0.439,
          0.115,
          0.135
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.435,
          0.633,
          0.114,
          0.238
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.652,
          0.265,
          0.308
        ]
      }
    ]
  },
  {
    "time": 8.75,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.426,
          0.182,
          0.148,
          0.205
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.267,
          0.438,
          0.114,
          0.134
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.436,
          0.631,
          0.113,
          0.237
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.659,
          0.261,
          0.301
        ]
      }
    ]
  },
  {
    "time": 8.833,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.426,
          0.185,
          0.148,
          0.203
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.268,
          0.438,
          0.114,
          0.134
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.436,
          0.629,
          0.112,
          0.235
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.665,
          0.256,
          0.295
        ]
      }
    ]
  },
  {
    "time": 8.917,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.426,
          0.188,
          0.147,
          0.201
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.269,
          0.437,
          0.114,
          0.134
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.436,
          0.628,
          0.111,
          0.234
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.672,
          0.252,
          0.288
        ]
      }
    ]
  },
  {
    "time": 9.0,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.427,
          0.191,
          0.146,
          0.199
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.27,
          0.436,
          0.113,
          0.133
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.437,
          0.626,
          0.11,
          0.233
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.679,
          0.247,
          0.281
        ]
      }
    ]
  },
  {
    "time": 9.083,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.427,
          0.194,
          0.146,
          0.197
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.271,
          0.436,
          0.113,
          0.133
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.437,
          0.624,
          0.109,
          0.231
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.686,
          0.243,
          0.274
        ]
      }
    ]
  },
  {
    "time": 9.167,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.427,
          0.197,
          0.145,
          0.195
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.272,
          0.435,
          0.113,
          0.133
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.437,
          0.623,
          0.108,
          0.23
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.693,
          0.238,
          0.267
        ]
      }
    ]
  },
  {
    "time": 9.25,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.428,
          0.2,
          0.144,
          0.193
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.273,
          0.434,
          0.112,
          0.132
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.438,
          0.621,
          0.107,
          0.229
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.7,
          0.234,
          0.26
        ]
      }
    ]
  },
  {
    "time": 9.333,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.428,
          0.203,
          0.144,
          0.191
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.274,
          0.434,
          0.112,
          0.132
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.438,
          0.619,
          0.106,
          0.227
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.706,
          0.229,
          0.254
        ]
      }
    ]
  },
  {
    "time": 9.417,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.428,
          0.206,
          0.143,
          0.189
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.275,
          0.433,
          0.112,
          0.132
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.438,
          0.618,
          0.105,
          0.226
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.713,
          0.225,
          0.247
        ]
      }
    ]
  },
  {
    "time": 9.5,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.429,
          0.209,
          0.142,
          0.187
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.276,
          0.432,
          0.111,
          0.131
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.439,
          0.616,
          0.104,
          0.225
        ]
      },
      {
        "id": "hand-1",
        "label": "gloved hand",
        "confidence": 0.92,
        "box": [
          0.0,
          0.72,
          0.22,
          0.24
        ]
      }
    ]
  },
  {
    "time": 9.583,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.429,
          0.212,
          0.142,
          0.185
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.277,
          0.432,
          0.111,
          0.131
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.439,
          0.614,
          0.103,
          0.223
        ]
      }
    ]
  },
  {
    "time": 9.667,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.429,
          0.215,
          0.141,
          0.183
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.278,
          0.431,
          0.111,
          0.131
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.439,
          0.613,
          0.102,
          0.222
        ]
      }
    ]
  },
  {
    "time": 9.75,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.43,
          0.218,
          0.14,
          0.181
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.279,
          0.43,
          0.11,
          0.13
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.44,
          0.611,
          0.101,
          0.221
        ]
      }
    ]
  },
  {
    "time": 9.833,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.43,
          0.22,
          0.14,
          0.18
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.28,
          0.43,
          0.11,
          0.13
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.44,
          0.61,
          0.1,
          0.22
        ]
      }
    ]
  },
  {
    "time": 9.917,
    "detections": [
      {
        "id": "coil-1",
        "label": "solenoid coil",
        "confidence": 0.94,
        "box": [
          0.43,
          0.22,
          0.14,
          0.18
        ]
      },
      {
        "id": "nut-left",
        "label": "left brass nut \u00b7 \u00bc turn",
        "confidence": 0.96,
        "box": [
          0.28,
          0.43,
          0.11,
          0.13
        ]
      },
      {
        "id": "drain-1",
        "label": "copper outlet",
        "confidence": 0.91,
        "box": [
          0.44,
          0.61,
          0.1,
          0.22
        ]
      }
    ]
  }
]
