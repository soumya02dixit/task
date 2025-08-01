'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { Event } from '@/types/event';
import { getEventsByTier } from '@/services/events';
import { useUserTier } from '@/utils/userTier';
import EventCard from '@/components/EventCard';
import { motion } from 'framer-motion';

export default function EventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isLoaded } = useUser();
  const { tier: userTier, upgradeTier } = useUserTier();

  useEffect(() => {
    const fetchEvents = () => {
      try {
        setIsLoading(true);
        const userEvents = getEventsByTier(userTier);
        setEvents(userEvents);
        setError(null);
      } catch (err) {
        console.error('Error fetching events:', err);
        setError('Failed to load events. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };

    if (isLoaded) {
      fetchEvents();
    }
  }, [isLoaded, userTier]);

  const handleUpgradeTier = async () => {
    try {
      setIsLoading(true);
      await upgradeTier();
      // The events will be updated automatically via the useEffect dependency on userTier
    } catch (err) {
      console.error('Error upgrading tier:', err);
      setError('Failed to upgrade tier. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg max-w-md w-full text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Something went wrong</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-full inline-flex items-center mb-6 shadow-lg">
            <span className="text-sm font-semibold">✨ Premium Events Experience</span>
          </div>
          
          <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 sm:text-6xl md:text-7xl">
            <span className="block">Exclusive Events</span>
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">For Every Tier</span>
          </h1>
          
          <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Discover amazing events tailored to your membership level. 
            <span className="block mt-2 text-indigo-600 dark:text-indigo-400 font-medium">Upgrade to unlock premium experiences! 🚀</span>
          </p>
          
          {/* User Tier Badge */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-200"></div>
              <span className={`relative px-6 py-3 rounded-lg text-sm font-bold ${
                userTier === 'Free' ? 'bg-white text-gray-800' :
                userTier === 'Silver' ? 'bg-gray-100 text-gray-900' :
                userTier === 'Gold' ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900' :
                'bg-gradient-to-r from-purple-500 to-indigo-600 text-white'
              }`}>
                🏆 Your Tier: {userTier}
              </span>
            </div>
            
            {userTier !== 'Platinum' && (
              <button
                onClick={handleUpgradeTier}
                disabled={isLoading}
                className="relative group inline-flex items-center px-6 py-3 text-sm font-bold text-white bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span className="relative flex items-center">
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Upgrading...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                      </svg>
                      Upgrade to {userTier === 'Free' ? 'Silver' : userTier === 'Silver' ? 'Gold' : 'Platinum'}
                    </>
                  )}
                </span>
                <span className="absolute -bottom-1 left-0 w-full h-1 bg-white/30 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Events Grid */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-pulse flex flex-col items-center">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full animate-bounce"></div>
              <p className="mt-4 text-gray-600 dark:text-gray-400 font-medium">Loading events...</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <EventCard 
                  event={event} 
                  userTier={userTier}
                  onUpgrade={handleUpgradeTier}
                />
              </motion.div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && events.length === 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 px-6 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-inner border border-gray-100 dark:border-gray-700"
          >
            <div className="bg-gradient-to-r from-pink-400 to-rose-400 text-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
              🎭
            </div>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">No events available</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">Check back later for upcoming events in your tier.</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full text-sm font-medium hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Refresh Events
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
