export interface FacilityItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName:
    | 'shield'
    | 'route'
    | 'lamp'
    | 'zap'
    | 'droplets'
    | 'waves'
    | 'trees'
    | 'gate'
    | 'park'
    | 'mall';
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'Exterior' | 'Interiors' | 'Estate';
  aspect: 'wide' | 'standard';
}

export const BRAND = {
  name: 'Havila Consultant',
  tagline: 'Right Location. Right Investment.',
  socialName: 'havila consult',
  phoneDisplay: '081435000041',
  phoneInternational: '+23481435000041',
  telHref: 'tel:+23481435000041',
  whatsappMessage:
    'Hello Havila Consultant, I am interested in your five-bedroom fully furnished duplex at Richard City. Please provide more information.',
  get whatsappHref(): string {
    return `https://wa.me/23481435000041?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
} as const;

export const PROPERTY = {
  title: '5-Bedroom Fully Furnished Duplex + BQ',
  location: 'Richard City, Kwarnde, Benue State',
  price: '₦150,000,000',
  initialDeposit: '₦10,000,000',
  paymentDuration: '15 Months',
  defaultSubject: '5-Bedroom Fully Furnished Duplex + BQ Enquiry',
} as const;

export const IMAGES = {
  heroDuplex: '/src/assets/images/hero_luxury_duplex_1797843788787.jpg',
  featuredExterior: '/src/assets/images/featured_duplex_angle_1797843790003.jpg',
  livingRoom: '/src/assets/images/gallery_living_room_1797843789592.jpg',
  kitchenDining: '/src/assets/images/gallery_kitchen_dining_1797843791114.jpg',
  masterSuite: '/src/assets/images/gallery_master_suite_1797843791856.jpg',
  gatedEstate: '/src/assets/images/gallery_gated_estate_1797843794004.jpg',
} as const;

export const NAV_LINKS = [
  {label: 'About', href: '#about'},
  {label: 'Property', href: '#property'},
  {label: 'Facilities', href: '#facilities'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Contact', href: '#contact'},
] as const;

export const FACILITIES: FacilityItem[] = [
  {
    id: 'security',
    number: '01',
    title: '24/7 Security (Military-backed)',
    description: 'Round-the-clock estate security with military-backed protection for residents and property.',
    iconName: 'shield',
  },
  {
    id: 'roads',
    number: '02',
    title: 'Well-Paved Internal Roads',
    description: 'Smooth, durable internal road networks providing effortless access throughout the estate.',
    iconName: 'route',
  },
  {
    id: 'lighting',
    number: '03',
    title: 'Street Lighting',
    description: 'Well-illuminated estate avenues supporting safe, comfortable movement after dusk.',
    iconName: 'lamp',
  },
  {
    id: 'electricity',
    number: '04',
    title: 'Steady Electricity',
    description: 'Dependable power infrastructure designed for uninterrupted everyday living.',
    iconName: 'zap',
  },
  {
    id: 'water',
    number: '05',
    title: 'Water Supply',
    description: 'Consistent residential water supply serving households across the development.',
    iconName: 'droplets',
  },
  {
    id: 'drainage',
    number: '06',
    title: 'Drainage System',
    description: 'Properly engineered drainage channels that keep streets clean and dry year-round.',
    iconName: 'waves',
  },
  {
    id: 'environment',
    number: '07',
    title: 'Serene Environment',
    description: 'A calm, well-planned residential atmosphere suited for peaceful family life.',
    iconName: 'trees',
  },
  {
    id: 'gated',
    number: '08',
    title: 'Gated Estate',
    description: 'Controlled entry and perimeter planning built for privacy and peace of mind.',
    iconName: 'gate',
  },
  {
    id: 'park',
    number: '09',
    title: 'Recreational Park',
    description: 'Dedicated green space for outdoor relaxation, leisure, and community gathering.',
    iconName: 'park',
  },
  {
    id: 'mall',
    number: '10',
    title: 'Shopping Mall',
    description: 'Convenient retail access inside the estate environment for daily essentials.',
    iconName: 'mall',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'twilight-facade',
    src: IMAGES.heroDuplex,
    title: 'Architectural Exterior at Dusk',
    caption: 'Illustrative architectural visualisation of a contemporary five-bedroom duplex with attached BQ and landscaped compound.',
    category: 'Exterior',
    aspect: 'wide',
  },
  {
    id: 'front-elevation',
    src: IMAGES.featuredExterior,
    title: 'Front Portico & Perimeter Design',
    caption: 'Illustrative daytime elevation highlighting recessed entrance detailing, balcony balustrades, and paved courtyard.',
    category: 'Exterior',
    aspect: 'standard',
  },
  {
    id: 'living-salon',
    src: IMAGES.livingRoom,
    title: 'Main Living Lounge Concept',
    caption: 'Illustrative interior concept showing a fully furnished open living area with natural light and warm finishes.',
    category: 'Interiors',
    aspect: 'standard',
  },
  {
    id: 'kitchen-dining',
    src: IMAGES.kitchenDining,
    title: 'Kitchen & Dining Interior Concept',
    caption: 'Illustrative fitted kitchen and dining layout featuring generous workspace and contemporary cabinetry.',
    category: 'Interiors',
    aspect: 'standard',
  },
  {
    id: 'master-bedroom',
    src: IMAGES.masterSuite,
    title: 'Primary Bedroom Suite Concept',
    caption: 'Illustrative furnished bedroom suite with private balcony access and serene natural lighting.',
    category: 'Interiors',
    aspect: 'standard',
  },
  {
    id: 'estate-avenue',
    src: IMAGES.gatedEstate,
    title: 'Gated Estate Roadway & Parklands',
    caption: 'Illustrative estate setting showcasing paved internal roads, street lighting, drainage channels, and green spaces.',
    category: 'Estate',
    aspect: 'wide',
  },
];
