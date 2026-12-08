import { ArrowUpRight, Compass, Mountain, Users, Wifi, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CABINS, type Cabin, type Region } from '../data/terrastay';
import { formatINR } from '../utils/estimator';
import { Reveal } from './Reveal';

interface CabinShowcaseProps {
  activeRegion: Region | 'All';
  onRegionChange: (region: Region | 'All') => void;
  selectedCabinId: string;
  onSelectCabinForEstimate: (cabinId: string) => void;
}

const REGION_TABS: {
  id: Region | 'All';
  label: string;
  meta: string;
}[] = [
  { id: 'All', label: 'All Regions', meta: '1,050m – 2,130m' },
  { id: 'Wayanad', label: 'Wayanad', meta: '1,180m – 1,340m' },
  { id: 'Coorg', label: 'Coorg', meta: '1,050m Ridge' },
  { id: 'Kodaikanal', label: 'Kodaikanal', meta: '2,130m Shola' },
];

export function CabinShowcase({
  activeRegion,
  onRegionChange,
  selectedCabinId,
  onSelectCabinForEstimate,
}: CabinShowcaseProps) {
  const [inspectCabin, setInspectCabin] = useState<Cabin | null>(null);

  const visibleCabins =
    activeRegion === 'All'
      ? CABINS
      : CABINS.filter((cabin) => cabin.region === activeRegion);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setInspectCabin(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleEstimateClick = (cabinId: string) => {
    setInspectCabin(null);
    onSelectCabinForEstimate(cabinId);
    const el = document.getElementById('estimator');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="cabins"
      className="border-b border-[#243028]/12 bg-[#F4F1EA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-metric text-xs uppercase tracking-[0.16em] text-[#B45309]">
              Featured Cabins
            </p>
            <h2 className="font-editorial mt-2 text-3xl leading-tight text-[#243028] sm:text-4xl">
              Four timber &amp; stone sanctuaries, spaced for silence.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#243028]/80">
              Every property pairs natural regional materials—rammed earth, charred cedar, and
              weathered teak—with ergonomic desks and unobstructed valley decks.
            </p>
          </div>

          {/* Unique Architectural Region Index Bar placed directly below the paragraph */}
          <div
            role="tablist"
            aria-label="Filter cabins by region"
            className="mt-8 grid grid-cols-2 gap-3 border-y border-[#243028]/14 py-4 sm:grid-cols-4 sm:gap-4"
          >
            {REGION_TABS.map((tab, index) => {
              const isActive = activeRegion === tab.id;
              const count =
                tab.id === 'All'
                  ? CABINS.length
                  : CABINS.filter((c) => c.region === tab.id).length;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onRegionChange(tab.id)}
                  className={`group relative flex min-h-[68px] flex-col justify-between overflow-hidden rounded-sm border px-4 py-3 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 active:translate-y-0 ${
                    isActive
                      ? 'border-[#243028] bg-[#243028] text-[#F4F1EA] shadow-[0_12px_24px_-14px_rgba(36,48,40,0.45)]'
                      : 'border-[#243028]/16 bg-[#E2DDD2]/55 text-[#243028] hover:border-[#B45309]/70 hover:bg-[#E2DDD2] hover:shadow-[0_10px_20px_-14px_rgba(36,48,40,0.28)]'
                  }`}
                >
                  {/* Sliding Burnt Ochre top accent bar on mouse-over / active */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-[3px] bg-[#B45309] transition-all duration-300 ease-out ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />

                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      className={`font-metric text-[11px] tracking-[0.14em] transition-colors ${
                        isActive
                          ? 'text-[#E2DDD2]/80'
                          : 'text-[#243028]/55 group-hover:text-[#B45309]'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`font-metric inline-flex items-center rounded-sm px-1.5 py-0.5 text-[11px] transition-colors ${
                        isActive
                          ? 'bg-[#B45309] text-[#F4F1EA]'
                          : 'bg-[#F4F1EA]/85 text-[#243028] group-hover:bg-[#B45309] group-hover:text-[#F4F1EA]'
                      }`}
                    >
                      {count}
                    </span>
                  </div>

                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="font-editorial text-lg leading-none sm:text-xl">
                      {tab.label}
                    </span>
                    <Compass
                      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-500 group-hover:rotate-45 ${
                        isActive
                          ? 'text-[#B45309]'
                          : 'text-[#243028]/45 group-hover:text-[#B45309]'
                      }`}
                    />
                  </div>

                  <span
                    className={`font-metric mt-1 text-[11px] transition-colors ${
                      isActive ? 'text-[#F4F1EA]/75' : 'text-[#243028]/65'
                    }`}
                  >
                    {tab.meta}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-8">
          {visibleCabins.map((cabin, idx) => {
            const isSelected = cabin.id === selectedCabinId;
            return (
              <Reveal key={cabin.id} delayMs={idx * 90} className="flex">
                <article
                  className={`group relative flex w-full flex-col overflow-hidden rounded-sm border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${
                    isSelected
                      ? 'border-[#B45309] bg-[#E2DDD2] shadow-[0_18px_36px_-18px_rgba(36,48,40,0.28)]'
                      : 'border-[#243028]/15 bg-[#E2DDD2]/75 hover:border-[#B45309]/65 hover:bg-[#E2DDD2] hover:shadow-[0_18px_36px_-18px_rgba(36,48,40,0.24)]'
                  }`}
                >
                  {/* Animated Burnt Ochre sweep bar on card hover */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 z-20 h-[3px] bg-[#B45309] transition-all duration-500 ease-out ${
                      isSelected ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />

                  <div className="relative aspect-[16/10] overflow-hidden bg-[#243028]/10">
                    <img
                      src={cabin.image}
                      alt={`${cabin.name} in ${cabin.region}`}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#243028]/75 via-[#243028]/10 to-transparent opacity-40 transition-opacity duration-300 group-hover:opacity-90" />

                    <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                      <span className="font-metric inline-flex items-center gap-1 rounded-sm bg-[#243028]/90 px-2.5 py-1 text-xs text-[#F4F1EA] transition-transform duration-300 group-hover:translate-x-0.5">
                        <Mountain className="h-3.5 w-3.5 text-[#F4F1EA]/85" />
                        {cabin.region} · {cabin.elevation}
                      </span>
                    </div>

                    {/* Hover slide-up micro-details strip */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-3.5 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                      <p className="font-metric text-[11px] uppercase tracking-[0.12em] text-[#F4F1EA]/90">
                        {cabin.starlinkSpeed} · {cabin.mistWindow}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-editorial text-2xl text-[#243028] transition-colors duration-200 group-hover:text-[#B45309]">
                        {cabin.name}
                      </h3>
                      <div className="text-right transition-transform duration-300 group-hover:-translate-x-0.5">
                        <span className="font-metric text-lg text-[#243028]">
                          {formatINR(cabin.nightlyRate)}
                        </span>
                        <span className="text-xs text-[#243028]/70"> / night</span>
                      </div>
                    </div>

                    <p className="mt-1 text-xs uppercase tracking-[0.12em] text-[#B45309]">
                      {cabin.materials}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#243028]/85">
                      {cabin.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {cabin.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="font-metric inline-flex items-center gap-1.5 rounded-sm border border-[#243028]/15 bg-[#F4F1EA]/85 px-2.5 py-1 text-xs text-[#243028] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B45309] hover:bg-[#F4F1EA] group-hover:border-[#243028]/25"
                        >
                          {amenity.includes('Guests') && (
                            <Users className="h-3 w-3 shrink-0 text-[#B45309]" />
                          )}
                          {amenity === 'Wi-Fi' && (
                            <Wifi className="h-3 w-3 shrink-0 text-[#B45309]" />
                          )}
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#243028]/12 pt-4">
                      <button
                        type="button"
                        onClick={() => handleEstimateClick(cabin.id)}
                        className={`group/btn inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-sm px-4 py-2.5 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
                          isSelected
                            ? 'bg-[#243028] text-[#F4F1EA]'
                            : 'bg-[#B45309] text-[#F4F1EA] hover:bg-[#B45309]/90'
                        }`}
                      >
                        {isSelected ? 'Selected in Estimator' : 'Estimate This Cabin'}
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setInspectCabin(cabin)}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#243028]/25 bg-[#F4F1EA] px-4 py-2.5 text-sm font-medium text-[#243028] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B45309]/60 hover:bg-[#F4F1EA]/80 active:translate-y-0"
                      >
                        Cabin Notes
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Cabin Detail Modal */}
      {inspectCabin && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cabin-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#243028]/65 p-4 backdrop-blur-[2px]"
          onClick={() => setInspectCabin(null)}
        >
          <div
            className="animate-modal-in max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[#243028]/20 bg-[#F4F1EA] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-[#E2DDD2]">
              <img
                src={inspectCabin.landscapeImage}
                alt={`${inspectCabin.region} landscape surrounding ${inspectCabin.name}`}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setInspectCabin(null)}
                aria-label="Close cabin details"
                className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-sm bg-[#F4F1EA] text-[#243028] shadow transition-transform duration-200 hover:scale-105 hover:bg-[#E2DDD2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-metric text-xs uppercase tracking-[0.14em] text-[#B45309]">
                    {inspectCabin.region} · {inspectCabin.elevation}
                  </p>
                  <h3 id="cabin-modal-title" className="font-editorial mt-1 text-3xl text-[#243028]">
                    {inspectCabin.name}
                  </h3>
                </div>
                <p className="font-metric text-lg text-[#243028]">
                  {formatINR(inspectCabin.nightlyRate)}{' '}
                  <span className="text-xs font-normal">/ night</span>
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 rounded-sm border border-[#243028]/14 bg-[#E2DDD2]/70 p-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#243028]/65">
                    Materials &amp; Craft
                  </p>
                  <p className="mt-1 text-sm text-[#243028]">{inspectCabin.architecturalNote}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#243028]/65">
                    Morning Mist Pattern
                  </p>
                  <p className="mt-1 text-sm text-[#243028]">{inspectCabin.mistWindow}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#243028]/65">
                    Connectivity
                  </p>
                  <p className="font-metric mt-1 text-sm text-[#243028]">
                    {inspectCabin.starlinkSpeed}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#243028]/65">Capacity</p>
                  <p className="font-metric mt-1 text-sm text-[#243028]">
                    Up to {inspectCabin.maxGuests} guests
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setInspectCabin(null)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#243028]/25 px-5 py-2.5 text-sm font-medium text-[#243028] transition-colors hover:bg-[#E2DDD2]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleEstimateClick(inspectCabin.id)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#B45309] px-5 py-2.5 text-sm font-medium text-[#F4F1EA] transition-colors hover:bg-[#B45309]/90"
                >
                  Calculate Stay for {inspectCabin.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
