'use client';

import { useState, useEffect } from 'react';
import { Event, Tier } from '@/types/event';
import EventCard from '@/components/EventCard';
import { motion } from 'framer-motion';
import { useUser } from '@clerk/nextjs';

// Mock data - in a real app, this would come from an API
const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Exclusive Product Launch',
    description: 'Be the first to experience our revolutionary new product line with live demos and exclusive previews.',
    date: '2025-08-15T19:00:00',
    location: 'San Francisco, CA',
    price: 0,
    duration: '2 hours',
    tier: 'Free',
    category: 'Product',
    image: '/event1.jpg',
  },
  {
    id: '2',
    title: 'Tech Conference 2025',
    description: 'Join industry leaders for a day of innovation, networking, and cutting-edge technology discussions.',
    date: '2025-09-10T09:00:00',
    location: 'New York, NY',
    price: 299,
    duration: 'Full day',
    tier: 'Silver',
    category: 'Conference',
    image: '/event2.jpg',
  },
  {
    id: '3',
    title: 'VIP Gala Dinner',
    description: 'An exclusive evening of fine dining and networking with top executives and industry pioneers.',
    date: '2025-09-25T20:00:00',
    location: 'Los Angeles, CA',
    price: 499,
    duration: '4 hours',
    tier: 'Gold',
    category: 'Gala',
    image: '/event3.jpg',
  },
  {
    id: '4',
    title: 'Platinum Masterclass',
    description: 'An intensive workshop with hands-on training and personalized coaching from industry experts.',
    date: '2025-10-05T10:00:00',
    location: 'Chicago, IL',
    price: 999,
    duration: '2 days',
    tier: 'Platinum',
    category: 'Workshop',
    image: '/event4.jpg',
  },
];

export default function EventsPage() {
  // Set black background for the whole page
  return (
    <div className="min-h-screen w-full bg-black">
      <EventsContent />
    </div>
  );
}

function EventsContent() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTier, setSelectedTier] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { user, isLoaded: isUserLoaded } = useUser();

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      setEvents(mockEvents);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const tiers = ['All', 'Free', 'Silver', 'Gold', 'Platinum'];
  const userTier = (user?.publicMetadata?.tier as Tier) || 'Free';

  const filteredEvents = events.filter(event => {
    const matchesTier = selectedTier === 'All' || event.tier === selectedTier;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTier && matchesSearch;
  });

  const handleUpgrade = () => {
    // In a real app, this would redirect to the upgrade page
    console.log('Redirect to upgrade page');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="animate-pulse h-10 w-1/3 bg-gray-200 dark:bg-gray-700 rounded-lg mx-auto mb-8"></div>
            <div className="animate-pulse h-6 w-1/2 bg-gray-200 dark:bg-gray-700 rounded-lg mx-auto mb-12"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden h-full">
                <div className="h-60 bg-gray-200 dark:bg-gray-700 animate-pulse"></div>
                <div className="p-6">
                  <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-4"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-100 dark:bg-gray-700 rounded w-full"></div>
                    <div className="h-4 bg-gray-100 dark:bg-gray-700 rounded w-5/6"></div>
                    <div className="h-4 bg-gray-100 dark:bg-gray-700 rounded w-2/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white sm:text-5xl md:text-6xl mb-4">
            Discover <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Amazing Events</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Find and join exciting events tailored just for you. From free workshops to exclusive VIP experiences.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-6">
            {/* Search Bar */}
            <div className="relative w-full md:w-1/3">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Tier Filter */}
            <div className="flex flex-wrap gap-2 justify-center w-full md:w-auto">
              {tiers.map((tier) => (
                <button
                  key={tier}
                  onClick={() => setSelectedTier(tier)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedTier === tier
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Events Grid */}
        {filteredEvents.length > 0 ? (
          <motion.div 
            className="flex overflow-x-auto pb-4 -mx-4 px-4 gap-6 scrollbar-hide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className="flex-shrink-0 w-80"
              >
                <EventCard 
                  event={event} 
                  userTier={userTier} 
                  onUpgrade={handleUpgrade} 
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mx-auto h-24 w-24 text-gray-400 mb-4">
              <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No events found</h3>
            <p className="text-gray-500 dark:text-gray-400">
              {searchQuery 
                ? 'Try adjusting your search or filter to find what you\'re looking for.'
                : 'There are currently no events available in this category.'}
            </p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Clear search
              </button>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
