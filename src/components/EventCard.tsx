'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { format, parseISO, isAfter, subDays } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { useUser } from '@clerk/nextjs';
import { FiClock, FiMapPin, FiArrowRight, FiLock, FiDollarSign, FiArrowUpRight } from 'react-icons/fi';
import { Event, Tier } from '@/types/event';

interface EventCardProps {
  event: Event;
  userTier?: Tier;
  onUpgrade?: () => void;
  onClick?: () => void;
}

// Color themes for different tiers
const tierColors = {
  Platinum: 'bg-gradient-to-r from-purple-600 to-pink-500',
  Gold: 'bg-gradient-to-r from-amber-500 to-yellow-400',
  Silver: 'bg-gradient-to-r from-gray-400 to-gray-300',
  Free: 'bg-gradient-to-r from-emerald-400 to-cyan-400',
};

// Text colors for different tiers
const tierTextColors = {
  Platinum: 'text-purple-600',
  Gold: 'text-amber-500',
  Silver: 'text-gray-600',
  Free: 'text-emerald-500',
};

// Format date to a readable format
const formatEventDate = (dateString: string) => {
  return format(parseISO(dateString), 'MMM d, yyyy');
};

export default function EventCard({ event, userTier = 'Free', onUpgrade = () => {} }: EventCardProps) {
  const { isLoaded, isSignedIn } = useUser();
  const [isHovered, setIsHovered] = useState(false);
  const eventDate = parseISO(event.date);
  const isNew = isAfter(eventDate, subDays(new Date(), 7));
  
  // Check if user can view this event based on their tier
  const canView = useMemo(() => {
    if (!isLoaded) return false;
    if (!isSignedIn) return false;
    
    const tierOrder = ['Free', 'Silver', 'Gold', 'Platinum'];
    const userTierIndex = tierOrder.indexOf(userTier);
    const eventTierIndex = tierOrder.indexOf(event.tier);
    
    return userTierIndex >= eventTierIndex;
  }, [isLoaded, isSignedIn, userTier, event.tier]);

  const handleCardClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canView) {
      onUpgrade();
    } else {
      // Handle event click (e.g., navigate to event details)
      console.log(`Viewing event: ${event.title}`);
    }
  };
  
  const handleUpgradeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onUpgrade();
  };

  return (
    <motion.div
      className="relative overflow-hidden rounded-2xl bg-black shadow-lg hover:shadow-2xl transition-all duration-300 border border-yellow-500 flex flex-col h-96 w-full"
      whileHover={{ y: -4 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Event Image */}
      <div className="relative h-44 w-full overflow-hidden">
        <Image
          src={event.image}
          alt={event.title}
          fill
          className="object-cover transition-transform duration-500"
          style={{
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
          }}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
        
        {/* Event Date Badge */}
        <div className="absolute top-4 left-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg p-2 text-center w-14 shadow-md">
          <div className="text-xl font-bold leading-none">{format(eventDate, 'd')}</div>
          <div className="text-xs opacity-80 uppercase">{format(eventDate, 'MMM')}</div>
        </div>
        
        {/* Tier Badge */}
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold text-white ${tierColors[event.tier]}`}>
          {event.tier}
        </div>
        
        {/* New Badge */}
        {isNew && (
          <div className="absolute top-4 right-4 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
            New
          </div>
        )}
      </div>
      
      {/* Event Content */}
      <div className="p-4 flex flex-col flex-grow bg-yellow-400 text-black overflow-hidden">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold line-clamp-2 leading-tight">{event.title}</h3>
          <div className="flex flex-col items-end">
            <div className="text-xl font-bold text-black">
              {event.price > 0 ? `$${event.price.toFixed(2)}` : 'FREE'}
            </div>
            {event.price > 0 && (
              <span className="text-xs text-gray-700 line-through">
                ${Math.round(event.price * 1.5)}
              </span>
            )}
          </div>
        </div>
        
        <p className="text-sm text-gray-800 mb-3 line-clamp-3 flex-grow">{event.description}</p>
        
        <div className="mt-auto pt-4 border-t border-black">
          <div className="space-y-2">
            <div className="flex items-center text-sm text-gray-800">
              <FiClock className="w-4 h-4 mr-2 text-black" />
              <span>{format(eventDate, 'MMM d, yyyy')} • {format(eventDate, 'h:mm a')}</span>
            </div>
            <div className="flex items-center text-sm text-gray-800">
              <FiMapPin className="w-4 h-4 mr-2 text-black" />
              <span className="truncate">{event.location}</span>
            </div>
          </div>
          
          {/* Event action button */}
          <div className="mt-4 pt-4 border-t border-black">
            <button 
              className={`w-full flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                !isSignedIn 
                  ? 'bg-black text-yellow-400 hover:bg-gray-900' 
                  : canView 
                    ? 'bg-black text-yellow-400 hover:bg-gray-900 shadow-md hover:shadow-lg'
                    : 'bg-black text-yellow-400 hover:bg-gray-900 shadow-md hover:shadow-lg'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                if (!isSignedIn || !canView) {
                  onUpgrade();
                } else {
                  handleCardClick(e);
                }
              }}
              disabled={!isLoaded}
              aria-label={!isSignedIn ? 'Sign in to view' : canView ? 'View event' : 'Upgrade to view'}
            >
              {!isSignedIn ? (
                <span className="flex items-center">
                  <FiLock className="w-4 h-4 mr-2" />
                  Sign In
                </span>
              ) : canView ? (
                <span className="flex items-center">
                  View Details <FiArrowUpRight className="ml-1.5 w-4 h-4" />
                </span>
              ) : (
                <span className="flex items-center">
                  <FiArrowUpRight className="w-4 h-4 mr-1.5" />
                  Upgrade to {event.tier}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Locked or Upgrade overlay */}
      <AnimatePresence>
        {!canView && (
          <motion.div 
            className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-hidden={canView}
          >
            <div className="text-center p-6 max-w-xs">
              <motion.div 
                className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-5 text-4xl shadow-lg"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {!isSignedIn ? '🔒' : '✨'}
              </motion.div>
              <motion.h4 
                className="text-xl font-bold text-white mb-2"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {!isSignedIn ? 'Sign In Required' : 'Upgrade Your Tier'}
              </motion.h4>
              <motion.p 
                className="text-gray-200 mb-5 text-sm"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {!isSignedIn 
                  ? 'Sign in to view this event' 
                  : `This event requires ${event.tier} tier or higher`}
              </motion.p>
              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <button
                  onClick={handleUpgradeClick}
                  className={`px-6 py-2.5 rounded-full font-medium text-sm ${
                    !isSignedIn 
                      ? 'bg-white text-gray-900 hover:bg-gray-100' 
                      : 'bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:shadow-lg hover:shadow-pink-500/30'}
                  } transition-all duration-200 flex items-center mx-auto`}
                  aria-label={!isSignedIn ? 'Sign in' : 'Upgrade tier'}
                >
                  {!isSignedIn ? 'Sign In' : 'Upgrade Now'}
                  <FiArrowRight className="ml-2" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
