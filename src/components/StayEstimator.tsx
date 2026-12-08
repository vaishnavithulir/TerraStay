import { Calendar, Check, Info, Minus, Plus } from 'lucide-react';
import {
  ADD_ONS,
  type AddOnOption,
  CABINS,
  type Cabin,
  MAX_NIGHTS,
  MIN_NIGHTS,
} from '../data/terrastay';
import {
  type StayEstimate,
  formatDisplayDate,
  formatINR,
  getTodayIsoDate,
} from '../utils/estimator';
import { Reveal } from './Reveal';

interface StayEstimatorProps {
  selectedCabin: Cabin;
  onSelectCabin: (cabinId: string) => void;
  checkInIso: string;
  onCheckInChange: (isoDate: string) => void;
  nights: number;
  onNightsChange: (nights: number) => void;
  guests: number;
  onGuestsChange: (guests: number) => void;
  guestAdjustmentNote: string | null;
  selectedAddOns: AddOnOption['id'][];
  onToggleAddOn: (id: AddOnOption['id']) => void;
  estimate: StayEstimate;
  onProceedToInquiry: () => void;
}

export function StayEstimator({
  selectedCabin,
  onSelectCabin,
  checkInIso,
  onCheckInChange,
  nights,
  onNightsChange,
  guests,
  onGuestsChange,
  guestAdjustmentNote,
  selectedAddOns,
  onToggleAddOn,
  estimate,
  onProceedToInquiry,
}: StayEstimatorProps) {
  const minDate = getTodayIsoDate();

  return (
    <section
      id="estimator"
      className="border-b border-[#243028]/12 bg-[#F4F1EA] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-metric text-xs uppercase tracking-[0.16em] text-[#B45309]">
              Interactive Stay Cost &amp; Availability Estimator
            </p>
            <h2 className="font-editorial mt-2 text-3xl leading-tight text-[#243028] sm:text-4xl">
              Plan your dates and see the exact cost upfront.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#243028]/80">
              Select a cabin, adjust nights from 1 to 14, set your group size, and add optional
              estate experiences. Everything updates live with transparent GST.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left column: Controls */}
          <div className="space-y-7 lg:col-span-7">
            {/* 1. Cabin Picker */}
            <div>
              <label className="block text-sm font-medium text-[#243028]">
                1. Choose Your Cabin
              </label>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CABINS.map((cabin) => {
                  const active = cabin.id === selectedCabin.id;
                  return (
                    <button
                      key={cabin.id}
                      type="button"
                      onClick={() => onSelectCabin(cabin.id)}
                      aria-pressed={active}
                      className={`group relative flex min-h-[76px] flex-col justify-between overflow-hidden rounded-sm border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 ${
                        active
                          ? 'border-[#B45309] bg-[#E2DDD2] ring-1 ring-[#B45309]'
                          : 'border-[#243028]/16 bg-[#F4F1EA] hover:border-[#B45309]/60 hover:bg-[#E2DDD2]/45'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-0 top-0 h-[2px] bg-[#B45309] transition-all duration-300 ${
                          active ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                      />
                      <div className="flex w-full items-start justify-between gap-2">
                        <span className="font-editorial text-lg leading-snug text-[#243028]">
                          {cabin.name}
                        </span>
                        <span
                          className={`mt-1 h-4 w-4 shrink-0 rounded-full border ${
                            active
                              ? 'border-[#B45309] bg-[#B45309]'
                              : 'border-[#243028]/35 bg-transparent'
                          }`}
                        />
                      </div>
                      <div className="font-metric mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#243028]/80">
                        <span>{cabin.region}</span>
                        <span>·</span>
                        <span>Max {cabin.maxGuests}</span>
                        <span>·</span>
                        <span className="text-[#243028]">{formatINR(cabin.nightlyRate)}/nt</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Check-in Date & Nights (Slider + Stepper) */}
            <div className="rounded-sm border border-[#243028]/15 bg-[#E2DDD2]/50 p-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="estimator-checkin"
                    className="block text-sm font-medium text-[#243028]"
                  >
                    2. Check-in Date
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="estimator-checkin"
                      type="date"
                      min={minDate}
                      value={checkInIso}
                      onChange={(event) => {
                        const val = event.target.value;
                        if (val && val >= minDate) {
                          onCheckInChange(val);
                        }
                      }}
                      className="font-metric min-h-[44px] w-full rounded-sm border border-[#243028]/25 bg-[#F4F1EA] px-3.5 py-2 text-sm text-[#243028] focus:border-[#B45309] focus:outline-none"
                    />
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#243028]/75">
                    <Calendar className="h-3.5 w-3.5 text-[#B45309]" />
                    Check-out:{' '}
                    <span className="font-metric text-[#243028]">
                      {formatDisplayDate(estimate.checkOutIso)}
                    </span>
                  </p>
                </div>

                {/* Guest Count Stepper */}
                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-[#243028]">3. Guest Count</label>
                    <span className="font-metric text-xs text-[#243028]/70">
                      Max {selectedCabin.maxGuests} for cabin
                    </span>
                  </div>

                  <div className="mt-2 flex items-center justify-between rounded-sm border border-[#243028]/20 bg-[#F4F1EA] px-2 py-1">
                    <button
                      type="button"
                      onClick={() => onGuestsChange(guests - 1)}
                      disabled={guests <= 1}
                      aria-label="Decrease guests"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#243028] transition-colors hover:bg-[#E2DDD2] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-metric text-base text-[#243028]">
                      {guests} {guests === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onGuestsChange(guests + 1)}
                      disabled={guests >= selectedCabin.maxGuests}
                      aria-label="Increase guests"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-[#243028] transition-colors hover:bg-[#E2DDD2] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  {guestAdjustmentNote && (
                    <p
                      role="status"
                      className="mt-2 flex items-start gap-1.5 text-xs text-[#B45309]"
                    >
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>{guestAdjustmentNote}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Nights Slider & Stepper */}
              <div className="mt-6 border-t border-[#243028]/12 pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label htmlFor="nights-slider" className="text-sm font-medium text-[#243028]">
                    Length of Stay ({MIN_NIGHTS}–{MAX_NIGHTS} Nights)
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onNightsChange(nights - 1)}
                      disabled={nights <= MIN_NIGHTS}
                      aria-label="Decrease nights"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#243028]/20 bg-[#F4F1EA] text-[#243028] transition-colors hover:bg-[#E2DDD2] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-metric min-w-[84px] text-center text-base text-[#243028]">
                      {nights} {nights === 1 ? 'Night' : 'Nights'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNightsChange(nights + 1)}
                      disabled={nights >= MAX_NIGHTS}
                      aria-label="Increase nights"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#243028]/20 bg-[#F4F1EA] text-[#243028] transition-colors hover:bg-[#E2DDD2] disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4">
                  <input
                    id="nights-slider"
                    type="range"
                    min={MIN_NIGHTS}
                    max={MAX_NIGHTS}
                    step={1}
                    value={nights}
                    onChange={(event) => onNightsChange(Number(event.target.value))}
                    className="terrastay-slider"
                    aria-valuemin={MIN_NIGHTS}
                    aria-valuemax={MAX_NIGHTS}
                    aria-valuenow={nights}
                  />
                  <div className="font-metric mt-2 flex justify-between text-[11px] text-[#243028]/65">
                    <span>1 night</span>
                    <span>3-night weekend</span>
                    <span>7-night workweek</span>
                    <span>14 nights</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Optional Add-Ons */}
            <div>
              <p className="text-sm font-medium text-[#243028]">4. Optional Add-Ons</p>
              <div className="mt-3 space-y-2.5">
                {ADD_ONS.map((addon) => {
                  const checked = selectedAddOns.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`group flex cursor-pointer items-start gap-3.5 rounded-sm border p-4 transition-all duration-200 hover:-translate-y-0.5 ${
                        checked
                          ? 'border-[#B45309] bg-[#E2DDD2]/85'
                          : 'border-[#243028]/15 bg-[#F4F1EA] hover:border-[#B45309]/55 hover:bg-[#E2DDD2]/40'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleAddOn(addon.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border transition-colors ${
                          checked
                            ? 'border-[#B45309] bg-[#B45309] text-[#F4F1EA]'
                            : 'border-[#243028]/35 bg-[#F4F1EA]'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                      </span>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="text-sm font-medium text-[#243028]">{addon.name}</span>
                          <span className="font-metric text-xs text-[#243028]">
                            {formatINR(addon.price)}{' '}
                            <span className="font-normal text-[#243028]/70">
                              {addon.billing === 'per-guest-night'
                                ? '/ guest / night'
                                : '/ guest'}
                            </span>
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#243028]/75">
                          {addon.description}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right column: Itemized Live Breakdown */}
          <aside
            aria-label="Live itemized stay summary"
            className="rounded-sm border border-[#243028]/18 bg-[#E2DDD2] p-6 lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#243028]/14 pb-4">
              <div>
                <p className="font-metric text-xs uppercase tracking-[0.14em] text-[#B45309]">
                  Itemized Estimate
                </p>
                <h3 className="font-editorial mt-1 text-2xl text-[#243028]">
                  {selectedCabin.name}
                </h3>
                <p className="font-metric mt-0.5 text-xs text-[#243028]/75">
                  {selectedCabin.region} · {selectedCabin.elevation} · {guests}{' '}
                  {guests === 1 ? 'Guest' : 'Guests'}
                </p>
              </div>

              <span
                className={`font-metric inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs transition-colors duration-300 ${
                  estimate.availability.status === 'available'
                    ? 'bg-[#243028] text-[#F4F1EA]'
                    : 'bg-[#B45309] text-[#F4F1EA]'
                }`}
              >
                <span className="animate-beacon inline-block h-1.5 w-1.5 rounded-full bg-[#F4F1EA]" />
                {estimate.availability.headline}
              </span>
            </div>

            <div className="mt-4 rounded-sm border border-[#243028]/12 bg-[#F4F1EA]/80 p-3.5 text-xs leading-relaxed text-[#243028]/85">
              <p className="font-medium text-[#243028]">
                {formatDisplayDate(checkInIso)} → {formatDisplayDate(estimate.checkOutIso)} (
                {estimate.nights} {estimate.nights === 1 ? 'night' : 'nights'})
              </p>
              <p className="mt-1 text-[#243028]/75">{estimate.availability.note}</p>
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#243028]/85">
                  Base stay{' '}
                  <span className="font-metric text-xs text-[#243028]/65">
                    ({estimate.nights} × {formatINR(selectedCabin.nightlyRate)})
                  </span>
                </dt>
                <dd className="font-metric text-[#243028]">{formatINR(estimate.baseTotal)}</dd>
              </div>

              {estimate.addOnItems.length > 0 ? (
                estimate.addOnItems.map((item) => (
                  <div key={item.id} className="flex items-baseline justify-between gap-4">
                    <dt className="text-[#243028]/85">
                      {item.name}
                      <span className="font-metric block text-xs text-[#243028]/65">
                        {item.detailLabel}
                      </span>
                    </dt>
                    <dd className="font-metric text-[#243028]">{formatINR(item.amount)}</dd>
                  </div>
                ))
              ) : (
                <div className="flex items-baseline justify-between gap-4 text-[#243028]/65">
                  <dt>Optional add-ons</dt>
                  <dd className="font-metric">{formatINR(0)}</dd>
                </div>
              )}

              <div className="flex items-baseline justify-between gap-4 border-t border-[#243028]/14 pt-3">
                <dt className="text-[#243028]/85">Hospitality GST (12%)</dt>
                <dd className="font-metric text-[#243028]">{formatINR(estimate.taxAmount)}</dd>
              </div>

              <div className="flex items-baseline justify-between gap-4 border-t border-[#243028]/25 pt-3.5">
                <dt className="font-editorial text-xl text-[#243028]">Estimated Total</dt>
                <dd
                  key={estimate.grandTotal}
                  className="animate-price-pop font-metric text-2xl text-[#243028]"
                >
                  {formatINR(estimate.grandTotal)}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onProceedToInquiry}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#B45309] px-5 py-3 text-sm font-medium text-[#F4F1EA] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B45309]/90 active:translate-y-0"
            >
              Hold These Dates in Inquiry Form
            </button>

            <p className="mt-3 text-center text-xs text-[#243028]/70">
              No card charged now. Free date shift up to 7 days prior.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
