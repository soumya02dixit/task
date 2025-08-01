import { Event } from '@/types/event';

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Summer Music Festival',
    description: 'Annual summer music festival featuring top artists and local talents. Enjoy a weekend of great music, food, and fun activities for the whole family.',
    date: '2025-08-15T19:00:00',
    tier: 'Free',
    price: 0,
    image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'music',
    location: 'Central Park',
    duration: '2 days'
  },
  {
    id: '2',
    title: 'Tech Conference 2025',
    description: 'Join industry leaders for a deep dive into the latest technological advancements and network with professionals from around the world.',
    date: '2025-09-05T09:00:00',
    tier: 'Silver',
    price: 99,
    image: 'https://images.pexels.com/photos/3182765/pexels-photo-3182765.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'conference',
    location: 'Convention Center',
    duration: '1 day'
  },
  {
    id: '3',
    title: 'Exclusive Gala Dinner',
    description: 'An elegant evening of fine dining and entertainment. Black tie event with special guest performers and speakers.',
    date: '2025-10-20T20:00:00',
    tier: 'Gold',
    price: 199,
    image: 'https://images.pexels.com/photos/1181359/pexels-photo-1181359.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'workshop',
    location: 'Grand Ballroom',
    duration: '4 hours'
  },
  {
    id: '4',
    title: 'VIP Backstage Experience',
    description: 'Exclusive backstage access to meet the artists, watch soundchecks, and enjoy premium seating at the concert.',
    date: '2025-11-10T18:30:00',
    tier: 'Platinum',
    price: 499,
    image: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'music',
    location: 'City Arena',
    duration: '5 hours'
  },
  {
    id: '5',
    title: 'Local Art Exhibition',
    description: 'Showcasing works from emerging local artists. Perfect for art enthusiasts and collectors.',
    date: '2025-08-25T10:00:00',
    tier: 'Free',
    price: 0,
    image: 'https://images.pexels.com/photos/265216/pexels-photo-265216.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'default',
    location: 'City Art Gallery',
    duration: '6 hours'
  },
  {
    id: '6',
    title: 'Business Networking Mixer',
    description: 'Connect with like-minded professionals and expand your business network in a relaxed environment.',
    date: '2025-09-12T18:00:00',
    tier: 'Silver',
    price: 49,
    image: 'https://images.pexels.com/photos/3184296/pexels-photo-3184296.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'conference',
    location: 'Downtown Club',
    duration: '3 hours'
  }
];

export const getEventsByTier = (userTier: string): Event[] => {
  const tierOrder = ['Free', 'Silver', 'Gold', 'Platinum'];
  const userTierIndex = tierOrder.indexOf(userTier);
  
  if (userTierIndex === -1) {
    return [];
  }
  
  const availableTiers = tierOrder.slice(0, userTierIndex + 1);
  return mockEvents.filter(event => availableTiers.includes(event.tier));
};
