/** SightUI Iris. The two halves share one silhouette. */
export function Iris() {
  const curve = "M0 50Q20 13 50 13Q62 13 73 18L62 29H42C31 29 24 35 24 44S31 60 42 60H51L42 69H15Q6 61 0 50Z"
  return (
    <svg viewBox="0 0 100 100" className="size-6 shrink-0 fill-current" aria-hidden="true">
      <path d={curve} />
      <path d={curve} transform="rotate(180 50 50)" />
      <circle cx="50" cy="50" r="7.5" fill="#f65450" />
    </svg>
  )
}
