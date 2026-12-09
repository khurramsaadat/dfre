"use client";
import DM3AssetsHeroLayout from '@/components/DM3AssetsHeroLayout';
import DM3AssetsV2HeroLayout from '@/components/DM3AssetsV2HeroLayout';

export default function ThreeAssetsPage() {
  return (
    <main className="min-h-screen bg-black">
      <div className="flex">
        {/* Pole 1-7 · 1920×900 – left */}
        <div className="flex-1 min-w-0">
          <div className="text-center pt-6 pb-2">
            <span className="inline-flex items-center gap-2 text-gray-400 text-xs font-medium tracking-widest uppercase">
              <svg width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
              Pole 1 – 7 · 1920 × 900 px
            </span>
          </div>
          <DM3AssetsHeroLayout widthFraction={0.5} />
        </div>

        {/* Vertical divider */}
        <div className="w-px bg-gradient-to-b from-transparent via-gray-600 to-transparent my-16 flex-shrink-0" />

        {/* Pole 8-13 · 1920×960 – right */}
        <div className="flex-1 min-w-0">
          <div className="text-center pt-6 pb-2">
            <span className="inline-flex items-center gap-2 text-gray-400 text-xs font-medium tracking-widest uppercase">
              <svg width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>
              Pole 8 – 13 · 1920 × 960 px
            </span>
          </div>
          <DM3AssetsV2HeroLayout widthFraction={0.5} />
        </div>
      </div>
    </main>
  );
}
