'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';

export type Tier = 'Free' | 'Silver' | 'Gold' | 'Platinum';

// This is a simplified version for client-side use
export const useUserTier = (): { tier: Tier; upgradeTier: () => Promise<Tier> } => {
  const { user } = useUser();
  
  // In a real app, you would get this from user's metadata
  const [tier, setTier] = useState<Tier>('Free');
  
  // Initialize tier from user metadata or use default
  useEffect(() => {
    if (user) {
      // Simulate getting tier from user metadata
      const tiers: Tier[] = ['Free', 'Silver', 'Gold', 'Platinum'];
      const randomTier = tiers[Math.floor(Math.random() * tiers.length)];
      setTier(randomTier);
    } else {
      setTier('Free');
    }
  }, [user]);

  const upgradeTier = async (): Promise<Tier> => {
    const tiers: Tier[] = ['Free', 'Silver', 'Gold', 'Platinum'];
    const currentIndex = tiers.indexOf(tier);
    const newTier = currentIndex < tiers.length - 1 ? tiers[currentIndex + 1] : 'Platinum';
    
    // In a real app, you would update the user's metadata in Clerk here
    // await user?.update({ metadata: { tier: newTier } });
    
    setTier(newTier);
    return newTier;
  };

  return { tier, upgradeTier };
};
