import {BRAND, PROPERTY} from '../data/property';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-[#FFFFFF] py-20 sm:py-24 border-b border-[#173D30]/8"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold text-[#075B43] tracking-wide mb-3">
            About {BRAND.name}
          </p>
          <h2
            id="about-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-[#173D30] leading-[1.18]"
          >
            {BRAND.tagline}
          </h2>
          <div className="mt-6 h-[3px] w-16 bg-[#F5B900]" aria-hidden="true" />
        </div>

        <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] text-[#173D30]/85 leading-[1.72]">
          <p>
            {BRAND.name} is a real estate consultancy focused on connecting discerning
            homebuyers and investors with well-situated residential property. Guided by our
            principle, <strong className="font-semibold text-[#173D30]">{BRAND.tagline}</strong>,
            every offering is presented with clarity, transparency, and practical value in mind.
          </p>
          <p>
            Our current residential offering features a{' '}
            <strong className="font-semibold text-[#173D30]">{PROPERTY.title}</strong> located
            within a secure, gated environment at{' '}
            <strong className="font-semibold text-[#173D30]">{PROPERTY.location}</strong> —
            pairing modern family comfort with a structured 15-month payment opportunity.
          </p>

          <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[#173D30]/10">
            <div>
              <h3 className="text-sm font-semibold text-[#075B43]">Clear Location Focus</h3>
              <p className="mt-1.5 text-sm text-[#173D30]/75 leading-relaxed">
                Carefully positioned inside Richard City, Kwarnde, Benue State with essential estate infrastructure.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#075B43]">Accessible Ownership Path</h3>
              <p className="mt-1.5 text-sm text-[#173D30]/75 leading-relaxed">
                Straightforward terms built around an initial deposit of {PROPERTY.initialDeposit} and a {PROPERTY.paymentDuration.toLowerCase()} payment structure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
