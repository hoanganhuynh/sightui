export const siteConfig = {
  name: "SightUI",
  tagline: "UI components for apps that see",
  description:
    "Real-time camera AI interfaces for Web, ReactJS & Mobile — fed by one normalized JSON/WebSocket schema from Golang, Rust, Python, or edge models. Bring your own charts for analytics.",
  url: "https://sightui.dev",
  registryAddCommand:
    "npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json",
  installAllCommand: "npx shadcn@latest add @sightui/all",
  nav: [
    { title: "Components", href: "/components" },
    { title: "Use cases", href: "/use-cases" },
    { title: "How to use", href: "/docs/how-to-use" },
  ],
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
    title: "Camera AI UI only — every stack welcome",
    description:
      "SightUI owns everything from opening the lens to real-time AI insights, vision Q&A, privacy masking, and human approvals. Your inference backend can run in Golang, Rust, Python, or edge ONNX, while BI dashboards stay in Recharts or Tremor.",
  },
}
