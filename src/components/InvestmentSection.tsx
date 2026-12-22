import {ArrowRight} from 'lucide-react';
import {BRAND, PROPERTY} from '../data/property';

interface InvestmentSectionProps {
  onEnquireClick: (subject: string) => void;
}

export function InvestmentSection({onEnquireClick}: InvestmentSectionProps) {
  return (
    <section
      id="investment"
      aria-labelledby="investment-heading"
      className="bg-[#075B43] text-white py-20 sm:py-24 relative overflow-hidden"
    >
      {/* Subtle tonal architectural backdrop accent */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,185,0,0.14),transparent_55%)] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(135deg,#075B43_0%,#173D30_100%)] opacity-60 pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-12 border-b border-white/20">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#F5B900] tracking-wide mb-3">
              Investment Opportunity
            </p>
            <h2
              id="investment-heading"
              className="font-display text-3xl sm:text-5xl font-semibold text-white leading-[1.1]"
            >
              Your Dream Property Is Within Reach.
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-5 lg:ml-auto max-w-md">
              Secure the {PROPERTY.title} at {PROPERTY.location} with a clear, structured payment plan.
            </p>
            <button
              type="button"
              onClick={() => onEnquireClick('Secure Property & Payment Plan Enquiry')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#173D30] bg-[#F5B900] hover:bg-[#DFA800] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Secure Your Property Today</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Exact supplied pricing figures only — no invented monthly amounts or conditions */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20 pt-10 sm:pt-12">
          <div className="py-6 md:py-0 md:pr-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5B900]">
              Outright Price
            </p>
            <p className="mt-3 font-display text-4xl sm:text-[2.75rem] font-semibold text-white tabular-nums leading-none">
              {PROPERTY.price}
            </p>
            <p className="mt-3 text-sm text-white/75">
              5-bedroom fully furnished duplex with BQ
            </p>
          </div>

          <div className="py-6 md:py-0 md:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5B900]">
              Initial Deposit
            </p>
            <p className="mt-3 font-display text-4xl sm:text-[2.75rem] font-semibold text-white tabular-nums leading-none">
              {PROPERTY.initialDeposit}
            </p>
            <p className="mt-3 text-sm text-white/75">
              Deposit required to begin your acquisition
            </p>
          </div>

          <div className="py-6 md:py-0 md:pl-10">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5B900]">
              Flexible Payment Structure
            </p>
            <p className="mt-3 font-display text-4xl sm:text-[2.75rem] font-semibold text-white tabular-nums leading-none">
              {PROPERTY.paymentDuration}
            </p>
            <p className="mt-3 text-sm text-white/75">
              {BRAND.tagline}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
