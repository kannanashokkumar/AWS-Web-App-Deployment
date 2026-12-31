export type ListingTab = 'BUY' | 'RENT' | 'LAND' | 'COMMERCIAL';

export interface PropertyPreview {
  id: string;
  title: string;
  listingType: 'SALE' | 'RENT';
  category: 'LAND' | 'RESIDENTIAL' | 'COMMERCIAL';
  location: string;
  priceLabel: string;
  areaLabel: string;
  surveyNumber: string;
  verified: boolean;
  meta: string;
  accent: string;
}

export const SAMPLE_PROPERTIES: PropertyPreview[] = [
  {
    id: 'prop-1',
    title: 'DTCP Approved Residential Plot',
    listingType: 'SALE',
    category: 'LAND',
    location: 'OMR Road, Chennai',
    priceLabel: '₹42,00,000',
    areaLabel: '2,400 sq.ft',
    surveyNumber: 'S.No 142/3A',
    verified: true,
    meta: 'Corner Plot · Clear Title',
    accent: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)',
  },
  {
    id: 'prop-2',
    title: '3 BHK Contemporary Villa',
    listingType: 'SALE',
    category: 'RESIDENTIAL',
    location: 'Whitefield, Bengaluru',
    priceLabel: '₹1.35 Cr',
    areaLabel: '2,150 sq.ft',
    surveyNumber: 'S.No 88/1B',
    verified: true,
    meta: '3 Beds · 3 Baths · Gated',
    accent: 'linear-gradient(135deg, #1d4ed8 0%, #3b82f6 100%)',
  },
  {
    id: 'prop-3',
    title: 'Grade-A Tech Office Floor',
    listingType: 'RENT',
    category: 'COMMERCIAL',
    location: 'HITEC City, Hyderabad',
    priceLabel: '₹2,80,000 / mo',
    areaLabel: '4,500 sq.ft',
    surveyNumber: 'S.No 64/C',
    verified: true,
    meta: 'Furnished · 25 Workstations',
    accent: 'linear-gradient(135deg, #334155 0%, #475569 100%)',
  },
  {
    id: 'prop-4',
    title: '2 BHK Lake-View Apartment',
    listingType: 'RENT',
    category: 'RESIDENTIAL',
    location: 'Kakkanad, Kochi',
    priceLabel: '₹28,500 / mo',
    areaLabel: '1,240 sq.ft',
    surveyNumber: 'S.No 219/4',
    verified: false,
    meta: '2 Beds · Semi-Furnished',
    accent: 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)',
  },
];

export const CATEGORIES = [
  {
    id: 'LAND',
    title: 'Land & Plots',
    subtitle: 'Agricultural, DTCP & residential plots with survey lookup',
    count: '1,240+ Listings',
  },
  {
    id: 'RESIDENTIAL',
    title: 'Residential',
    subtitle: 'Apartments, villas & independent homes for buy or rent',
    count: '3,860+ Listings',
  },
  {
    id: 'COMMERCIAL',
    title: 'Commercial',
    subtitle: 'Offices, retail showrooms & industrial warehouse spaces',
    count: '890+ Listings',
  },
  {
    id: 'RENT',
    title: 'Rental Management',
    subtitle: 'Tenant applications, digital agreements & rent tracking',
    count: '1,520+ Rentals',
  },
];

export const VERIFICATION_PILLARS = [
  {
    title: 'Document Verification',
    description: 'Title deeds, EC, tax receipts & approval plans checked before listing.',
  },
  {
    title: 'Survey Number Lookup',
    description: 'Structured survey, sub-division & patta numbers with audit history.',
  },
  {
    title: 'Secure Payments',
    description: 'Booking amounts, rental advances & security deposits with receipts.',
  },
  {
    title: 'Digital Agreements',
    description: 'Streamlined offers, negotiations, tenant applications & lease records.',
  },
];
