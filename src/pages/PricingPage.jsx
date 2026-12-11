import React from 'react';
import TierPlansSection from '../components/TierPlansSection';

export default function PricingPage({ onOpenDemoModal }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <TierPlansSection onOpenDemoModal={onOpenDemoModal} />
    </div>
  );
}
