import { ArrowDownRight, Calendar, MapPin } from 'lucide-react';
import { REGION_HIGHLIGHTS, type Region } from '../data/terrastay';

interface HeroProps {
  onSelectRegion: (region: Region) => void;
}

export function Hero({ onSelectRegion }: HeroProps) {
  return (
    <section
      id="top"
      className="border-b border-[#243028]/12 bg-[#F4F1EA] pb-14 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 lg:pt-2">
            <div
              style={{ animationDelay: '40ms' }}
              className="animate-hero-in inline-flex flex-wrap items-center gap-2 border border-[#243028]/18 bg-[#E2DDD2]/75 px-3.5 py-1.5 text-xs text-[#243028]"
            >
              <Calendar className="h-3.5 w-3.5 shrink-0 text-[#B45309]" />
              <span className="font-medium">Mist &amp; Winter Season Open</span>
              <span className="text-[#243028]/60">·</span>
              <span>Dec 2026 – Mar 2027 bookings live</span>
            </div>

            <h1
              style={{ animationDelay: '130ms' }}
              className="animate-hero-in font-editorial mt-6 text-4xl leading-[1.08] tracking-tight text-[#243028] sm:text-5xl lg:text-[3.5rem]"
            >
              Quiet timber &amp; stone cabins above the morning mist.
            </h1>

            <p
              style={{ animationDelay: '220ms' }}
              className="animate-hero-in mt-5 max-w-xl text-base leading-relaxed text-[#243028]/82 sm:text-lg"
            >
              TerraStay curates four off-grid architectural retreats tucked across Wayanad, Coorg,
              and Kodaikanal. Built from reclaimed teak, charred cedar, and rammed earth for remote
              workweeks and unhurried mountain weekends.
            </p>

            <div
              style={{ animationDelay: '300ms' }}
              className="animate-hero-in mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <a
                href="#cabins"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#B45309] px-6 py-3 text-sm font-medium text-[#F4F1EA] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B45309]/90 active:translate-y-0"
              >
                Explore Cabins
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#estimator"
                className="inline-flex min-h-[46px] items-center justify-center rounded-sm border border-[#243028]/25 bg-transparent px-6 py-3 text-sm font-medium text-[#243028] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E2DDD2] active:translate-y-0"
              >
                Estimate Stay Cost
              </a>
            </div>

            <div
              style={{ animationDelay: '390ms' }}
              className="animate-hero-in mt-10 border-t border-[#243028]/15 pt-6"
            >
              <p className="text-xs uppercase tracking-[0.14em] text-[#243028]/65">
                Three Highland Outposts — Jump to Region
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {REGION_HIGHLIGHTS.map((item) => (
                  <a
                    key={item.region}
                    href="#cabins"
                    onClick={() => onSelectRegion(item.region)}
                    className="group rounded-sm border border-[#243028]/14 bg-[#E2DDD2]/60 p-3.5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#B45309]/60 hover:bg-[#E2DDD2]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-editorial text-lg text-[#243028] transition-colors group-hover:text-[#B45309]">
                        {item.region}
                      </span>
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#B45309] transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <p className="font-metric mt-1 text-xs text-[#243028]/80">{item.elevation}</p>
                    <p className="mt-1 text-xs leading-snug text-[#243028]/70">
                      {item.microclimate}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{ animationDelay: '180ms' }}
            className="animate-hero-in lg:col-span-6"
          >
            <div className="overflow-hidden rounded-sm border border-[#243028]/15 bg-[#E2DDD2] p-2.5 sm:p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm sm:aspect-[16/11] lg:aspect-[5/4]">
                <img
                  src="/images/hero-mist.jpg"
                  alt="Morning forest mist drifting between tall highland timber trees in the Western Ghats"
                  className="animate-mist-drift h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#243028]/70 via-[#243028]/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-[#F4F1EA] sm:p-5">
                  <p className="font-metric flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#F4F1EA]/85">
                    <span className="animate-beacon inline-block h-1.5 w-1.5 rounded-full bg-[#B45309]" />
                    1,050m – 2,130m Altitude · Off-Grid Solar + Starlink
                  </p>
                  <p className="font-editorial mt-1 text-lg sm:text-xl">
                    Dawn arrives at 06:10 AM with woodsmoke and fresh estate coffee.
                  </p>
                </div>
              </div>

              <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-[#243028]/12 pt-2.5 text-center sm:text-left">
                <div className="px-1">
                  <p className="font-metric text-sm text-[#243028]">4 Cabins</p>
                  <p className="text-xs text-[#243028]/70">Miles apart</p>
                </div>
                <div className="border-x border-[#243028]/12 px-2">
                  <p className="font-metric text-sm text-[#243028]">155–180 Mbps</p>
                  <p className="text-xs text-[#243028]/70">Starlink Wi-Fi</p>
                </div>
                <div className="px-1">
                  <p className="font-metric text-sm text-[#243028]">1–14 Nights</p>
                  <p className="text-xs text-[#243028]/70">Work &amp; rest stays</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
