import type { ConnectivitySplit, LocationCategory, LocationItem } from '../../types/project';

/**
 * Verified West Chennai / Mogappair–Nolambur nearby amenities dataset
 * aligned with AVR HOMES corporate standards.
 * Actual Chennai locality labels are displayed instead of fabricated uniform travel times
 * so visitors clearly see immediate Mogappair/Nolambur landmarks versus broader corridor hubs.
 * Note: Intentionally NOT applied to AVR Malar Enclave (VGN Lakshmi Nagar, Mugalivakkam, Porur).
 */
export function buildMogappairNearbyCategories(extras?: {
  extraSchools?: LocationItem[];
  extraColleges?: LocationItem[];
  extraHospitals?: LocationItem[];
  extraShopping?: LocationItem[];
  extraItParks?: LocationItem[];
}): LocationCategory[] {
  const dedupe = (items: LocationItem[]): LocationItem[] => {
    const seen = new Set<string>();
    return items.filter((item) => {
      const key = item.name.trim().toLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  };

  return [
    {
      id: 'schools',
      title: 'Schools',
      icon: 'school',
      items: dedupe([
        { name: 'Velammal Vidyalaya (CBSE)', distance: 'Mogappair' },
        { name: 'Spartan Matric', distance: 'Mogappair' },
        { name: 'SBIOA', distance: 'Anna Nagar West Extension' },
        { name: 'DAV Girls and Boys', distance: 'Mogappair' },
        { name: 'Chennai Public School', distance: 'Anna Nagar West / Thirumangalam' },
        { name: 'VKids', distance: 'Mogappair / Nolambur' },
        { name: 'MGC School', distance: 'Mogappair' },
        ...(extras?.extraSchools ?? []),
      ]),
    },
    {
      id: 'colleges',
      title: 'College',
      icon: 'college',
      items: dedupe([
        { name: 'Dr. M.G.R. Educational and Research Institute', distance: 'Maduravoyal' },
        ...(extras?.extraColleges ?? []),
      ]),
    },
    {
      id: 'hospitals',
      title: 'Hospitals',
      icon: 'hospital',
      items: dedupe([
        { name: 'Apollo', distance: 'Vanagaram / Ayanambakkam Corridor' },
        { name: 'MMM (Madras Medical Mission)', distance: 'Mogappair' },
        { name: 'Lalithambigai', distance: 'Maduravoyal' },
        { name: 'MGM', distance: 'Aminjikarai (Arterial Access)' },
        { name: 'MMRV', distance: 'Mogappair' },
        ...(extras?.extraHospitals ?? []),
      ]),
    },
    {
      id: 'shopping',
      title: 'Shopping',
      icon: 'shopping',
      items: dedupe([
        { name: 'VR Mall', distance: 'Koyambedu / Anna Nagar Corridor' },
        { name: 'Forum Vijaya', distance: 'Vadapalani (Metro & Arterial Access)' },
        { name: 'Skywalk', distance: 'Aminjikarai (Arterial Access)' },
        { name: 'Reliance Smart Bazaar', distance: 'Nolambur / Mogappair' },
        { name: 'Alice Supermarket', distance: 'Mogappair' },
        ...(extras?.extraShopping ?? []),
      ]),
    },
    {
      id: 'it-parks',
      title: 'IT Parks',
      icon: 'itPark',
      items: dedupe([
        { name: 'HCL', distance: 'Ambattur Industrial Estate Corridor' },
        { name: 'Wipro', distance: 'Chennai IT Corridor Access' },
        { name: 'Cognizant', distance: 'Chennai IT Corridor Access' },
        ...(extras?.extraItParks ?? []),
      ]),
    },
  ];
}

export const MOGAPPAIR_CONNECTIVITY_SPLIT: ConnectivitySplit = {
  metroTitle: 'Metro Connectivity',
  busTitle: 'Bus-Stand Connectivity',
  metro: [
    { name: 'Thirumangalam Metro Station', distance: 'Chennai Metro Green Line · Anna Nagar West' },
    { name: 'Koyambedu Metro Station', distance: 'Chennai Metro Green Line · Koyambedu' },
    { name: 'Puratchi Thalaivi Dr. J. Jayalalithaa CMBT Metro', distance: 'Chennai Metro Green Line · CMBT' },
  ],
  bus: [
    { name: 'Mogappair Bus Terminus', distance: 'Mogappair · Local MTC Hub' },
    { name: 'Nolambur Bus Stop', distance: 'Nolambur Corridor' },
    { name: 'Koyambedu Bus Stand (CMBT)', distance: 'Major City & Intercity Bus Hub' },
  ],
};

export const PORUR_MALAR_CONNECTIVITY_SPLIT: ConnectivitySplit = {
  metroTitle: 'Metro Connectivity',
  busTitle: 'Bus-Stand Connectivity',
  metro: [
    { name: 'Chennai Metro Corridor (Porur – Vadapalani Access)', distance: 'West Chennai Metro Connectivity' },
    { name: 'Alandur / Guindy Metro Interchange', distance: 'Accessible via Mount–Poonamallee Road' },
  ],
  bus: [
    { name: 'Mugalivakkam Bus Stop', distance: 'Mugalivakkam – Porur Main Corridor' },
    { name: 'Porur Junction Bus Stand', distance: 'Major West Chennai MTC Transit Node' },
  ],
};
