import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, Grid3x3, MapPin } from 'lucide-react';
import { HERITAGE_SITES } from '../data/heritageData';
import { ModelKey } from '../types';
import { HeritageImage } from './HeritageImage';

interface VirtualWalkSectionProps {
  selectedSiteId: ModelKey;
  onSelectSite: (id: ModelKey) => void;
  onOpenIn3D: (id: ModelKey) => void;
}

export function VirtualWalkSection({
  selectedSiteId,
  onSelectSite,
  onOpenIn3D,
}: VirtualWalkSectionProps) {
  const [inTour, setInTour] = useState(true);
  const [stopIndex, setStopIndex] = useState(0);

  const site = HERITAGE_SITES.find((s) => s.id === selectedSiteId) || HERITAGE_SITES[0];
  const stops = site.tourStops;
  const activeStop = stops[Math.min(stopIndex, stops.length - 1)];
  const progressPct = ((stopIndex + 1) / stops.length) * 100;

  useEffect(() => {
    setStopIndex(0);
  }, [selectedSiteId]);

  const handleStartTour = (id: ModelKey) => {
    onSelectSite(id);
    setStopIndex(0);
    setInTour(true);
  };

  const goPrev = () => setStopIndex((i) => Math.max(0, i - 1));
  const goNext = () => setStopIndex((i) => Math.min(stops.length - 1, i + 1));

  return (
    <section
      id="virtual-walk"
      className="border-t border-[#0E1B2E]/10 bg-[#F7F4EE] py-20 sm:py-24"
      aria-labelledby="virtual-walk-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#6E2428] uppercase">
              Image-Based Guided Tour
            </p>
            <h2
              id="virtual-walk-heading"
              className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E] sm:text-4xl lg:text-[42px]"
            >
              Virtual Heritage Walk
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#434D5B] sm:text-base">
              Step through curated visual stops for each monument with historical commentary and
              architectural notes. Because genuine 360° equirectangular panoramas are unavailable in
              this dataset, each walk is presented as a high-resolution image-based guided tour.
            </p>
          </div>

          {inTour && (
            <button
              type="button"
              onClick={() => setInTour(false)}
              className="inline-flex cursor-pointer items-center gap-2 self-start border border-[#0E1B2E]/25 bg-white px-4 py-2.5 text-xs font-medium text-[#0E1B2E] transition-colors hover:border-[#0E1B2E] lg:self-auto whitespace-nowrap shrink-0"
            >
              <Grid3x3 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to Tour Selection</span>
            </button>
          )}
        </div>

        {!inTour ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HERITAGE_SITES.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col border border-[#0E1B2E]/12 bg-white transition-colors hover:border-[#B38A3C]"
              >
                <HeritageImage
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.name}
                  className="aspect-[4/3] w-full"
                  imgClassName="group-hover:scale-105"
                />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-[#566070]">
                    {item.district} · {item.tourStops.length} Guided Stops
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#0E1B2E]">
                    {item.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#434D5B]">
                    {item.shortDescription}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleStartTour(item.id)}
                    className="mt-5 inline-flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 bg-[#0E1B2E] px-4 py-2 text-xs font-medium text-[#F7F4EE] transition-colors hover:bg-[#172B47]"
                  >
                    <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Begin Guided Walk</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="border border-[#0E1B2E]/15 bg-white">
            {/* Tour Switcher Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0E1B2E]/10 bg-[#ECE6DA]/60 px-5 py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                {HERITAGE_SITES.map((item) => {
                  const active = item.id === site.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleStartTour(item.id)}
                      className={`cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'border-[#0E1B2E] bg-[#0E1B2E] text-white'
                          : 'border-[#0E1B2E]/15 bg-white text-[#0E1B2E] hover:border-[#B38A3C]'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
              <p className="font-mono text-xs font-medium text-[#0E1B2E] tabular-nums">
                Stop {stopIndex + 1} of {stops.length}
              </p>
            </div>

            {/* Thin Progress Bar */}
            <div className="h-1 w-full bg-[#ECE6DA]" role="progressbar" aria-valuenow={Math.round(progressPct)} aria-valuemin={0} aria-valuemax={100}>
              <div
                className="h-full bg-[#B38A3C] transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Main Tour Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative bg-[#0E1B2E] lg:col-span-7">
                <HeritageImage
                  src={activeStop.image}
                  alt={`${site.name} — ${activeStop.title}`}
                  fallbackTitle={`${site.name} — ${activeStop.title}`}
                  objectPosition={activeStop.objectPosition}
                  scale={activeStop.zoomScale}
                  className="aspect-[16/11] w-full lg:h-full lg:min-h-[440px]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1B2E]/88 via-[#0E1B2E]/35 to-transparent p-5 text-[#F7F4EE]">
                  <p className="text-[11px] tracking-wider text-[#D4B062] uppercase">
                    {activeStop.viewpointNote}
                  </p>
                  <p className="mt-1 font-serif text-xl font-medium sm:text-2xl">
                    {site.name} — {activeStop.title}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <p className="flex items-center gap-1.5 text-xs text-[#6E2428]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {site.district}, {site.state}
                    </span>
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E]">
                    {activeStop.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#566070]">{activeStop.subtitle}</p>

                  <p className="mt-5 text-sm leading-relaxed text-[#1D2430] sm:text-base">
                    {activeStop.description}
                  </p>

                  <div className="mt-6 border border-[#0E1B2E]/10 bg-[#F7F4EE] p-4">
                    <p className="text-xs font-semibold tracking-wider text-[#6E2428] uppercase">
                      Historical Note
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">
                      {activeStop.historicalFact}
                    </p>
                  </div>

                  {/* Quick Stop Selector */}
                  <div className="mt-6">
                    <p className="mb-2 text-xs text-[#566070]">Jump to stop</p>
                    <div className="grid grid-cols-2 gap-2">
                      {stops.map((st, idx) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setStopIndex(idx)}
                          className={`cursor-pointer truncate border px-3 py-2 text-left text-xs transition-colors ${
                            idx === stopIndex
                              ? 'border-[#B38A3C] bg-[#0E1B2E] font-medium text-[#F7F4EE]'
                              : 'border-[#0E1B2E]/12 bg-white text-[#374151] hover:border-[#0E1B2E]/40'
                          }`}
                        >
                          <span className="font-mono tabular-nums">0{idx + 1}.</span> {st.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Prev / Next Controls */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#0E1B2E]/10 pt-5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={goPrev}
                      disabled={stopIndex === 0}
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 border border-[#0E1B2E]/25 bg-white px-4 py-2 text-xs font-medium text-[#0E1B2E] transition-colors hover:border-[#0E1B2E] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      disabled={stopIndex === stops.length - 1}
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 bg-[#0E1B2E] px-4 py-2 text-xs font-medium text-[#F7F4EE] transition-colors hover:bg-[#172B47] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
                    >
                      <span>Next</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenIn3D(site.id)}
                    className="cursor-pointer text-xs font-medium text-[#6E2428] underline underline-offset-4 hover:text-[#0E1B2E] whitespace-nowrap shrink-0"
                  >
                    Inspect 3D Model
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
