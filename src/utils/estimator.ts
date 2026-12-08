import { type AddOnOption, type Cabin, MAX_NIGHTS, MIN_NIGHTS, TAX_RATE } from '../data/terrastay';

export interface AddOnLineItem {
  id: AddOnOption['id'];
  name: string;
  detailLabel: string;
  amount: number;
}

export interface StayEstimate {
  nights: number;
  guests: number;
  baseTotal: number;
  addOnItems: AddOnLineItem[];
  addOnsTotal: number;
  taxAmount: number;
  grandTotal: number;
  checkOutIso: string;
  availability: {
    status: 'available' | 'limited' | 'peak';
    headline: string;
    note: string;
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function getDefaultCheckInDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  return toIsoDate(date);
}

export function getTodayIsoDate(): string {
  return toIsoDate(new Date());
}

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysIso(isoDate: string, days: number): string {
  const parsed = parseIsoDate(isoDate);
  parsed.setDate(parsed.getDate() + days);
  return toIsoDate(parsed);
}

export function parseIsoDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) {
    return new Date();
  }
  return new Date(year, month - 1, day);
}

export function formatDisplayDate(isoDate: string): string {
  const date = parseIsoDate(isoDate);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function clampNights(value: number): number {
  if (Number.isNaN(value)) return MIN_NIGHTS;
  return Math.min(MAX_NIGHTS, Math.max(MIN_NIGHTS, Math.round(value)));
}

export function clampGuests(value: number, maxGuests: number): number {
  if (Number.isNaN(value)) return 1;
  return Math.min(maxGuests, Math.max(1, Math.round(value)));
}

export function evaluateAvailability(
  cabin: Cabin,
  checkInIso: string,
  nights: number
): StayEstimate['availability'] {
  const start = parseIsoDate(checkInIso);
  let overlapsPeak = 0;

  for (let i = 0; i < nights; i += 1) {
    const cursor = new Date(start);
    cursor.setDate(start.getDate() + i);
    if (cabin.peakDays.includes(cursor.getDate())) {
      overlapsPeak += 1;
    }
  }

  if (overlapsPeak >= 2) {
    return {
      status: 'peak',
      headline: 'High-demand mist window',
      note: 'Selected dates overlap peak weekend nights — submit inquiry for priority waitlist or shift ±1 day.',
    };
  }

  if (overlapsPeak === 1 || nights >= 10) {
    return {
      status: 'limited',
      headline: '1 open window left',
      note: `${cabin.name} has limited contiguous nights on these dates; instant hold recommended.`,
    };
  }

  return {
    status: 'available',
    headline: 'Available for direct hold',
    note: `Open across ${formatDisplayDate(checkInIso)} – ${formatDisplayDate(
      addDaysIso(checkInIso, nights)
    )} with private jeep transfer.`,
  };
}

export function calculateStayEstimate(
  cabin: Cabin,
  checkInIso: string,
  rawNights: number,
  rawGuests: number,
  selectedAddOnIds: AddOnOption['id'][],
  allAddOns: AddOnOption[]
): StayEstimate {
  const nights = clampNights(rawNights);
  const guests = clampGuests(rawGuests, cabin.maxGuests);
  const baseTotal = nights * cabin.nightlyRate;

  const addOnItems: AddOnLineItem[] = allAddOns
    .filter((addon) => selectedAddOnIds.includes(addon.id))
    .map((addon) => {
      const amount =
        addon.billing === 'per-guest-night'
          ? addon.price * guests * nights
          : addon.price * guests;
      const detailLabel =
        addon.billing === 'per-guest-night'
          ? `${formatINR(addon.price)} × ${guests} ${guests === 1 ? 'guest' : 'guests'} × ${nights} ${nights === 1 ? 'night' : 'nights'}`
          : `${formatINR(addon.price)} × ${guests} ${guests === 1 ? 'guest' : 'guests'}`;

      return {
        id: addon.id,
        name: addon.name,
        detailLabel,
        amount,
      };
    });

  const addOnsTotal = addOnItems.reduce((sum, item) => sum + item.amount, 0);
  const subtotal = baseTotal + addOnsTotal;
  const taxAmount = Math.round(subtotal * TAX_RATE);
  const grandTotal = subtotal + taxAmount;

  return {
    nights,
    guests,
    baseTotal,
    addOnItems,
    addOnsTotal,
    taxAmount,
    grandTotal,
    checkOutIso: addDaysIso(checkInIso, nights),
    availability: evaluateAvailability(cabin, checkInIso, nights),
  };
}
