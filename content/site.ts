export const siteConfig = {
  name: "SightUI",
  tagline: "UI components for apps that see",
  description:
    "Real-time camera overlays, capture guides, vision Q&A & machine HUDs across industries. Bring your own charts for analytics.",
  url: "https://sightui.dev",
  registryAddCommand:
    "npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json",
  installAllCommand: "npx shadcn@latest add @sightui/all",
  nav: [
    { title: "Components", href: "/components" },
    { title: "Docs", href: "/docs" },
  ],
  modes: [
    {
      id: "watch" as const,
      label: "Watch",
      devices: "CCTV, traffic, site cameras",
      summary:
        "Operators watching multiple streams over hours: live overlays, status tiles, camera grids, and chronological alert feeds.",
    },
    {
      id: "aim" as const,
      label: "Aim",
      devices: "Phone cameras, handheld scanners",
      summary:
        "People holding a camera for seconds: framing guides, permission recovery, and live vision answers.",
    },
    {
      id: "supervise" as const,
      label: "Supervise",
      devices: "Robots, drones, autonomous vehicles",
      summary:
        "Machines acting on their own while humans watch intent, approve exceptions, and trigger immediate stops.",
    },
    {
      id: "glance" as const,
      label: "Glance",
      devices: "Vehicles, smart glasses",
      summary:
        "Eyes busy on the road or task: one high-contrast directional cue of five words or fewer that clears on its own.",
    },
  ],
  domains: [
    "Security & Perimeter",
    "Traffic & Parking",
    "Construction & PPE",
    "Retail & Warehouse",
    "Manufacturing QC",
    "Field Repair & Inspection",
    "Food, Plants & Healthcare",
    "Robotics & Drones",
    "Automotive & Glasses",
  ],
  boundary: {
    title: "Camera AI UI only",
    description:
      "SightUI owns everything from opening the lens to reviewing real-time detections, answering questions about footage, masking sensitive areas, and gating machine actions. Reporting dashboards, KPI charts, and BI tables belong in Recharts, Tremor, or shadcn charts.",
  },
}
