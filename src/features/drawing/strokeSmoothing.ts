export const LINE_WIDTH = 18
export const SMOOTHING = 0.35
export const MIN_DISTANCE = 1.5
const WIDTH_SMOOTHING = 0.3

export function widthFor(sample: Pick<StrokeSample, 'pressure' | 'pointerType'>): number {
  if (sample.pointerType !== 'pen' || sample.pressure <= 0) return LINE_WIDTH
  return LINE_WIDTH * (0.5 + Math.min(sample.pressure, 1))
}

const distance = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)
const midpoint = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })
const toPoint = ({ x, y }: Point): Point => ({ x, y })

export function startStroke(sample: StrokeSample): Stroke {
  const start = toPoint(sample)
  let lastAccepted: Point = start
  let lastRaw: Point = start
  let smoothed: Point = start
  let curveStart: Point = start
  let width = widthFor(sample)

  return {
    dot: { x: start.x, y: start.y, radius: width / 2 },

    add(next) {
      lastRaw = toPoint(next)
      if (distance(lastRaw, lastAccepted) < MIN_DISTANCE) return []
      lastAccepted = lastRaw

      const previous = smoothed
      smoothed = {
        x: smoothed.x + (lastRaw.x - smoothed.x) * SMOOTHING,
        y: smoothed.y + (lastRaw.y - smoothed.y) * SMOOTHING,
      }
      width += (widthFor(next) - width) * WIDTH_SMOOTHING

      const to = midpoint(previous, smoothed)
      const segment = { from: curveStart, control: previous, to, width }
      curveStart = to
      return [segment]
    },

    end() {
      if (distance(curveStart, lastRaw) < 0.01) return []
      const segment = { from: curveStart, control: smoothed, to: lastRaw, width }
      curveStart = lastRaw
      smoothed = lastRaw
      return [segment]
    },
  }
}
