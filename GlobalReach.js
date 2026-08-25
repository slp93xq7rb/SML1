'use client';

import dynamic from 'next/dynamic';
import SectionIntro from './SectionIntro';

const GlobeScene = dynamic(
  () => import('./three/GlobeScene').then((mod) => mod.default),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 flex items-center justify-center bg-transparent">
        <div className="w-16 h-16 rounded-full border border-ink-faint/30 animate-pulse" />
      </div>
    ),
  }
);

const POINTS = [
  {
    label: 'Headquartered in London',
    detail:
      'Built and supported from the UK, with a team that keeps GMT/BST honest for every account you connect.',
  },
  {
    label: 'Runs on your audience’s clock',
    detail:
      'Set a home base per client or brand. Social Lab converts every send time to where your followers actually are.',
  },
  {
    label: 'No region left on read-only',
    detail:
      'From Lagos to Singapore, connect accounts anywhere. Data residency and language settings travel with the account.',
  },
];

export default function GlobalReach() {
  return (
    <section
      id="global"
      className="relative py-24 md:py-32 border-t border-line overflow-hidden"
    >
      <div className="max-w-content mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 relative">
            <div className="relative aspect-square w-full max-w-[520px] mx-auto bracket-frame text-ink-faint">
              <GlobeScene className="absolute inset-0" />
            </div>
            <div className="text-center mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint">
              Fig. 02 — Twenty-four time zones, one queue
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <SectionIntro
              index="Bench 02"
              eyebrow="Built in the UK. Built for everywhere."
              title={
                <>
                  Your audience doesn’t
                  <br />
                  keep UK hours.
                  <br />
                  <span className="text-signal">Neither do we.</span>
                </>
              }
              copy="Social Lab was designed on a London desk for creators who post to five continents before lunch. Every schedule, report and approval routes on local time, automatically."
            />

            <div className="mt-10 flex flex-col gap-0 border-t border-line">
              {POINTS.map((p, i) => (
                <div
                  key={i}
                  className="reveal py-6 border-b border-line grid grid-cols-[auto_1fr] gap-5"
                >
                  <span className="font-mono text-[11px] text-signal pt-1">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <div className="font-display text-[17px] text-ink mb-1.5">
                      {p.label}
                    </div>
                    <p className="text-ink-soft text-[14.5px] leading-relaxed max-w-[440px]">
                      {p.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
