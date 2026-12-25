import type { DetectionFrame } from "@/registry/sightui/lib/sightui"

// Tracked cashier shift, per-customer items, missed cart item, shelf stock gap & Lane 3 for R2 demo/cam-retail.{mp4,webm}?v=2 (12 fps, 5.0s).
export const CAM_RETAIL_FRAMES: DetectionFrame[] = [
  {
    "time": 0.0,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.21,
          0.14,
          0.32
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.14,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.64,
          0.12,
          0.33
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.34,
          0.68,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 0.083,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.211,
          0.14,
          0.319
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.152,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.64,
          0.12,
          0.33
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.335,
          0.678,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 0.167,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.212,
          0.14,
          0.318
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.163,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.639,
          0.12,
          0.331
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.33,
          0.677,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 0.25,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.212,
          0.14,
          0.318
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.175,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.639,
          0.12,
          0.331
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.325,
          0.675,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 0.333,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.213,
          0.14,
          0.317
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.187,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.639,
          0.12,
          0.331
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.32,
          0.673,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 0.417,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.214,
          0.14,
          0.316
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.198,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.638,
          0.12,
          0.332
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.315,
          0.672,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 0.5,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.215,
          0.14,
          0.315
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.21,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.638,
          0.12,
          0.332
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.31,
          0.67,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 0.583,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.216,
          0.14,
          0.314
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.223,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.638,
          0.12,
          0.332
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.305,
          0.667,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 0.667,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.217,
          0.14,
          0.313
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.237,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.637,
          0.12,
          0.333
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.3,
          0.663,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 0.75,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.217,
          0.14,
          0.312
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.25,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.637,
          0.12,
          0.333
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.295,
          0.66,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 0.833,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.218,
          0.14,
          0.312
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.263,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.637,
          0.12,
          0.333
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.29,
          0.657,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 0.917,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.219,
          0.14,
          0.311
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.277,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.636,
          0.12,
          0.334
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.285,
          0.653,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 1.0,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.29,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.636,
          0.12,
          0.334
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.28,
          0.65,
          0.11,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 1.083,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.595,
          0.225,
          0.143,
          0.305
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.303,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.636,
          0.12,
          0.334
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.275,
          0.648,
          0.112,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 1.167,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.59,
          0.23,
          0.147,
          0.3
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.317,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.635,
          0.12,
          0.335
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.27,
          0.647,
          0.113,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 1.25,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.585,
          0.235,
          0.15,
          0.295
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.33,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.635,
          0.12,
          0.335
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.265,
          0.645,
          0.115,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 1.333,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.58,
          0.24,
          0.153,
          0.29
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.343,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.635,
          0.12,
          0.335
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.26,
          0.643,
          0.117,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 1.417,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.575,
          0.245,
          0.157,
          0.285
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.357,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.634,
          0.12,
          0.336
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.255,
          0.642,
          0.118,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 1.5,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.57,
          0.25,
          0.16,
          0.28
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.37,
          0.065,
          0.08
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.634,
          0.12,
          0.336
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.25,
          0.64,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 1.583,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.567,
          0.252,
          0.162,
          0.278
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.383,
          0.065,
          0.082
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.634,
          0.12,
          0.336
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.245,
          0.637,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 1.667,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.563,
          0.253,
          0.163,
          0.277
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.397,
          0.065,
          0.083
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.633,
          0.12,
          0.337
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.24,
          0.633,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 1.75,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.56,
          0.255,
          0.165,
          0.275
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.41,
          0.065,
          0.085
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.633,
          0.12,
          0.337
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.235,
          0.63,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 1.833,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.557,
          0.257,
          0.167,
          0.273
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.423,
          0.065,
          0.087
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.633,
          0.12,
          0.337
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.23,
          0.627,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 1.917,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.553,
          0.258,
          0.168,
          0.272
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.437,
          0.065,
          0.088
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.632,
          0.12,
          0.338
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.225,
          0.623,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 2.0,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.55,
          0.26,
          0.17,
          0.27
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.505,
          0.45,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.632,
          0.12,
          0.338
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.62,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 2.083,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.555,
          0.257,
          0.167,
          0.273
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.51,
          0.452,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.632,
          0.12,
          0.338
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.619,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 2.167,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.56,
          0.253,
          0.163,
          0.277
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.515,
          0.453,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.631,
          0.12,
          0.339
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.618,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 2.25,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.565,
          0.25,
          0.16,
          0.28
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.52,
          0.455,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.631,
          0.12,
          0.339
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.618,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 2.333,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.57,
          0.247,
          0.157,
          0.283
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.525,
          0.457,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.631,
          0.12,
          0.339
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.617,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 2.417,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.575,
          0.243,
          0.153,
          0.287
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.53,
          0.458,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.616,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 2.5,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.58,
          0.24,
          0.15,
          0.29
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.535,
          0.46,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.615,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 2.583,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.582,
          0.238,
          0.149,
          0.292
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.54,
          0.463,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.614,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 2.667,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.583,
          0.237,
          0.148,
          0.293
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.545,
          0.467,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.613,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 2.75,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.585,
          0.235,
          0.147,
          0.295
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.55,
          0.47,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.613,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 2.833,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.587,
          0.233,
          0.147,
          0.297
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.555,
          0.473,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.612,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 2.917,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.588,
          0.232,
          0.146,
          0.298
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.56,
          0.477,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.611,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 3.0,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.59,
          0.23,
          0.145,
          0.3
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.565,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 3.083,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.592,
          0.228,
          0.144,
          0.302
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.568,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 3.167,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.593,
          0.227,
          0.143,
          0.303
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.572,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 3.25,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.595,
          0.225,
          0.142,
          0.305
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.575,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 3.333,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.597,
          0.223,
          0.142,
          0.307
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.578,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 3.417,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.598,
          0.222,
          0.141,
          0.308
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.582,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 3.5,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.585,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 3.583,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.586,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 3.667,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.586,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 3.75,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.587,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 3.833,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.587,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 3.917,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.588,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 4.0,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.588,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 4.083,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.589,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 4.167,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.589,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 4.25,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.59,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 4.333,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.591,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 4.417,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.591,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 4.5,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.592,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 4.583,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.592,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 4.667,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.593,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 4.75,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.593,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 4.833,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.594,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 4.917,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.594,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  },
  {
    "time": 5.0,
    "detections": [
      {
        "id": "cashier-04",
        "label": "cashier #04 \u00b7 3h42m",
        "confidence": 0.98,
        "box": [
          0.6,
          0.22,
          0.14,
          0.31
        ]
      },
      {
        "id": "belt-item",
        "label": "Cust A \u00b7 item #5",
        "confidence": 0.95,
        "box": [
          0.595,
          0.48,
          0.065,
          0.09
        ]
      },
      {
        "id": "cust-a-cart",
        "label": "Cust A \u00b7 5/5 items",
        "confidence": 0.94,
        "box": [
          0.49,
          0.63,
          0.12,
          0.34
        ]
      },
      {
        "id": "cart-b-missed",
        "label": "cart B \u00b7 1 missed",
        "confidence": 0.93,
        "box": [
          0.64,
          0.78,
          0.12,
          0.19
        ]
      },
      {
        "id": "aisle-shelf-gap",
        "label": "shelf \u00b7 low stock",
        "confidence": 0.92,
        "box": [
          0.055,
          0.56,
          0.085,
          0.16
        ]
      },
      {
        "id": "aisle-shopper",
        "label": "shopper \u00b7 browsing",
        "confidence": 0.95,
        "box": [
          0.22,
          0.61,
          0.12,
          0.18
        ]
      },
      {
        "id": "lane-3-closed",
        "label": "Lane 3 \u00b7 0 staff",
        "confidence": 0.97,
        "box": [
          0.855,
          0.06,
          0.13,
          0.52
        ]
      }
    ]
  }
]
