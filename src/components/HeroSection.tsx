import {ArrowRight, MapPin} from 'lucide-react';
import {BRAND, IMAGES, PROPERTY} from '../data/property';
import {SafeImage} from './SafeImage';

export function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Hero showcase"
      className="relative min-h-[100svh] flex flex-col justify-end bg-[#173D30] overflow-hidden"
    >
      {/* Background luxury duplex image */}
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.heroDuplex}
          alt="Illustrative architectural twilight view of a five-bedroom luxury duplex with attached BQ"
          loading="eager"
          className="w-full h-full object-cover object-center"
          fallbackTitle={PROPERTY.title}
        />
        {/* Measured deep green contrast scrim for WCAG AA legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#173D30]/96 via-[#173D30]/70 to-[#173D30]/42"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#173D30]/85 via-[#075B43]/35 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Main hero content */}
      <div className="relative z-10 max-w-[1200px] w-full mx-auto px-5 sm:px-8 pt-32 pb-12 sm:pb-16">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-[#F5B900] mb-4">
            <span>{BRAND.name}</span>
            <span className="mx-2.5 text-white/50" aria-hidden="true">·</span>
            <span className="text-white/90">{BRAND.tagline}</span>
          </p>

          <h1 className="font-display font-semibold text-[#FFFFFF] text-[clamp(2.35rem,4.8vw,4.1rem)] leading-[1.1] tracking-[-0.015em]">
            Own Your Dream Home. Invest in Your Future.
          </h1>

          <p className="mt-5 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
            Discover an exceptional five-bedroom fully furnished duplex with BQ at{' '}
            <span className="font-semibold text-white">{PROPERTY.location}</span>.
          </p>

          <p className="mt-3 inline-flex items-center gap-2 text-sm text-white/80">
            <MapPin className="w-4 h-4 text-[#F5B900] shrink-0" aria-hidden="true" />
            <span>{PROPERTY.location}</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#property"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#173D30] bg-[#F5B900] hover:bg-[#DFA800] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Property</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white border border-white/60 hover:bg-white hover:text-[#173D30] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B900]"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Full-width bottom key figures bar inside the hero */}
        <div className="mt-12 sm:mt-14 pt-7 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          <div className="sm:pr-6 sm:border-r sm:border-white/20">
            <p className="text-xs font-medium text-white/75 tracking-wide">Property Price</p>
            <p className="mt-1.5 font-display text-3xl sm:text-[2.1rem] font-semibold text-[#F5B900] tabular-nums leading-none">
              {PROPERTY.price}
            </p>
          </div>
          <div className="sm:pr-6 sm:border-r sm:border-white/20">
            <p className="text-xs font-medium text-white/75 tracking-wide">Initial Deposit</p>
            <p className="mt-1.5 font-display text-3xl sm:text-[2.1rem] font-semibold text-white tabular-nums leading-none">
              {PROPERTY.initialDeposit}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-white/75 tracking-wide">Flexible Payment Structure</p>
            <p className="mt-1.5 font-display text-3xl sm:text-[2.1rem] font-semibold text-white tabular-nums leading-none">
              {PROPERTY.paymentDuration}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
