import {useCallback, useEffect, useRef, useState} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertCircle,
  Calendar,
  ExternalLink,
  Layers,
  Loader2,
  MapPin,
  Navigation,
} from 'lucide-react';
import {BRAND, PROPERTY} from '../data/property';

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() || '';
const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

const SEARCH_CANDIDATES = [
  {query: 'Richard City, Kwarnde, Benue State, Nigeria', isExact: true},
  {query: 'Kwande, Benue State, Nigeria', isExact: false},
  {query: 'Benue State, Nigeria', isExact: false},
] as const;

const EXTERNAL_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'Richard City, Kwarnde, Benue State, Nigeria',
)}`;

interface ResolvedLocation {
  position: {lat: number; lng: number};
  viewport: google.maps.LatLngBounds | null;
  displayName: string;
  formattedAddress: string;
  googleMapsUri: string;
  isExact: boolean;
  matchedQuery: string;
}

type MapViewMode = 'roadmap' | 'hybrid';

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceeded') ||
    msg.includes('429')
  );
}

interface ViewportFitterProps {
  location: ResolvedLocation;
}

function ViewportFitter({location}: ViewportFitterProps) {
  const map = useMap();
  const fittedKeyRef = useRef<string>('');

  useEffect(() => {
    if (!map) return;
    const key = `${location.position.lat},${location.position.lng},${location.isExact}`;
    if (fittedKeyRef.current === key) return;
    fittedKeyRef.current = key;

    if (location.viewport) {
      map.fitBounds(location.viewport, 48);
    } else {
      map.setCenter(location.position);
      map.setZoom(location.isExact ? 14 : 10);
    }
  }, [map, location]);

  return null;
}

interface PropertyMapCanvasProps {
  viewMode: MapViewMode;
  onResolved: (loc: ResolvedLocation) => void;
  onError: (message: string) => void;
  onLoadingChange: (loading: boolean) => void;
}

function PropertyMapCanvas({
  viewMode,
  onResolved,
  onError,
  onLoadingChange,
}: PropertyMapCanvasProps) {
  const placesLibrary = useMapsLibrary('places');
  const [resolved, setResolved] = useState<ResolvedLocation | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  const onResolvedRef = useRef(onResolved);
  const onErrorRef = useRef(onError);
  const onLoadingRef = useRef(onLoadingChange);
  onResolvedRef.current = onResolved;
  onErrorRef.current = onError;
  onLoadingRef.current = onLoadingChange;

  const lastFetchedKeyRef = useRef<string>('');
  const inFlightRef = useRef<{key: string; promise: Promise<ResolvedLocation | null>} | null>(null);

  useEffect(() => {
    if (!placesLibrary) return;

    const requestKey = PROPERTY.location;
    if (lastFetchedKeyRef.current === requestKey) return;

    let cancelled = false;
    onLoadingRef.current(true);

    const runSearch = async (): Promise<ResolvedLocation | null> => {
      for (const candidate of SEARCH_CANDIDATES) {
        const {places} = await placesLibrary.Place.searchByText({
          textQuery: candidate.query,
          fields: ['displayName', 'formattedAddress', 'location', 'viewport', 'googleMapsURI'],
          maxResultCount: 1,
          language: 'en',
          region: 'NG',
        });

        const match = places?.[0];
        if (match?.location) {
          return {
            position: {
              lat: match.location.lat(),
              lng: match.location.lng(),
            },
            viewport: match.viewport ?? null,
            displayName: match.displayName || candidate.query,
            formattedAddress: match.formattedAddress || candidate.query,
            googleMapsUri:
              match.googleMapsURI ||
              `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(candidate.query)}`,
            isExact: candidate.isExact,
            matchedQuery: candidate.query,
          };
        }
      }
      return null;
    };

    if (!inFlightRef.current || inFlightRef.current.key !== requestKey) {
      inFlightRef.current = {key: requestKey, promise: runSearch()};
    }

    inFlightRef.current.promise
      .then((result) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        onLoadingRef.current(false);

        if (result) {
          setResolved(result);
          onResolvedRef.current(result);
        } else {
          onErrorRef.current(
            'Unable to locate Richard City on Google Maps automatically. Use the button below to view the area in Google Maps.',
          );
        }
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        lastFetchedKeyRef.current = requestKey;
        onLoadingRef.current(false);

        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onErrorRef.current(
          'Unable to load the interactive property map right now. You can open the location directly in Google Maps.',
        );
      });

    return () => {
      cancelled = true;
    };
  }, [placesLibrary]);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen(true);
  }, []);

  if (!resolved) {
    return (
      <div className="w-full h-full min-h-[380px] flex flex-col items-center justify-center gap-3 bg-[#ECEEE9] text-[#173D30] p-6 text-center">
        <Loader2 className="w-7 h-7 animate-spin text-[#075B43]" aria-hidden="true" />
        <p className="text-sm font-medium">Locating {PROPERTY.location} on Google Maps...</p>
      </div>
    );
  }

  return (
    <GoogleMap
      defaultCenter={resolved.position}
      defaultZoom={resolved.isExact ? 14 : 10}
      mapId="DEMO_MAP_ID"
      mapTypeId={viewMode}
      gestureHandling="cooperative"
      streetViewControl={false}
      mapTypeControl={false}
      internalUsageAttributionIds={ATTRIBUTION_IDS}
      className="w-full h-full"
    >
      <ViewportFitter location={resolved} />

      <AdvancedMarker
        ref={markerRef}
        position={resolved.position}
        title={resolved.isExact ? PROPERTY.title : resolved.displayName}
        onClick={handleMarkerClick}
      >
        <Pin background="#F5B900" borderColor="#173D30" glyphColor="#173D30" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 max-w-[240px] text-[#173D30]">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#075B43]">
              {resolved.isExact ? 'Property Location' : 'Approximate Area'}
            </p>
            <p className="mt-1 text-sm font-semibold text-[#173D30] leading-snug">
              {PROPERTY.title}
            </p>
            <p className="mt-1 text-xs text-[#173D30]/75 leading-relaxed">
              {resolved.formattedAddress}
            </p>
            <a
              href={resolved.googleMapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#075B43] hover:underline"
            >
              <span>Get directions</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

interface PropertyMapSectionProps {
  onEnquireClick: (subject: string) => void;
}

export function PropertyMapSection({onEnquireClick}: PropertyMapSectionProps) {
  const [viewMode, setViewMode] = useState<MapViewMode>('roadmap');
  const [resolved, setResolved] = useState<ResolvedLocation | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(Boolean(MAPS_API_KEY));

  const mapsLink = resolved?.googleMapsUri || EXTERNAL_SEARCH_URL;

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-[#FFFFFF] py-20 sm:py-24 border-b border-[#173D30]/8"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#075B43] tracking-wide mb-2">
              Property Location
            </p>
            <h2
              id="location-heading"
              className="font-display text-3xl sm:text-4xl font-semibold text-[#173D30] leading-[1.15]"
            >
              Find Us at Richard City
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#173D30]/75 leading-relaxed">
              Explore the location of our {PROPERTY.title} in {PROPERTY.location}.
            </p>
          </div>

          {MAPS_API_KEY && !mapError && (
            <div
              role="group"
              aria-label="Map view style"
              className="inline-flex items-center gap-1 p-1 bg-[#F6F7F4] border border-[#173D30]/10 rounded-lg self-start md:self-auto"
            >
              <button
                type="button"
                onClick={() => setViewMode('roadmap')}
                aria-pressed={viewMode === 'roadmap'}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#075B43] ${
                  viewMode === 'roadmap'
                    ? 'bg-[#075B43] text-white'
                    : 'text-[#173D30]/80 hover:text-[#173D30]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Map</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('hybrid')}
                aria-pressed={viewMode === 'hybrid'}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#075B43] ${
                  viewMode === 'hybrid'
                    ? 'bg-[#075B43] text-white'
                    : 'text-[#173D30]/80 hover:text-[#173D30]'
                }`}
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Satellite</span>
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-2xl overflow-hidden border border-[#173D30]/12 shadow-[0_12px_40px_-24px_rgba(23,61,48,0.25)] items-stretch bg-[#F6F7F4]">
          {/* Interactive Map Canvas — explicit height prevents collapse */}
          <div className="lg:col-span-8 h-[380px] sm:h-[440px] lg:h-[480px] w-full relative bg-[#ECEEE9]">
            {!MAPS_API_KEY || mapError ? (
              <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-8 text-center bg-gradient-to-br from-[#F6F7F4] to-[#ECEEE9]">
                <span className="w-12 h-12 rounded-full bg-[#075B43]/10 flex items-center justify-center">
                  {mapError ? (
                    <AlertCircle className="w-6 h-6 text-[#075B43]" aria-hidden="true" />
                  ) : (
                    <MapPin className="w-6 h-6 text-[#075B43]" aria-hidden="true" />
                  )}
                </span>
                <div className="max-w-md space-y-1.5">
                  <p className="text-base font-semibold text-[#173D30]">{PROPERTY.location}</p>
                  <p className="text-sm text-[#173D30]/75 leading-relaxed">
                    {mapError ||
                      'Interactive map preview is not currently available. Open the location directly in Google Maps to explore directions.'}
                  </p>
                </div>
                <a
                  href={EXTERNAL_SEARCH_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#173D30] bg-[#F5B900] hover:bg-[#DFA800] rounded-lg transition-colors"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            ) : (
              <APIProvider apiKey={MAPS_API_KEY} language="en" region="NG">
                <PropertyMapCanvas
                  viewMode={viewMode}
                  onResolved={setResolved}
                  onError={setMapError}
                  onLoadingChange={setIsLoading}
                />
              </APIProvider>
            )}
          </div>

          {/* Location details panel */}
          <div className="lg:col-span-4 bg-[#FFFFFF] p-7 sm:p-8 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-[#173D30]/10">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#075B43]">
                  Location Details
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#173D30] leading-snug">
                  {PROPERTY.location}
                </h3>
              </div>

              <div className="divide-y divide-[#173D30]/10 border-y border-[#173D30]/10 text-sm">
                <div className="py-3.5 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#075B43] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#173D30]">Property</p>
                    <p className="text-[#173D30]/75">{PROPERTY.title}</p>
                  </div>
                </div>
                <div className="py-3.5 flex items-start gap-3">
                  <Navigation
                    className="w-4 h-4 text-[#075B43] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#173D30]">Map Reference</p>
                    <p className="text-[#173D30]/75">
                      {isLoading
                        ? 'Searching Google Maps...'
                        : resolved
                          ? resolved.isExact
                            ? resolved.formattedAddress
                            : `Showing broader area (${resolved.displayName}) — contact ${BRAND.name} for exact site directions.`
                          : 'Nigeria · Benue State'}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#173D30]/65 leading-relaxed">
                For exact plot directions or to arrange an escorted viewing, please contact{' '}
                <strong className="font-semibold text-[#173D30]">{BRAND.name}</strong> directly on{' '}
                <a
                  href={BRAND.telHref}
                  className="text-[#075B43] font-medium hover:underline tabular-nums"
                >
                  {BRAND.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#075B43] hover:bg-[#173D30] rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B900]"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onEnquireClick('Property Inspection Request – Richard City')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#173D30] bg-[#F5B900] hover:bg-[#DFA800] rounded-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075B43]"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Request Site Inspection</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
