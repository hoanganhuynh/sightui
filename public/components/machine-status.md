# Machine Status

Supervisory console card showing what an autonomous robot, drone, or vehicle is doing, next step, approval gates, and stop.

- Mode: `supervise`
- Domains: Robotics & Drones, Retail & Warehouse, Construction & PPE, Automotive & Glasses

## Important Warnings

- Not a safety device: the UI Stop button sends an application command and does NOT replace certified physical E-stop hardware or safety-rated control systems.

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/machine-status
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `name` | `string` | — | Machine or robot identifier. |
| `mode` | `"auto" \| "awaiting" \| "manual" \| "stopped" \| "lost"` | — | Current supervisory autonomy state. |
| `doing` | `string` | — | Plain-language summary of what the machine is doing right now. |
| `next` | `string` | — | Upcoming planned action displayed after 'Next:'. |
| `reason` | `string` | — | Reason shown when `mode` is `stopped`. |
| `request` | `MachineRequest` | — | Pending `{ id, title, detail, expiresAt }` approval prompt. |
| `onApprove` | `(id: string) => void` | — | Called with `request.id` when the operator clicks Approve. |
| `onDeny` | `(id: string) => void` | — | Called with `request.id` when the operator clicks Deny. |
| `onStop` | `() => void` | — | Immediately triggers stop without confirmation. |
| `lastSeen` | `string` | — | ISO 8601 timestamp displayed when connection is lost. |
| `battery` | `number` | — | Battery percentage displayed with tabular numerals. |
| `latencyMs` | `number` | — | Telemetry link latency in milliseconds. |
| `labels` | `MachineStatusLabels` | — | Custom copy for modes, actions, and lost-connection stop warning. |
| `className` | `string` | — | Additional CSS classes applied to the card wrapper. |

## Usage

```tsx
<MachineStatus
  name="Warehouse-Bot-04"
  mode="awaiting"
  doing="Paused at aisle 3 intersection"
  next="Deliver tote to packing bay"
  request={{ id: "req-12", title: "Confirm clear path", detail: "Person detected near pallet rack" }}
  onApprove={handleApprove}
  onDeny={handleDeny}
  onStop={handleStop}
/>
```

## When to use

- Showing human supervisors what a delivery robot, inspection drone, or autonomous machine is about to do.
- Gating ambiguous situations behind timed Approve/Deny prompts.

## When not to use

- Targeting, aiming, or weapon control interfaces for combat robots.
- As a certified hardware safety or industrial emergency-stop replacement.

## Accessibility

- Expired requests disable Approve/Deny and surface an explicit Expired badge.
- When connection is lost, Approve is disabled while Stop remains clickable with 'Stop (may not reach the machine)'.
