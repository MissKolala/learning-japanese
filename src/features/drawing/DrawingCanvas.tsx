import { useImperativeHandle, useRef, type PointerEvent, type Ref } from 'react';

import { GridOverlay } from './GridOverlay';
import { startStroke } from './strokeSmoothing';

type DrawingCanvasProps = {
  ref: Ref<DrawingCanvasHandle>;
  label: string;
  onDrawingChange: (hasDrawing: boolean) => void;
}

const SIZE = 512;
const INK = '#4a4039';

// Renders the area to draw a character during writing exercises
export function DrawingCanvas ({ ref, label, onDrawingChange }: DrawingCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stroke = useRef<Stroke | null>(null);
  const hasDrawing = useRef(false);

  // Gets and configures the canvas context
  function getCanvasContext () {
    const ctx = canvasRef.current?.getContext('2d');
  
    if (!ctx) {
      return null;
    }

    // Make the lines pretty
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    ctx.fillStyle = INK;
  
    return ctx;
  }

  // If something was drawn, notify of the change so the button to clear the canvas gets enabled
  function setHasDrawing (value: boolean) {
    if (hasDrawing.current === value) {
      return;
    }
  
    hasDrawing.current = value;
    onDrawingChange(value);
  }

  // Parses any of the pointer events into a drawn stroke
  function parsePointerEventToStroke (canvas: HTMLCanvasElement, event: globalThis.PointerEvent): StrokeSample {
    const rect = canvas.getBoundingClientRect();
    const scaleX = rect.width ? SIZE / rect.width : 1;
    const scaleY = rect.height ? SIZE / rect.height : 1;
  
    // The scaling is for when the canvas size is different that SIZE
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
      pressure: event.pressure,
      pointerType: event.pointerType,
    };
  }

  // Draws each line smoothly based on what the user is drawing
  function drawSegments (segments: StrokeSegment[]) {
    const ctx = getCanvasContext();
  
    if (!ctx) {
      return;
    }

    for (const { from, control, to, width } of segments) {
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.quadraticCurveTo(control.x, control.y, to.x, to.y); // This smoothens
      ctx.stroke();
    }
  }

  // Handles click-and-hold on the canvas (or touching it) to start drawing
  function handlePointerDown (event: PointerEvent<HTMLCanvasElement>) {
    // Ignore any mouse clicks that aren't the left-click
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }
  
    // Keep listening to the pointer
    if (event.currentTarget.setPointerCapture) {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    stroke.current = startStroke(parsePointerEventToStroke(event.currentTarget, event.nativeEvent));
  
    const { dot } = stroke.current; // First spot
    const ctx = getCanvasContext();
  
    if (ctx) {
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, dot.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  
    setHasDrawing(true);
  }

  // Handles the pointer moving from its initial position (user is drawing)
  function handlePointerMove (event: PointerEvent<HTMLCanvasElement>) {
    if (!stroke.current) {
      return;
    }

    // The coalescing to keep track of each movement
    const canvas = event.currentTarget;
    const coalesced = event.nativeEvent.getCoalescedEvents ? event.nativeEvent.getCoalescedEvents() : [];
    const readings = coalesced.length > 0 ? coalesced : [event.nativeEvent];

    // Then, we pick each movement read and parse it to a smooth stroke
    for (const reading of readings) {
      drawSegments(stroke.current.add(parsePointerEventToStroke(canvas, reading)));
    }
  }

  // Handles when the user stops pressing so the drawing ends
  function endStroke () {
    if (stroke.current) {
      // In case there were anything left to be drawn, since the smoothing adds a delay
      drawSegments(stroke.current.end());
    }

    stroke.current = null;
  }

  // The DrawingCanvas is used by WriteSession. This allows WriteSession to manipulate the DrawingCanvas
  useImperativeHandle(ref, () => ({
    clear() {
      // Allows clearing the DrawingCanvas
      getCanvasContext()?.clearRect(0, 0, SIZE, SIZE);
      setHasDrawing(false);
    },
    toDataURL() {
      // Allows getting an image of what's drawn in DrawingCanvas so it can be used for the previews
      return canvasRef.current?.toDataURL('image/png') ?? '';
    },
  }))

  // Render the canvas
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl border-2 border-line bg-white shadow-soft">
      <GridOverlay />
      <canvas
        ref={canvasRef}
        width={SIZE}
        height={SIZE}
        role="img"
        aria-label={label}
        className="absolute inset-0 size-full cursor-crosshair touch-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endStroke}
        onPointerCancel={endStroke}
      />
    </div>
  );
}
