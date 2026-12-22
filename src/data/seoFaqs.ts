export interface HomeFaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Visible Homebuyer FAQs grounded strictly in verified AVR HOMES project and corporate documentation.
 * Shared 1:1 between the rendered HomeFaqSection component and FAQPage JSON-LD schema.
 */
export const HOME_FAQS: HomeFaqItem[] = [
  {
    id: 'property-types',
    question: 'What types of residential properties does AVR HOMES develop in Chennai?',
    answer:
      'AVR HOMES develops low-density 2, 3 & 4 BHK residential apartments, independent 4 BHK red-brick duplex villas, and clear-title residential plots across Chennai.',
  },
  {
    id: 'chennai-locations',
    question: 'Which Chennai neighbourhoods are AVR HOMES featured projects located in?',
    answer:
      'Our 10 featured residential projects are concentrated across West Chennai corridors—including Mogappair, Mogappair West Extension, Mogappair Eri Scheme, Jaswanth Nagar, and Vignesh Nagar near Nolambur—as well as VGN Lakshmi Nagar in Mugalivakkam near Porur, alongside residential plots across Chennai.',
  },
  {
    id: 'ready-vs-ongoing',
    question: 'Which AVR HOMES projects are Ready-to-Move and which are Ongoing?',
    answer:
      'Eight featured projects are Ready-to-Move: AVR Aura, AVR Lorex, AVR Luxe, AVR Vista, AVR Grand, AVR Pansy, AVR Duplex Villa, and AVR Paradise. Two featured apartment projects are currently Ongoing: AVR Malar Enclave in Mugalivakkam (Porur) and AVR Enclave in Mogappair near Nolambur.',
  },
  {
    id: 'specifications-security',
    question: 'What key specifications and utilities are provided in AVR HOMES projects?',
    answer:
      'Depending on the development, AVR HOMES properties feature 100% Vastu-conscious layouts, covered car parking, automatic lifts (with lift power backup in select projects), biometric common entrances, video door calling, individual piped gas, borewell and metro-water connections, and rainwater harvesting. Red-brick construction is specified in AVR Lorex and AVR Duplex Villa.',
  },
  {
    id: 'brochures-floor-plans',
    question: 'How can buyers view floor plans, download brochures, or book a site visit?',
    answer:
      'On any project page, use the Brochure PDF, Floor Plans, or Enquire Now buttons to request verified documentation and schedule a walkthrough, or reach our Chennai team directly on +91 73972 87999, WhatsApp, or sales@avrhomes.in.',
  },
  {
    id: 'clear-title-documentation',
    question: 'Does AVR HOMES assist with property title and documentation clarity?',
    answer:
      'Yes. Clear property title documentation and transparent walkthroughs from initial site visit through registration and post-handover support are core pillars of the AVR HOMES Quality Policy since 2011.',
  },
];
