# Vision Answer

Ask a vision-language model about camera footage, display explicit uncertainty, and jump straight to supporting frames.

- Mode: `shared`
- Domains: Security & Perimeter, Field Repair & Inspection, Food, Plants & Healthcare, Automotive & Glasses

## Install

```bash
npx shadcn@latest registry add @sightui=https://sightui.dev/r/{name}.json
npx shadcn@latest add @sightui/vision-answer
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `state` | `"idle" \| "looking" \| "answered" \| "error"` | — | Current request lifecycle state. |
| `data` | `VisionAnswerData` | — | Question, answer text, certainty (`sure` | `unsure`), and evidence frames. |
| `onAsk` | `(question: string) => void` | — | Called with trimmed non-empty question when submitted. |
| `onEvidence` | `(evidence: Evidence) => void` | — | Called when the user clicks a timestamped evidence chip. |
| `onRetry` | `() => void` | — | Optional retry handler displayed in the error banner. |
| `suggestions` | `string[]` | — | Quick prompt chips tailored to the domain. |
| `errorMessage` | `string` | — | Custom message shown when `state` is `error`. |
| `labels` | `VisionAnswerLabels` | — | Override placeholder, buttons, uncertainty badge, and empty-evidence copy. |
| `className` | `string` | — | Additional CSS classes applied to the card wrapper. |

## Usage

```tsx
<VisionAnswer
  state="answered"
  data={{
    question: "When did the white truck leave the lot?",
    answer: "The white truck exited the north gate at 1:23.",
    certainty: "sure",
    evidence: [{ time: 83, cameraId: "lot-north" }],
  }}
  onAsk={handleAsk}
  onEvidence={(ev) => seekTo(ev.time)}
/>
```

## When to use

- Letting users ask natural-language questions over recorded clips or live scenes.
- Surfacing timestamped frame evidence chips that seek a video player when clicked.

## When not to use

- Open-ended general text chat unrelated to camera footage or visual evidence.

## Accessibility

- Announces loading state once via a single polite live region without locking or clearing the user's input on error.
- Renders answers strictly as plain text nodes so model output cannot inject HTML.
