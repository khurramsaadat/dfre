/**
 * Shared overlay components for box image info display.
 * - BoxImageOverlay: Center hover modal showing file name, image/box sizes, aspect ratios
 * - BoxInfoBar: Bottom gradient bar showing image/box dimensions and ratios
 *
 * Three-tier color logic:
 *   Green  (#059669 / #4ade80) — exact pixel match
 *   Amber  (#d97706 / #fbbf24) — pixels differ but aspect ratio within 3% tolerance
 *   Red    (#dc2626 / #f87171) — aspect ratio mismatch (>3%)
 */

/** Resolve three-tier indicator color for overlays (dark text) */
function ratioColor(arMatch: boolean, exactMatch: boolean): string {
  if (!arMatch) return '#dc2626';
  if (!exactMatch) return '#d97706';
  return '#059669';
}

/** Resolve three-tier indicator color for info bar (light text on dark bg) */
function ratioColorLight(arMatch: boolean, exactMatch: boolean): string {
  if (!arMatch) return '#f87171';
  if (!exactMatch) return '#fbbf24';
  return '#4ade80';
}

/* ── Center Hover Modal ── */

interface BoxImageOverlayProps {
  fileName?: string;
  imageSize?: { width: number; height: number };
  boxWidth: number;
  boxHeight: number;
  arMatch: boolean;
}

export function BoxImageOverlay({ fileName, imageSize, boxWidth, boxHeight, arMatch }: BoxImageOverlayProps) {
  const imageRatio = imageSize ? (imageSize.width / imageSize.height).toFixed(2) : '0.00';
  const boxRatio = (boxWidth / boxHeight).toFixed(2);
  const isCompact = boxHeight < 250;
  const exactMatch = imageSize ? (imageSize.width === boxWidth && imageSize.height === boxHeight) : true;
  const color = ratioColor(arMatch, exactMatch);

  /* Compact single-row layout for short/wide boxes (e.g. Box 3 at 800×180) */
  if (isCompact) {
    return (
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 capturing:hidden">
        <div className="bg-white/60 backdrop-blur-xl px-6 py-3 rounded-2xl shadow-2xl border border-white/30 transform -translate-y-1 group-hover:translate-y-0 transition-transform duration-300 text-center max-w-[95%]">
          {fileName && (
            <div className="text-gray-900 text-xs tracking-wide mb-1.5 truncate uppercase font-medium" title={fileName}>{fileName}</div>
          )}
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {imageSize && (
              <div className="text-gray-800 text-sm font-semibold whitespace-nowrap">
                <span className="text-gray-700 text-[10px] uppercase tracking-widest mr-1.5">Image</span>
                {imageSize.width} × {imageSize.height}
                <span className="text-xs font-medium ml-1" style={{ color }}>({imageRatio})</span>
              </div>
            )}
            <div className="w-px h-4 bg-gray-400/40" />
            <div className="text-gray-800 text-sm font-semibold whitespace-nowrap">
              <span className="text-gray-700 text-[10px] uppercase tracking-widest mr-1.5">Box</span>
              {boxWidth} × {boxHeight}
              <span className="text-xs font-medium ml-1" style={{ color }}>({boxRatio})</span>
            </div>
          </div>
          <div className="text-gray-800 font-medium text-xs tracking-wider uppercase mt-1.5">Click to Change</div>
        </div>
      </div>
    );
  }

  /* Standard vertical layout for taller boxes */
  return (
    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 capturing:hidden">
      <div className="bg-white/60 backdrop-blur-xl px-8 py-6 rounded-3xl shadow-2xl border border-white/30 transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-300 text-center min-w-[280px] max-w-[90%]">
        {/* File name */}
        {fileName && (
          <div className="text-gray-900 text-sm tracking-wide mb-4 truncate uppercase font-medium" title={fileName}>
            {fileName}
          </div>
        )}

        {/* Image Size + inline ratio */}
        {imageSize && (
          <>
            <div className="text-gray-700 text-xs uppercase tracking-widest mb-1">Image Size</div>
            <div className="text-gray-800 text-lg font-semibold mb-3">
              {imageSize.width} × {imageSize.height} px
              <span className="text-sm font-medium ml-2" style={{ color }}>({imageRatio})</span>
            </div>
          </>
        )}

        {/* Divider */}
        <div className="w-full h-px bg-gray-300/60 mb-3" />

        {/* Box Size + inline ratio */}
        <div className="text-gray-700 text-xs uppercase tracking-widest mb-1">Box Size</div>
        <div className="text-gray-800 text-lg font-semibold mb-3">
          {boxWidth} × {boxHeight} px
          <span className="text-sm font-medium ml-2" style={{ color }}>({boxRatio})</span>
        </div>

        {/* Click to change */}
        <span className="text-gray-800 font-medium text-sm tracking-wider uppercase">Click to Change</span>
      </div>
    </div>
  );
}

/* ── Bottom Info Bar ── */

interface BoxInfoBarProps {
  imageSize: { width: number; height: number };
  boxWidth: number;
  boxHeight: number;
  arMatch: boolean;
}

export function BoxInfoBar({ imageSize, boxWidth, boxHeight, arMatch }: BoxInfoBarProps) {
  const imageRatio = (imageSize.width / imageSize.height).toFixed(2);
  const boxRatio = (boxWidth / boxHeight).toFixed(2);
  const exactMatch = imageSize.width === boxWidth && imageSize.height === boxHeight;
  const color = ratioColorLight(arMatch, exactMatch);

  return (
    <div
      className="image-size-info absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
      style={{
        fontSize: 14,
        color: '#f0f0f0',
        background: 'linear-gradient(to top, rgba(0,0,0,0.6), rgba(0,0,0,0.35))',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        padding: '6px 12px',
        lineHeight: 1.7,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>Box: {boxWidth} × {boxHeight}</span>
        <span>Image: {imageSize.width} × {imageSize.height}</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color }}>
        <span>Box Ratio: ({boxRatio})</span>
        <span>Image Ratio: ({imageRatio})</span>
      </div>
    </div>
  );
}
