export const LINE_WIDTH = 18;
export const SMOOTHING = 0.35;
export const MIN_DISTANCE = 3;

const WIDTH_SMOOTHING = 0.3;

// Measures the distance between two points
function distance (start: Point, end: Point) { 
  return Math.hypot(start.x - end.x, start.y - end.y);
}

// Calculates the middle point between two
function midpoint (start: Point, end: Point): Point {
  return { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
}

// Calculates the width based on the pressure detected (when using a pen)
function getSmoothWidth (sample: StrokeSample): number {
  // If the line is not drawn with a pen, default to LINE_WIDTH
  if (sample.pointerType !== 'pen' || sample.pressure <= 0) {
    return LINE_WIDTH;
  }

  // Otherwise, take the pressure detected by the pen to smoothen the width
  return LINE_WIDTH * (0.5 + Math.min(sample.pressure, 1));
}

// Initializes a smoothened stroke
export function startStroke (sample: StrokeSample): Stroke {
  const start = { x: sample.x, y: sample.y };
  let lastAccepted: Point = start;
  let lastRaw: Point = start;
  let smoothed: Point = start;
  let curveStart: Point = start;
  let width = getSmoothWidth(sample);

  return {
    dot: { x: start.x, y: start.y, radius: width / 2 }, // Initial spot
    add(next) {
      // Handle a new point
      lastRaw = { x: next.x, y: next.y };

      // Ignore samples in less than the MIN_DISTANCE
      if (distance(lastRaw, lastAccepted) < MIN_DISTANCE) {
        return [];
      }

      // If the current sample was far enough from the previous sample, smoothen it 
      lastAccepted = lastRaw;

      const previous = smoothed;
      smoothed = {
        x: smoothed.x + (lastRaw.x - smoothed.x) * SMOOTHING,
        y: smoothed.y + (lastRaw.y - smoothed.y) * SMOOTHING,
      };
      width += (getSmoothWidth(next) - width) * WIDTH_SMOOTHING;

      const to = midpoint(previous, smoothed);
      const segment = { from: curveStart, control: previous, to, width };
      curveStart = to;

      return [segment];
    },
    end() {
      // Handle the last point if the distance to the previous one is noticeable
      if (distance(curveStart, lastRaw) < 0.01) {
        return [];
      }

      // If it is, smoothen it and draw it
      const segment = { from: curveStart, control: smoothed, to: lastRaw, width };
      curveStart = lastRaw;
      smoothed = lastRaw;

      return [segment];
    },
  };
}
