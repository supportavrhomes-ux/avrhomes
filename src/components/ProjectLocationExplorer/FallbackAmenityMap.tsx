import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Building2,
  Compass,
  ExternalLink,
  GraduationCap,
  Hospital,
  Landmark,
  MapPin,
  Maximize2,
  Navigation,
  ShoppingBag,
  TrainFront,
} from 'lucide-react';
import type {
  FallbackAmenityCategoryId,
  ProjectLocationConfig,
  VerifiedFallbackAmenity,
  VerifiedFallbackDataset,
} from '../../types/locationExplorer';

const FALLBACK_CATEGORIES: {
  id: FallbackAmenityCategoryId;
  label: string;
}[] = [
  { id: 'hospitals', label: 'Hospitals' },
  { id: 'it_parks', label: 'IT Parks' },
  { id: 'schools', label: 'Schools' },
  { id: 'colleges', label: 'Colleges' },
  { id: 'shopping', label: 'Shopping' },
  { id: 'transport', label: 'Transport' },
];

function FallbackCategoryIcon({
  id,
  className = 'h-4 w-4 stroke-[1.5]',
}: {
  id: FallbackAmenityCategoryId;
  className?: string;
}) {
  switch (id) {
    case 'hospitals':
      return <Hospital className={className} />;
    case 'it_parks':
      return <Building2 className={className} />;
    case 'schools':
      return <GraduationCap className={className} />;
    case 'colleges':
      return <Landmark className={className} />;
    case 'shopping':
      return <ShoppingBag className={className} />;
    case 'transport':
      return <TrainFront className={className} />;
  }
}

function buildGoogleMapsPlaceUrl(amenity: VerifiedFallbackAmenity): string {
  const params = new URLSearchParams({
    api: '1',
    query: `${amenity.name}, ${amenity.address}`,
  });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

function buildGoogleMapsDirectionsUrl(
  config: ProjectLocationConfig,
  amenity: VerifiedFallbackAmenity,
): string {
  const params = new URLSearchParams({
    api: '1',
    origin: config.verifiedAddress ?? config.brochureLocality,
    destination: `${amenity.name}, ${amenity.address}`,
    travelmode: 'driving',
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function createProjectReferenceIcon(projectName: string): L.DivIcon {
  return L.divIcon({
    className: 'avr-osm-project-pin',
    html: `<div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
      <div style="display:flex;align-items:center;gap:5px;background:#292B27;color:#F5F1E9;border:1px dashed #D8C8B3;padding:4px 9px;font-family:Inter,sans-serif;font-size:10px;font-weight:600;letter-spacing:0.12em;text-transform:uppercase;white-space:nowrap;box-shadow:0 3px 10px rgba(0,0,0,0.28);">
        <span>${projectName} · Area Ref</span>
      </div>
      <div style="width:8px;height:8px;background:#292B27;border-right:1px solid #D8C8B3;border-bottom:1px solid #D8C8B3;transform:rotate(45deg);margin-top:-4px;"></div>
    </div>`,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
  });
}

function createAmenityMarkerIcon(index: number, isSelected: boolean): L.DivIcon {
  const bg = isSelected ? '#A65F45' : '#292B27';
  const size = isSelected ? 30 : 25;
  return L.divIcon({
    className: 'avr-osm-amenity-pin',
    html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${bg};color:#FFFFFF;border:2px solid #FFFFFF;display:flex;align-items:center;justify-content:center;font-family:Inter,sans-serif;font-size:11px;font-weight:600;box-shadow:0 2px 8px rgba(0,0,0,0.32);transform:translate(-50%,-50%);cursor:pointer;">${index + 1}</div>`,
    iconSize: [size, size],
    iconAnchor: [0, 0],
  });
}

interface FallbackAmenityMapProps {
  config: ProjectLocationConfig;
  dataset: VerifiedFallbackDataset;
}

export function FallbackAmenityMap({ config, dataset }: FallbackAmenityMapProps) {
  const [activeCategory, setActiveCategory] = useState<FallbackAmenityCategoryId>(
    dataset.defaultCategory,
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  const filteredAmenities = useMemo(
    () => dataset.amenities.filter((item) => item.categoryId === activeCategory),
    [dataset.amenities, activeCategory],
  );

  const selectedAmenity = useMemo(
    () => filteredAmenities.find((item) => item.id === selectedId) ?? null,
    [filteredAmenities, selectedId],
  );

  const countsByCategory = useMemo(() => {
    const counts: Record<FallbackAmenityCategoryId, number> = {
      hospitals: 0,
      it_parks: 0,
      schools: 0,
      colleges: 0,
      shopping: 0,
      transport: 0,
    };
    for (const item of dataset.amenities) {
      counts[item.categoryId] += 1;
    }
    return counts;
  }, [dataset.amenities]);

  // Reset selection when switching categories
  useEffect(() => {
    setSelectedId(null);
  }, [activeCategory]);

  // Initialize Leaflet + OpenStreetMap instance once
  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || mapInstanceRef.current) return;

    const map = L.map(el, {
      center: [dataset.localityReferenceCenter.lat, dataset.localityReferenceCenter.lng],
      zoom: 14,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    markersLayerRef.current = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersLayerRef.current = null;
    };
  }, [dataset.localityReferenceCenter.lat, dataset.localityReferenceCenter.lng]);

  // Render markers and fit bounds whenever active category or selection changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layer = markersLayerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();

    // Locality Reference marker for AVR Paradise (explicitly pending exact entrance verification)
    const refPoint: [number, number] = [
      dataset.localityReferenceCenter.lat,
      dataset.localityReferenceCenter.lng,
    ];
    L.marker(refPoint, {
      icon: createProjectReferenceIcon(config.projectName),
      zIndexOffset: 500,
    })
      .bindPopup(
        `<div style="font-family:Inter,sans-serif;max-width:240px;">
          <div style="font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:0.12em;color:#A65F45;">Pending Entrance Verification</div>
          <div style="font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:600;color:#292B27;margin-top:2px;">${config.projectName}</div>
          <div style="font-size:12px;color:#5A5C56;margin-top:4px;line-height:1.45;">${config.verifiedAddress ?? config.brochureLocality}</div>
          <div style="font-size:11px;color:#5A5C56;margin-top:6px;padding-top:6px;border-top:1px solid #D8C8B3;">Locality reference pin — exact plot entrance coordinates pending site verification.</div>
        </div>`,
      )
      .addTo(layer);

    // Verified amenity markers
    const points: [number, number][] = [refPoint];
    filteredAmenities.forEach((amenity, idx) => {
      const pt: [number, number] = [amenity.location.lat, amenity.location.lng];
      points.push(pt);
      const isSelected = amenity.id === selectedId;
      const marker = L.marker(pt, {
        icon: createAmenityMarkerIcon(idx, isSelected),
        zIndexOffset: isSelected ? 400 : 100,
      });
      marker.on('click', () => {
        setSelectedId(amenity.id);
      });
      marker.addTo(layer);
    });

    if (selectedAmenity) {
      map.flyTo([selectedAmenity.location.lat, selectedAmenity.location.lng], 15, {
        duration: 0.45,
      });
    } else if (points.length > 1) {
      map.fitBounds(L.latLngBounds(points), { padding: [46, 46], maxZoom: 15 });
    } else {
      map.setView(refPoint, 14);
    }
  }, [config, dataset, filteredAmenities, selectedAmenity, selectedId]);

  const handleFitAll = () => {
    setSelectedId(null);
    const map = mapInstanceRef.current;
    if (!map) return;
    const points: [number, number][] = [
      [dataset.localityReferenceCenter.lat, dataset.localityReferenceCenter.lng],
      ...filteredAmenities.map((item): [number, number] => [item.location.lat, item.location.lng]),
    ];
    if (points.length > 1) {
      map.fitBounds(L.latLngBounds(points), { padding: [46, 46], maxZoom: 15 });
    }
  };

  return (
    <div className="space-y-5">
      {/* Transparent Fallback Notice */}
      <div className="border border-[#D8C8B3] bg-[#FFFFFF] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5A5C56]">
        <div className="flex items-start sm:items-center gap-2">
          <Compass className="h-4 w-4 text-[#A65F45] shrink-0 mt-0.5 sm:mt-0 stroke-[1.5]" />
          <span>
            <strong className="font-medium text-[#292B27]">
              Verified Neighbourhood Dataset (OpenStreetMap Fallback):
            </strong>{' '}
            Displaying independently verified amenities around{' '}
            <span className="text-[#292B27]">{config.brochureLocality}</span>. Exact project
            entrance coordinates are pending verification; use Google Maps links for live road
            distance and travel times.
          </span>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="w-full overflow-x-auto pb-1">
        <div
          role="tablist"
          aria-label="Filter verified nearby amenity categories"
          className="flex md:grid md:grid-cols-6 min-w-max md:min-w-0 border-t border-l border-[#D8C8B3]"
        >
          {FALLBACK_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category.id)}
                className={`group flex flex-col items-center justify-center gap-1.5 px-4 py-3.5 text-center border-r border-b border-[#D8C8B3] transition-colors duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#292B27] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#292B27] hover:bg-[#FAF8F4]'
                }`}
              >
                <FallbackCategoryIcon
                  id={category.id}
                  className={`h-4 w-4 stroke-[1.5] ${
                    isSelected ? 'text-[#D8C8B3]' : 'text-[#A65F45]'
                  }`}
                />
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] leading-tight whitespace-nowrap">
                  {category.label}
                </span>
                <span
                  className={`text-[10px] tabular-nums ${
                    isSelected ? 'text-[#D8C8B3]/80' : 'text-[#5A5C56]'
                  }`}
                >
                  {countsByCategory[category.id]} verified
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Map + Verified Landmark Directory */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Interactive Leaflet + OpenStreetMap Canvas */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col">
          <div className="relative h-[380px] sm:h-[460px] lg:h-[560px] w-full border border-[#D8C8B3] bg-[#FAF8F4] overflow-hidden">
            <div
              ref={mapContainerRef}
              className="h-full w-full z-0"
              aria-label={`Interactive OpenStreetMap view around ${config.projectName}`}
            />

            {/* Top Overlay Legend & Fit All */}
            <div className="pointer-events-none absolute top-3 left-14 right-3 z-[400] flex flex-wrap items-center justify-between gap-2">
              <div className="pointer-events-auto border border-[#D8C8B3] bg-[#FFFFFF]/95 px-3 py-1.5 text-[11px] text-[#292B27] shadow-xs">
                <span className="font-medium uppercase tracking-[0.12em]">
                  Locality Reference
                </span>
                <span className="mx-2 text-[#D8C8B3]">|</span>
                <span className="font-light text-[#5A5C56]">
                  Entrance coords pending verification
                </span>
              </div>

              <button
                type="button"
                onClick={handleFitAll}
                className="pointer-events-auto inline-flex items-center gap-1.5 border border-[#D8C8B3] bg-[#FFFFFF]/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#292B27] hover:bg-[#292B27] hover:text-[#FFFFFF] hover:border-[#292B27] transition-colors cursor-pointer shadow-xs"
              >
                <Maximize2 className="h-3 w-3 stroke-[1.6]" />
                <span>Fit All Markers</span>
              </button>
            </div>
          </div>

          {/* Selected Marker Detail Panel */}
          {selectedAmenity && (
            <div className="mt-4 border border-[#A65F45] bg-[#FFFFFF] p-5">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#A65F45]">
                      {selectedAmenity.categoryLabel} · {selectedAmenity.listingStatus}
                    </span>
                    {selectedAmenity.brochureMentioned && (
                      <span className="border border-[#A65F45]/40 bg-[#F5F1E9] px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#A65F45]">
                        Brochure Highlight
                      </span>
                    )}
                  </div>
                  <h4 className="mt-1.5 font-serif text-2xl font-normal text-[#292B27] leading-snug">
                    {selectedAmenity.name}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm font-light text-[#5A5C56] leading-relaxed flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#A65F45] shrink-0 mt-0.5" />
                    <span>{selectedAmenity.address}</span>
                  </p>
                  {selectedAmenity.note && (
                    <p className="mt-1.5 text-xs font-light text-[#5A5C56]">
                      {selectedAmenity.note}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
                  <a
                    href={buildGoogleMapsDirectionsUrl(config, selectedAmenity)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 bg-[#292B27] hover:bg-[#A65F45] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors whitespace-nowrap"
                  >
                    <Navigation className="h-3 w-3 stroke-[1.6]" />
                    <span>Google Maps Directions</span>
                  </a>
                  <a
                    href={buildGoogleMapsPlaceUrl(selectedAmenity)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 border border-[#D8C8B3] hover:border-[#292B27] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#292B27] transition-colors whitespace-nowrap"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="h-3 w-3 stroke-[1.6]" />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Verified Landmark List */}
        <div className="lg:col-span-5 xl:col-span-4 border border-[#D8C8B3] bg-[#FFFFFF] flex flex-col max-h-[560px]">
          <div className="px-5 py-4 border-b border-[#D8C8B3] bg-[#FAF8F4] flex items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#A65F45]">
                Verified Landmarks
              </p>
              <h4 className="font-serif text-xl font-normal text-[#292B27] mt-0.5">
                {FALLBACK_CATEGORIES.find((c) => c.id === activeCategory)?.label} ({filteredAmenities.length})
              </h4>
            </div>
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#5A5C56]">
              Static Dataset
            </span>
          </div>

          <div className="divide-y divide-[#D8C8B3]/70 overflow-y-auto flex-1">
            {filteredAmenities.map((amenity, idx) => {
              const isSelected = amenity.id === selectedId;
              return (
                <div
                  key={amenity.id}
                  className={`p-4 transition-colors ${
                    isSelected ? 'bg-[#F5F1E9]' : 'bg-[#FFFFFF] hover:bg-[#FAF8F4]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedId(amenity.id)}
                    className="w-full text-left cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-[11px] font-semibold tabular-nums ${
                          isSelected
                            ? 'bg-[#A65F45] text-[#FFFFFF]'
                            : 'bg-[#292B27] text-[#F5F1E9]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h5 className="font-serif text-lg font-normal text-[#292B27] leading-snug">
                            {amenity.name}
                          </h5>
                          {amenity.brochureMentioned && (
                            <span className="border border-[#A65F45]/40 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-[#A65F45]">
                              Brochure
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs font-light text-[#5A5C56] leading-relaxed">
                          {amenity.address}
                        </p>
                      </div>
                    </div>
                  </button>

                  <div className="mt-3 pl-9 flex flex-wrap items-center gap-3">
                    <a
                      href={buildGoogleMapsDirectionsUrl(config, amenity)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#A65F45] hover:text-[#292B27] transition-colors"
                    >
                      <Navigation className="h-3 w-3 stroke-[1.6]" />
                      <span>Directions</span>
                    </a>
                    <a
                      href={buildGoogleMapsPlaceUrl(amenity)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#5A5C56] hover:text-[#292B27] transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3 w-3 stroke-[1.5]" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="px-5 py-3 border-t border-[#D8C8B3] bg-[#FAF8F4] text-[11px] font-light text-[#5A5C56]">
            Map tiles &copy; OpenStreetMap contributors · Verified static dataset (not live Google
            Places search results).
          </div>
        </div>
      </div>
    </div>
  );
}
