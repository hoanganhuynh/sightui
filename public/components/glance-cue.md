# Glance Cue

Single glanceable HUD cue (>=32px, <=5 words, priority-ordered, auto-dismissing) for vehicle and smart-glasses webviews.

- Mode: `glance`
- Domains: Automotive & Glasses, Field Repair & Inspection, Robotics & Drones

## Important Warnings

- Not a safety device: Glance Cue is a web/webview UI indicator and does NOT replace certified automotive ADAS hardware or safety instrumentation.
- Designed for web, webview, and browser prototypes; native CarPlay, Android Auto, and headset SDKs are out of scope for v1.

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/glance-cue
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `cues` | `Cue[]` | — | Active cue candidates; only the highest-priority non-dismissed cue renders. |
| `infoMs` | `number` | `4000` | Milliseconds before `info` cues auto-dismiss. |
| `cautionMs` | `number` | `6000` | Milliseconds before `caution` cues auto-dismiss. |
| `labels` | `GlanceCueLabels` | — | Custom screen-reader direction and level labels. |
| `className` | `string` | — | Additional CSS classes applied to the HUD pill. |

## Usage

```tsx
<GlanceCue
  cues={[{ id: "bs-1", text: "Cyclist right", level: "urgent", direction: "right" }]}
/>
```

## When to use

- Surfacing one critical directional prompt (blind spot, sign translation, hands-free step) while eyes are busy.
- Prototyping webview or HUD interfaces for vehicles and smart glasses.

## When not to use

- Dense logs, forms, or multi-item lists (use Event List instead).
- As a certified automotive ADAS warning or safety system.

## Accessibility

- Uses `role='alert'` for urgent hazards and `role='status'` for info/caution.
- Always pairs directional arrows with screen-reader text and warns in dev when cues exceed five words.
