import { EXPERIENCES } from '../data/terrastay';
import { Reveal } from './Reveal';

export function SlowTravelExperience() {
  return (
    <section
      id="experience"
      className="border-b border-[#243028]/12 bg-[#E2DDD2]/45 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-metric text-xs uppercase tracking-[0.16em] text-[#B45309]">
              Slow-Travel Rhythm
            </p>
            <h2 className="font-editorial mt-2 text-3xl leading-tight text-[#243028] sm:text-4xl">
              Designed around unhurried meals, steady bandwidth, and shaded trails.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 space-y-12 lg:space-y-16">
          {EXPERIENCES.map((item, idx) => {
            const imageFirstOnDesktop = idx % 2 === 1;
            return (
              <Reveal key={item.number} delayMs={idx * 80}>
                <div className="group grid grid-cols-1 items-center gap-7 border-t border-[#243028]/12 pt-8 lg:grid-cols-12 lg:gap-12 lg:pt-10">
                  <div
                    className={`lg:col-span-6 ${
                      imageFirstOnDesktop ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="overflow-hidden rounded-sm border border-[#243028]/15 bg-[#E2DDD2]">
                      <div className="aspect-[4/3] overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      imageFirstOnDesktop ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-metric text-sm text-[#B45309]">{item.number}</span>
                      <span className="h-px w-8 bg-[#243028]/25 transition-all duration-300 group-hover:w-12 group-hover:bg-[#B45309]" />
                      <span className="text-xs uppercase tracking-[0.14em] text-[#243028]/70">
                        {item.eyebrow}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-4 text-2xl leading-snug text-[#243028] sm:text-3xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-[#243028]/82">
                      {item.description}
                    </p>

                    <p className="font-metric mt-5 inline-block border-l-2 border-[#B45309] pl-3 text-xs text-[#243028]/80">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
