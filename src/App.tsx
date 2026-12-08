import { useMemo, useState } from 'react';
import { CabinShowcase } from './components/CabinShowcase';
import { GuestStoriesAndFaq } from './components/GuestStoriesAndFaq';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { SlowTravelExperience } from './components/SlowTravelExperience';
import { StayEstimator } from './components/StayEstimator';
import { StayInquiryFooter } from './components/StayInquiryFooter';
import { ADD_ONS, type AddOnOption, CABINS, type Region } from './data/terrastay';
import {
  calculateStayEstimate,
  clampGuests,
  clampNights,
  getDefaultCheckInDate,
} from './utils/estimator';

export function App() {
  const [activeRegion, setActiveRegion] = useState<Region | 'All'>('All');
  const [selectedCabinId, setSelectedCabinId] = useState<string>(CABINS[0].id);
  const [checkInIso, setCheckInIso] = useState<string>(getDefaultCheckInDate);
  const [nights, setNights] = useState<number>(3);
  const [guests, setGuests] = useState<number>(2);
  const [guestAdjustmentNote, setGuestAdjustmentNote] = useState<string | null>(null);
  const [selectedAddOns, setSelectedAddOns] = useState<AddOnOption['id'][]>(['bonfire-dinner']);

  const selectedCabin = useMemo(
    () => CABINS.find((c) => c.id === selectedCabinId) ?? CABINS[0],
    [selectedCabinId]
  );

  const handleSelectCabin = (cabinId: string) => {
    const nextCabin = CABINS.find((c) => c.id === cabinId);
    if (!nextCabin) return;
    setSelectedCabinId(nextCabin.id);

    if (guests > nextCabin.maxGuests) {
      setGuests(nextCabin.maxGuests);
      setGuestAdjustmentNote(
        `Guest count adjusted to ${nextCabin.maxGuests} (maximum capacity for ${nextCabin.name}).`
      );
    } else {
      setGuestAdjustmentNote(null);
    }
  };

  const handleGuestsChange = (nextGuests: number) => {
    setGuestAdjustmentNote(null);
    setGuests(clampGuests(nextGuests, selectedCabin.maxGuests));
  };

  const handleNightsChange = (nextNights: number) => {
    setNights(clampNights(nextNights));
  };

  const handleToggleAddOn = (id: AddOnOption['id']) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(
    () =>
      calculateStayEstimate(
        selectedCabin,
        checkInIso,
        nights,
        guests,
        selectedAddOns,
        ADD_ONS
      ),
    [selectedCabin, checkInIso, nights, guests, selectedAddOns]
  );

  const handleProceedToInquiry = () => {
    const inquiryEl = document.getElementById('inquiry');
    inquiryEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const nameInput = document.getElementById('inquiry-name');
    window.setTimeout(() => nameInput?.focus({ preventScroll: true }), 450);
  };

  return (
    <div className="min-h-screen bg-[#F4F1EA] text-[#243028]">
      <Navbar />
      <main>
        <Hero onSelectRegion={(region) => setActiveRegion(region)} />
        <CabinShowcase
          activeRegion={activeRegion}
          onRegionChange={setActiveRegion}
          selectedCabinId={selectedCabin.id}
          onSelectCabinForEstimate={handleSelectCabin}
        />
        <StayEstimator
          selectedCabin={selectedCabin}
          onSelectCabin={handleSelectCabin}
          checkInIso={checkInIso}
          onCheckInChange={setCheckInIso}
          nights={nights}
          onNightsChange={handleNightsChange}
          guests={guests}
          onGuestsChange={handleGuestsChange}
          guestAdjustmentNote={guestAdjustmentNote}
          selectedAddOns={selectedAddOns}
          onToggleAddOn={handleToggleAddOn}
          estimate={estimate}
          onProceedToInquiry={handleProceedToInquiry}
        />
        <SlowTravelExperience />
        <GuestStoriesAndFaq />
      </main>
      <StayInquiryFooter
        selectedCabin={selectedCabin}
        checkInIso={checkInIso}
        estimate={estimate}
      />
    </div>
  );
}

export default App;
