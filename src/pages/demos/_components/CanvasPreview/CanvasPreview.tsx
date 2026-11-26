/** CSS-drawn stand-in for the canvas miniapp, which only loads once opened. */
export default function CanvasPreview() {
  return (
    <div className="canvas-art" aria-hidden="true">
      <div className="canvas-art__toolbar" />
      <div className="canvas-art__stage">
        <div className="canvas-art__shape canvas-art__shape--circle" />
        <div className="canvas-art__shape canvas-art__shape--square" />
        <div className="canvas-art__shape canvas-art__shape--line" />
      </div>
      <div className="canvas-art__panel" />
    </div>
  );
}
