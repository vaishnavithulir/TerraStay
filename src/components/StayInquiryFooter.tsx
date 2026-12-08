import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { CABINS, type Cabin } from '../data/terrastay';
import { type StayEstimate, formatDisplayDate, formatINR } from '../utils/estimator';

interface StayInquiryFooterProps {
  selectedCabin: Cabin;
  checkInIso: string;
  estimate: StayEstimate;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

export function StayInquiryFooter({
  selectedCabin,
  checkInIso,
  estimate,
}: StayInquiryFooterProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [attachEstimator, setAttachEstimator] = useState(true);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter at least 10 digits for WhatsApp or phone reachability.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    setSubmittedRef(`TS-2026-${suffix}`);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setErrors({});
  };

  return (
    <footer id="inquiry" className="bg-[#243028] pb-12 pt-16 text-[#F4F1EA] sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left brand & outpost contact column */}
          <div className="lg:col-span-5">
            <p className="font-metric text-xs uppercase tracking-[0.16em] text-[#E2DDD2]/80">
              Direct Stay Inquiry
            </p>
            <h2 className="font-editorial mt-2 text-3xl leading-tight text-[#F4F1EA] sm:text-4xl">
              Hold a cabin directly with our estate stewards.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F4F1EA]/80">
              Every inquiry goes straight to our regional hosts in Wayanad, Coorg, and Kodaikanal.
              We confirm trailhead jeep timing and dietary notes within four hours.
            </p>

            <div className="mt-8 space-y-4 border-t border-[#F4F1EA]/15 pt-6 text-sm text-[#F4F1EA]/85">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
                <div>
                  <p className="font-medium text-[#F4F1EA]">Western Ghats Outposts</p>
                  <p className="text-xs text-[#F4F1EA]/70">
                    Vythiri (Wayanad) · Madikeri Ridge (Coorg) · Poombarai Slope (Kodaikanal)
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#B45309]" />
                <a
                  href="mailto:stays@terrastay.in"
                  className="text-sm text-[#F4F1EA] underline decoration-[#F4F1EA]/30 underline-offset-4 hover:text-[#E2DDD2]"
                >
                  stays@terrastay.in
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#B45309]" />
                <a
                  href="tel:+918041239800"
                  className="font-metric text-sm text-[#F4F1EA] hover:text-[#E2DDD2]"
                >
                  +91 80 4123 9800
                </a>
              </div>
            </div>

            <div className="mt-8 rounded-sm border border-[#F4F1EA]/15 bg-[#F4F1EA]/5 p-4">
              <p className="text-xs uppercase tracking-[0.12em] text-[#E2DDD2]/80">
                Current Cabins
              </p>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 text-xs text-[#F4F1EA]/85">
                {CABINS.map((c) => (
                  <li key={c.id} className="flex items-center justify-between gap-4 border-b border-[#F4F1EA]/10 pb-1.5 last:border-b-0 last:pb-0">
                    <span>{c.name}</span>
                    <span className="font-metric whitespace-nowrap text-[#E2DDD2]">
                      {c.region} · {c.elevation}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right inquiry form column */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#F4F1EA]/15 bg-[#F4F1EA] p-6 text-[#243028] sm:p-8">
              {submittedRef ? (
                <div role="status" className="animate-modal-in py-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#B45309]/15 text-[#B45309]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="font-editorial mt-4 text-2xl text-[#243028]">
                    Inquiry received — {submittedRef}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#243028]/80">
                    Thank you, <span className="font-medium text-[#243028]">{fullName}</span>. Our
                    host team has logged your request for{' '}
                    <span className="font-medium text-[#243028]">{selectedCabin.name}</span> and
                    will write to <span className="font-medium text-[#243028]">{email}</span> with
                    trailhead coordinates and hold confirmation.
                  </p>

                  {attachEstimator && (
                    <div className="mt-5 rounded-sm border border-[#243028]/14 bg-[#E2DDD2]/70 p-4 text-xs text-[#243028]">
                      <p className="font-metric font-medium">
                        {formatDisplayDate(checkInIso)} → {formatDisplayDate(estimate.checkOutIso)}{' '}
                        ({estimate.nights} nights · {estimate.guests}{' '}
                        {estimate.guests === 1 ? 'guest' : 'guests'})
                      </p>
                      <p className="font-metric mt-1 text-[#B45309]">
                        Estimated Total (incl. 12% GST): {formatINR(estimate.grandTotal)}
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#243028]/25 px-5 py-2.5 text-sm font-medium text-[#243028] hover:bg-[#E2DDD2]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#243028]/12 pb-4">
                    <div>
                      <h3 className="font-editorial text-2xl text-[#243028]">
                        Request Stay Dates
                      </h3>
                      <p className="text-xs text-[#243028]/70">
                        Pre-synced with your Stay Estimator selection below.
                      </p>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#243028]">
                      <input
                        type="checkbox"
                        checked={attachEstimator}
                        onChange={(e) => setAttachEstimator(e.target.checked)}
                        className="h-4 w-4 accent-[#B45309]"
                      />
                      Attach estimate
                    </label>
                  </div>

                  {attachEstimator && (
                    <div className="rounded-sm border border-[#243028]/15 bg-[#E2DDD2]/75 p-3.5 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-medium text-[#243028]">
                          {selectedCabin.name} ({selectedCabin.region})
                        </span>
                        <span className="font-metric text-[#B45309]">
                          Est. {formatINR(estimate.grandTotal)}
                        </span>
                      </div>
                      <p className="font-metric mt-1 text-[#243028]/75">
                        {formatDisplayDate(checkInIso)} – {formatDisplayDate(estimate.checkOutIso)}{' '}
                        · {estimate.nights} nights · {estimate.guests}{' '}
                        {estimate.guests === 1 ? 'guest' : 'guests'}
                        {estimate.addOnItems.length > 0
                          ? ` · ${estimate.addOnItems.map((a) => a.name).join(', ')}`
                          : ''}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-xs font-medium uppercase tracking-[0.08em] text-[#243028]/80"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        placeholder="e.g. Karthik Menon"
                        className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#243028]/25 bg-[#F4F1EA] px-3.5 py-2 text-sm text-[#243028] placeholder:text-[#243028]/45 focus:border-[#B45309] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1 text-xs text-[#B45309]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs font-medium uppercase tracking-[0.08em] text-[#243028]/80"
                      >
                        Email Address *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="karthik@example.com"
                        className="mt-1.5 min-h-[44px] w-full rounded-sm border border-[#243028]/25 bg-[#F4F1EA] px-3.5 py-2 text-sm text-[#243028] placeholder:text-[#243028]/45 focus:border-[#B45309] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs text-[#B45309]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-xs font-medium uppercase tracking-[0.08em] text-[#243028]/80"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="+91 98450 00000"
                      className="font-metric mt-1.5 min-h-[44px] w-full rounded-sm border border-[#243028]/25 bg-[#F4F1EA] px-3.5 py-2 text-sm text-[#243028] placeholder:text-[#243028]/45 focus:border-[#B45309] focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-[#B45309]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-notes"
                      className="block text-xs font-medium uppercase tracking-[0.08em] text-[#243028]/80"
                    >
                      Dietary, Arrival Time, or Work Setup Notes
                    </label>
                    <textarea
                      id="inquiry-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Vegetarian meals, arriving around 3:30 PM from Bengaluru, need dual monitor space..."
                      className="mt-1.5 w-full rounded-sm border border-[#243028]/25 bg-[#F4F1EA] px-3.5 py-2.5 text-sm text-[#243028] placeholder:text-[#243028]/45 focus:border-[#B45309] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#B45309] px-6 py-3 text-sm font-medium text-[#F4F1EA] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B45309]/90 active:translate-y-0"
                  >
                    Send Direct Stay Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F4F1EA]/15 pt-6 text-xs text-[#F4F1EA]/65 sm:flex-row sm:items-center">
          <p>© 2026 TerraStay Hospitality. Off-Grid Eco-Cabins across the Western Ghats.</p>
          <p className="font-metric">Warm Sand · Pine Charcoal · Burnt Ochre · Oatmeal Stone</p>
        </div>
      </div>
    </footer>
  );
}
