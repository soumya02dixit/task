export type Tier = 'Free' | 'Silver' | 'Gold' | 'Platinum';

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  image: string;
  tier: Tier;
  price: number;
  category: string;
  duration: string;
  isNew?: boolean;
  isFeatured?: boolean;
}

export const tierOrder: Record<Tier, number> = {
  'Free': 0,
  'Silver': 1,
  'Gold': 2,
  'Platinum': 3
};

export const tierColors: Record<Tier, string> = {
  'Free': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  'Silver': 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200',
  'Gold': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  'Platinum': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
};

export const tierGradients: Record<Tier, string> = {
  'Free': 'from-blue-500 to-cyan-400',
  'Silver': 'from-gray-300 to-gray-400',
  'Gold': 'from-yellow-400 to-amber-500',
  'Platinum': 'from-purple-500 to-indigo-600'
};
