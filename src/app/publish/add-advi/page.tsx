"use client";
import AddAdviSection from '@/components/AddAdviSection';

export default function AddAdviPage() {
  return (
    <main className="min-h-screen bg-gray-900 overflow-hidden">
      <style jsx global>{`
        .capturing .group-hover\\:scale-105,
        .capturing .group-hover\\:opacity-100,
        .capturing .group-hover\\:translate-y-0,
        .capturing .group-hover\\:from-black\\/30,
        .capturing .group-hover\\:via-black\\/20,
        .capturing .group-hover\\:to-black\\/30,
        .capturing .group-hover\\:border-blue-500,
        .capturing .group-hover\\:shadow-\\[0_0_20px_rgba\\(59\\,130\\,246\\,0\\.6\\)\\] {
          opacity: 0 !important;
          transform: none !important;
          border: none !important;
          box-shadow: none !important;
          background: none !important;
        }
        .adv-number {
          cursor: move;
          user-select: none;
          transition: transform 0.2s ease;
        }
        .adv-number:hover {
          transform: scale(1.02);
        }
        .adv-number.dragging {
          transform: scale(1.05);
        }
        .capturing .adv-number {
          display: none !important;
        }
        .capturing .position-guide {
          display: none !important;
        }
        .capturing .aspect-ratio-badge {
          display: none !important;
        }
        .capturing .size-mismatch-badge {
          display: none !important;
        }
        .capturing .fit-to-screen-btn {
          display: none !important;
        }
        .capturing .image-size-info {
          display: none !important;
        }
        .position-guide {
          pointer-events: none;
          border: 2px dashed;
          opacity: 0;
          transition: opacity 0.2s;
          mix-blend-mode: difference;
        }
        .adv-number:hover + .position-guide,
        .adv-number.dragging + .position-guide {
          opacity: 1;
        }
        .graffiti-thumbs {
          text-shadow:
            2px 2px 0 #000,
            -2px -2px 0 #000,
            2px -2px 0 #000,
            -2px 2px 0 #000,
            0 4px 12px #00ffea,
            0 0 8px #ff00c8;
          filter: drop-shadow(0 0 6px #fff) drop-shadow(0 0 2px #00ffea);
          font-weight: bold;
          color: #fff700;
          border-radius: 8px;
        }
      `}</style>

      {/* Pole 1-7 · 1920×900 Section */}
      <div className="pt-8 pb-4">
        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-2 text-gray-400 text-sm font-medium tracking-widest uppercase">
            <svg width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
            Pole 1 – 7 · 1920 × 900 px · Add ADVI
          </span>
        </div>
        <AddAdviSection canvasWidth={1920} canvasHeight={900} />
      </div>

      {/* Divider */}
      <div className="flex items-center justify-center py-6 px-8">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent" />
      </div>

      {/* Pole 8-13 · 1920×960 Section */}
      <div className="pb-8">
        <div className="text-center mb-4">
          <span className="inline-flex items-center gap-2 text-gray-400 text-sm font-medium tracking-widest uppercase">
            <svg width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
            Pole 8 – 13 · 1920 × 960 px · Add ADVI
          </span>
        </div>
        <AddAdviSection canvasWidth={1920} canvasHeight={960} />
      </div>
    </main>
  );
}
