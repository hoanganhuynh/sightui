export const siteConfig = {
  name: "SightUI",
  repository: "https://github.com/hoanganhuynh/sightui",
  tagline: "UI components for apps that see",
  description:
    "Open-source React components for live video, detection overlays, camera alerts and 3D scenes.",
  url: "https://sightui.dev",
  registryAddCommand:
    "npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json",
  installAllCommand: "npx shadcn@latest add @sightui/all",
  nav: [
    { title: "Components", href: "/components" },
    { title: "Use cases", href: "/use-cases" },
    { title: "Icons", href: "/icons", isWideOnly: true },
    { title: "How to use", href: "/docs/how-to-use" },
  ] as { title: string; href: string; isWideOnly?: boolean }[],
  platforms: [
    { id: "react", label: "Web & ReactJS" },
    { id: "mobile", label: "Mobile Apps" },
    { id: "go", label: "Golang" },
    { id: "rust", label: "Rust" },
    { id: "python", label: "Python / YOLO" },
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
    title: "Connect your existing vision stack",
    description:
      "Your backend sends detections and events. SightUI displays them on the feed and lets operators respond.",
  },
}
