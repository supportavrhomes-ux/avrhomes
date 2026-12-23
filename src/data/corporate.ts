export interface CorporateService {
  number: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: 'home' | 'award' | 'pin' | 'layers' | 'users' | 'leaf' | 'fileCheck';
}

export interface CorporateInsight {
  id: string;
  category: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  readTime: string;
  body: string[];
  relatedProjectSlug: 'avr-aura' | 'avr-grand' | 'avr-duplex-villa';
  relatedProjectName: string;
}

export interface QualityPolicyPillar {
  number: string;
  title: string;
  description: string;
}

export const CORPORATE_ABOUT = {
  kicker: 'Our Legacy · Since 2011',
  heading: 'Crafting Homes in Chennai',
  summary:
    'Chennai-based residential real estate developer creating thoughtful apartments and duplex villas across Mogappair, Nolambur, Mugalivakkam, Ayanambakkam, Athipet, Maduravoyal and Porur.',
  extended:
    'With a heritage of trust since 2011, experienced site engineers, carefully selected construction materials, and spacious, well-planned architectural designs, AVR HOMES also offers residential plots across Chennai alongside apartments and independent duplex villas crafted for lasting family value.',
};

export const CORPORATE_SERVICES: CorporateService[] = [
  {
    number: '01',
    title: 'Residential Apartment Development',
    description:
      'Low-density spacious 2, 3 & 4 BHK stilt + 3-floor residential developments engineered for cross-ventilation, natural daylight, and family privacy across West Chennai.',
  },
  {
    number: '02',
    title: 'Independent Duplex Villas',
    description:
      'Thoughtfully proportioned 4 BHK duplex villas built with red-brick construction, independent multi-level living, modern architecture, and refined interior designs.',
  },
  {
    number: '03',
    title: 'Residential Plots Across Chennai',
    description:
      'Well-located residential plots across Chennai with clear title guidance, transparent documentation, and dependable neighbourhood growth potential.',
  },
  {
    number: '04',
    title: 'Transparent Documentation & Utilities',
    description:
      'Clear property title documentation, rainwater harvesting, borewell & metro-water provisioning, biometric entry, and dedicated post-handover support.',
  },
];

export const WHY_CHOOSE_AVR: WhyChooseItem[] = [
  {
    title: 'Thoughtfully Designed Homes',
    description:
      'Homes blending comfort, architectural proportion, and everyday functionality for modern family lifestyles.',
    icon: 'home',
  },
  {
    title: 'Quality Construction',
    description:
      'Trusted construction materials paired with experienced site engineers and disciplined engineering supervision since 2011.',
    icon: 'award',
  },
  {
    title: 'Prime Chennai Locations',
    description:
      'Established neighbourhoods across Mogappair, Nolambur, Mugalivakkam, Ayanambakkam, Athipet, Maduravoyal, Porur, and plots across Chennai.',
    icon: 'pin',
  },
  {
    title: 'Spacious, Well-Planned Architectural Designs',
    description:
      'Smart space planning with maximum usable area, natural daylight, and natural cross-ventilation.',
    icon: 'layers',
  },
  {
    title: 'Customer First Approach',
    description:
      'Clear property title documentation, transparent process, and relationships that continue after handover.',
    icon: 'users',
  },
  {
    title: 'Enduring Neighbourhood Value',
    description:
      'Rainwater harvesting, efficient lighting controls, and carefully chosen residential corridors built for long-term value.',
    icon: 'leaf',
  },
];

export const AVR_QUALITY_POLICY = {
  kicker: 'AVR HOMES Quality Policy · Since 2011',
  heading: 'Our Commitment to Enduring Quality & Transparency',
  statement:
    'Every AVR HOMES development is delivered under our unified quality policy—combining disciplined structural engineering, genuine branded fittings, clear property documentation, and responsive post-handover care.',
  pillars: [
    {
      number: '01',
      title: 'Structural & Material Integrity',
      description:
        'Consistent material verification, durable masonry (including red-brick construction where specified), and experienced site-engineer oversight at every construction stage.',
    },
    {
      number: '02',
      title: 'Spacious, Well-Planned Architectural Designs',
      description:
        'Practical room proportions, natural cross-ventilation, abundant daylight, and Vastu-conscious orientation designed for long-term family comfort.',
    },
    {
      number: '03',
      title: 'Clear Property Title & Documentation',
      description:
        'Transparent paperwork, straightforward legal verification support, and honest communication from initial site visit through registration and handover.',
    },
    {
      number: '04',
      title: 'Timely Handover & Post-Handover Care',
      description:
        'Dependable schedules, verified utility provisioning, and continued customer assistance that upholds AVR HOMES’ reputation in Chennai since 2011.',
    },
  ] as QualityPolicyPillar[],
};

export const CORPORATE_INSIGHTS: CorporateInsight[] = [
  {
    id: 'mogappair-connectivity-guide',
    category: 'Neighbourhood Guide',
    title: 'Why Families Choose Mogappair & Nolambur in West Chennai',
    seoTitle: 'Mogappair & Nolambur Guide | AVR HOMES',
    seoDescription:
      'Explore Mogappair & Nolambur connectivity—Metro stations, CBSE schools, hospitals & shopping hubs near AVR HOMES.',
    excerpt:
      'How proximity to Thirumangalam & Koyambedu Metro, Velammal Vidyalaya (CBSE), SBIOA, DAV & Spartan schools, and multi-speciality hospitals shapes daily life.',
    readTime: '3 min read',
    relatedProjectSlug: 'avr-aura',
    relatedProjectName: 'AVR Aura',
    body: [
      'Mogappair and Nolambur have matured into two of West Chennai’s most self-contained residential neighbourhoods. Families relocating here benefit from established educational institutions including Velammal Vidyalaya (CBSE), SBIOA, Spartan Matric, DAV Girls and Boys, Chennai Public School, VKids, MGC School, and Dr. M.G.R. Educational and Research Institute.',
      'Healthcare access is equally strong, with Madras Medical Mission (MMM), Apollo, MMRV, Lalithambigai, and MGM hospitals serving residents across the West Chennai corridor.',
      'With nearby bus terminals, Thirumangalam and Koyambedu Metro stations, and convenient access to shopping centres such as VR Mall, Reliance Smart Bazaar, and Alice Supermarket, residents enjoy easy approach and access across Chennai without sacrificing quiet residential streets.',
    ],
  },
  {
    id: 'low-density-apartments-checklist',
    category: 'Homebuyer Guide',
    title: 'What to Look for in a Low-Density 3 BHK Apartment Before You Move In',
    seoTitle: 'Low-Density 3 BHK Checklist | AVR HOMES',
    seoDescription:
      'Ready-to-move 3 BHK buyer checklist: floor density, daylight, covered parking, rainwater harvesting, borewell & lift backup.',
    excerpt:
      'Evaluating floor density, natural daylight, covered parking, borewell & metro-water provisioning, and ready-to-move inspection points.',
    readTime: '4 min read',
    relatedProjectSlug: 'avr-grand',
    relatedProjectName: 'AVR Grand',
    body: [
      'Low-density stilt + 3-floor developments—such as 6-apartment blocks or single-flat-per-floor buildings—offer noticeably quieter common areas, stronger cross-ventilation, and higher personal privacy compared to dense high-rises.',
      'During a site visit, inspect natural daylight across living rooms and bedrooms, verify borewell and metro-water connections along with controlled sump-water systems and rainwater harvesting, and confirm dedicated covered car parking and lift power backup.',
      'Ready-to-move projects like AVR Aura and AVR Grand in Mogappair allow prospective homeowners to walk through completed spaces and verify architectural designs firsthand before making a decision.',
    ],
  },
  {
    id: 'villa-vs-apartment-west-chennai',
    category: 'Architecture & Living',
    title: 'Choosing Between an Independent Duplex Villa and a Boutique 3 BHK Flat',
    seoTitle: 'Duplex Villa vs 3 BHK Flat | AVR HOMES',
    seoDescription:
      'Compare 4 BHK red-brick duplex villas vs boutique 2, 3 & 4 BHK flats in Mogappair & Nolambur, West Chennai.',
    excerpt:
      'Comparing multi-level family privacy in a red-brick 4 BHK duplex villa with the convenient lifestyle of well-planned 2, 3 & 4 BHK flats.',
    readTime: '3 min read',
    relatedProjectSlug: 'avr-duplex-villa',
    relatedProjectName: 'AVR Duplex Villa',
    body: [
      'Multi-generational families who value distinct ground-floor and first-floor living lounges, dedicated dining rooms, red-brick construction, and terrace space often gravitate toward independent 4 BHK duplex villas such as AVR Duplex Villa at Mogappair @ Nolambur.',
      'Meanwhile, families seeking biometric common entry, video door calling, automatic lifts, and spacious, well-planned architectural designs in a compact community frequently prefer boutique flats like AVR Aura, AVR Luxe, AVR Lorex, AVR Paradise, or AVR Pansy.',
      'Every AVR HOMES site visit includes transparent walkthroughs of architectural designs and neighbourhood connectivity so families can choose the home or residential plot that genuinely fits their routine.',
    ],
  },
];
