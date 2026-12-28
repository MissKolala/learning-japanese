// Renders an orientative grid for drawing characters or previewing the ones drawn before
export function GridOverlay () {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 size-full">
      <line
        x1={50}
        x2={50}
        y1={0}
        y2={100}
        stroke="#e8d3c0"
        strokeWidth={1.5}
        strokeDasharray="6 5"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1={0}
        x2={100}
        y1={50}
        y2={50}
        stroke="#e8d3c0"
        strokeWidth={1.5}
        strokeDasharray="6 5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
