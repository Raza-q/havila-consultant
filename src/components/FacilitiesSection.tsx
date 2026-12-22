import {
  Droplets,
  Fence,
  LampCeiling,
  Route,
  ShieldCheck,
  ShoppingBag,
  TreePine,
  Trees,
  Waves,
  Zap,
} from 'lucide-react';
import {FACILITIES, type FacilityItem} from '../data/property';

function FacilityIcon({name}: {name: FacilityItem['iconName']}) {
  const props = {className: 'w-5 h-5 text-[#075B43]', 'aria-hidden': true as const};
  switch (name) {
    case 'shield':
      return <ShieldCheck {...props} />;
    case 'route':
      return <Route {...props} />;
    case 'lamp':
      return <LampCeiling {...props} />;
    case 'zap':
      return <Zap {...props} />;
    case 'droplets':
      return <Droplets {...props} />;
    case 'waves':
      return <Waves {...props} />;
    case 'trees':
      return <Trees {...props} />;
    case 'gate':
      return <Fence {...props} />;
    case 'park':
      return <TreePine {...props} />;
    case 'mall':
      return <ShoppingBag {...props} />;
  }
}

export function FacilitiesSection() {
  return (
    <section
      id="facilities"
      aria-labelledby="facilities-heading"
      className="bg-[#FFFFFF] py-20 sm:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#075B43] tracking-wide mb-2">
              Estate Facilities &amp; Amenities
            </p>
            <h2
              id="facilities-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#173D30] leading-[1.15]"
            >
              Experience Comfortable and Secure Living
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#173D30]/75 max-w-md leading-relaxed">
            Ten thoughtfully planned estate amenities supporting everyday comfort,
            infrastructure reliability, and resident security.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {FACILITIES.map((facility) => (
            <article
              key={facility.id}
              className="group bg-[#F6F7F4] hover:bg-[#FFFFFF] border border-[#173D30]/10 hover:border-[#075B43]/35 rounded-xl p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:shadow-[0_10px_28px_-18px_rgba(7,91,67,0.3)]"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="w-11 h-11 rounded-lg bg-[#FFFFFF] border border-[#173D30]/10 group-hover:bg-[#F5B900]/18 group-hover:border-[#F5B900]/50 flex items-center justify-center transition-colors shrink-0">
                  <FacilityIcon name={facility.iconName} />
                </span>
                <span className="text-xs font-medium text-[#173D30]/45 tabular-nums pt-1">
                  {facility.number}
                </span>
              </div>

              <div>
                <h3 className="text-[15px] font-semibold text-[#173D30] leading-snug">
                  {facility.title}
                </h3>
                <p className="mt-2 text-xs sm:text-[13px] text-[#173D30]/72 leading-relaxed">
                  {facility.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
