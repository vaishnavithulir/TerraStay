import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { GUEST_STORIES, HOUSE_RULES_FAQ } from '../data/terrastay';
import { Reveal } from './Reveal';

export function GuestStoriesAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string>(HOUSE_RULES_FAQ[0].id);

  const handleToggle = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="stories"
      className="border-b border-[#243028]/12 bg-[#F4F1EA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-metric text-xs uppercase tracking-[0.16em] text-[#B45309]">
              Guest Notes
            </p>
            <h2 className="font-editorial mt-2 text-3xl leading-tight text-[#243028] sm:text-4xl">
              From remote sprints to monsoon weekends.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {GUEST_STORIES.map((story, idx) => (
            <Reveal key={story.id} delayMs={idx * 90} className="flex">
              <blockquote className="flex w-full flex-col justify-between rounded-sm border border-[#243028]/14 bg-[#E2DDD2]/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#243028]/30 hover:bg-[#E2DDD2]/85">
                <p className="font-editorial text-lg leading-relaxed text-[#243028]">
                  “{story.quote}”
                </p>
                <footer className="mt-6 border-t border-[#243028]/12 pt-4">
                  <p className="text-sm font-medium text-[#243028]">{story.guestName}</p>
                  <p className="text-xs text-[#243028]/70">{story.roleAndCity}</p>
                  <p className="font-metric mt-2 text-xs text-[#B45309]">
                    {story.cabinName} · {story.stayLength}
                  </p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>

        {/* House Rules & FAQ with smooth CSS grid-row accordion */}
        <Reveal delayMs={60}>
          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#243028]/14 pt-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-metric text-xs uppercase tracking-[0.16em] text-[#B45309]">
                House Rules &amp; FAQ
              </p>
              <h2 className="font-editorial mt-2 text-3xl leading-tight text-[#243028]">
                Before you drive into the hills.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#243028]/78">
                Practical notes on solar capacity, Starlink uptime, last-mile jeep rendezvous, and
                quiet forest etiquette.
              </p>
            </div>

            <div className="divide-y divide-[#243028]/15 border-y border-[#243028]/15 lg:col-span-8">
              {HOUSE_RULES_FAQ.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => handleToggle(item.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#B45309]"
                    >
                      <span className="font-editorial text-lg text-[#243028] sm:text-xl">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#243028]/70 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isOpen ? 'rotate-180 text-[#B45309]' : ''
                        }`}
                      />
                    </button>
                    <div
                      id={`faq-panel-${item.id}`}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-5 pr-6 text-sm leading-relaxed text-[#243028]/82">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
