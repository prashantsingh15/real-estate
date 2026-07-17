export interface Residence {
  id: string;
  name: string;
  type: string;
  size: string;
  orientation: string;
  image: string;
}

export const residences: Residence[] = [
  {
    id: 'r01',
    name: 'The Meridian',
    type: 'Penthouse Collection',
    size: '612 m²',
    orientation: 'South-facing, private roof garden',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'r02',
    name: 'The Atrium',
    type: 'Garden Residence',
    size: '340 m²',
    orientation: 'Courtyard-facing, double height living',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'r03',
    name: 'The Belvedere',
    type: 'Sky Residence',
    size: '410 m²',
    orientation: 'North-east corner, floor-to-ceiling glass',
    image:
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'r04',
    name: 'The Cloister',
    type: 'Duplex Residence',
    size: '498 m²',
    orientation: 'West-facing, private plunge pool',
    image:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1600&auto=format&fit=crop',
  },
];

export interface Villa {
  id: string;
  name: string;
  description: string;
  image: string;
}

export const villas: Villa[] = [
  {
    id: 'v01',
    name: 'Villa Aurelia I',
    description: 'A single storey resolved entirely in board-formed concrete and reclaimed teak.',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'v02',
    name: 'Villa Aurelia II',
    description: 'Courtyard house organised around a still reflecting pool and a single olive tree.',
    image:
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'v03',
    name: 'Villa Aurelia III',
    description: 'Cantilevered over the ravine, glass on three sides, silence on the fourth.',
    image:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'v04',
    name: 'Villa Aurelia IV',
    description: 'A composition of stone volumes stepping down toward the water.',
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop',
  },
  {
    id: 'v05',
    name: 'Villa Aurelia V',
    description: 'The largest of the five, wrapped in a single unbroken bronze screen.',
    image:
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1600&auto=format&fit=crop',
  },
];

export interface Amenity {
  id: string;
  title: string;
  description: string;
}

export const amenities: Amenity[] = [
  {
    id: 'a01',
    title: 'The Bath House',
    description: 'A subterranean thermal suite carved from a single volume of Roman travertine.',
  },
  {
    id: 'a02',
    title: 'Private Cellar',
    description: 'Temperature-held storage for up to 400 bottles, accessed by residents only.',
  },
  {
    id: 'a03',
    title: 'The Editing Room',
    description: 'A screening room finished in raw silk, seating fourteen in complete dark.',
  },
  {
    id: 'a04',
    title: 'Rooftop Orchard',
    description: 'Forty-two fruiting trees tended year-round by a resident horticulturist.',
  },
  {
    id: 'a05',
    title: 'Concierge, Always',
    description: 'A dedicated house team reachable at any hour, for anything at all.',
  },
  {
    id: 'a06',
    title: 'Arrival Court',
    description: 'Underground arrival with direct lift access to every residence.',
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 't01',
    quote:
      'We viewed fourteen addresses before Aurelia. Every one after it felt like a compromise.',
    name: 'A. Whitfield',
    role: 'Resident, The Meridian',
  },
  {
    id: 't02',
    quote: 'The light in the atrium changes the whole day. I have never once closed the blinds.',
    name: 'S. Okonkwo',
    role: 'Resident, The Atrium',
  },
  {
    id: 't03',
    quote: 'It does not announce itself from the street. That was, in the end, the entire point.',
    name: 'M. Laurent',
    role: 'Resident, Villa Aurelia III',
  },
  {
    id: 't04',
    quote: 'Our architect asked to tour it twice before he would believe the joinery was real.',
    name: 'R. Desai',
    role: 'Resident, The Belvedere',
  },
];

export interface Stat {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { id: 's01', value: 11, suffix: '', label: 'Private residences, no two alike' },
  { id: 's02', value: 6, suffix: ' yrs', label: 'From first sketch to first key' },
  { id: 's03', value: 94, suffix: '%', label: 'Sold by private invitation alone' },
  { id: 's04', value: 400, suffix: '+', label: 'Bottles held in the private cellar' },
];
