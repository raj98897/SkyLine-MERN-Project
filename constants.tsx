
import { Property, Testimonial } from './types';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Skyview Luxury Penthouse',
    type: 'Apartment',
    status: 'Buy',
    price: 45000000,
    location: 'Worli, Mumbai',
    city: 'Mumbai',
    bedrooms: 4,
    bathrooms: 4,
    area: 3200,
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    description: 'A breathtaking penthouse with panoramic views of the Arabian Sea.',
    featured: true,
    amenities: ['Pool', 'Gym', 'Sea View', 'Parking']
  },
  {
    id: '2',
    title: 'The Grand Villa',
    type: 'Villa',
    status: 'Buy',
    price: 85000000,
    location: 'Jubilee Hills, Hyderabad',
    city: 'Hyderabad',
    bedrooms: 6,
    bathrooms: 7,
    area: 6500,
    imageUrl: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800',
    description: 'Ultra-modern villa with private landscaped garden and infinity pool.',
    featured: true,
    amenities: ['Garden', 'Private Pool', 'Smart Home', 'Home Theatre']
  },
  {
    id: '3',
    title: 'TechHub Executive Office',
    type: 'Office',
    status: 'Rent',
    price: 250000,
    location: 'Whitefield, Bangalore',
    city: 'Bangalore',
    area: 4500,
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    description: 'Premium office space in the heart of the IT corridor.',
    featured: false,
    amenities: ['24/7 Power', 'High-speed Internet', 'Conference Room']
  },
  {
    id: '4',
    title: 'Heritage Bungalow',
    type: 'Bungalow',
    status: 'Buy',
    price: 120000000,
    location: 'Lutyens, Delhi',
    city: 'Delhi',
    bedrooms: 5,
    bathrooms: 5,
    area: 8000,
    imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&q=80&w=800',
    description: 'Exquisite heritage bungalow with classic colonial architecture.',
    featured: true,
    amenities: ['Antique Finish', 'Servant Quarters', 'Large Lawn']
  },
  {
    id: '5',
    title: 'Coastal Sands Apartment',
    type: 'Apartment',
    status: 'Rent',
    price: 75000,
    location: 'Besant Nagar, Chennai',
    city: 'Chennai',
    bedrooms: 3,
    bathrooms: 2,
    area: 1800,
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
    description: 'Airy apartment just a stone\'s throw away from Elliot\'s Beach.',
    featured: false,
    amenities: ['Beach Access', 'Security', 'Play Area']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rahul Sharma',
    role: 'CEO, TechVentures',
    content: 'Skyline helped me find the perfect office space in Bangalore. Their attention to detail is unmatched.',
    avatar: 'https://i.pravatar.cc/150?u=rahul'
  },
  {
    id: 't2',
    name: 'Ananya Iyer',
    role: 'Interior Designer',
    content: 'Found my dream villa through Skyline. The process was seamless and the team was extremely professional.',
    avatar: 'https://i.pravatar.cc/150?u=ananya'
  }
];

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumSignificantDigits: 3,
  }).format(amount);
};
