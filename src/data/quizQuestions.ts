import { QuizQuestion } from '@/types/quiz';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'occasion',
    title: 'What brings you here today?',
    subtitle: 'Help us understand the special moment',
    options: [
      { value: 'engagement', label: 'Engagement', description: 'Ready to pop the question', icon: '💍' },
      { value: 'gift', label: 'Special Gift', description: 'For someone you love', icon: '🎁' },
      { value: 'self', label: 'Treat Myself', description: 'Because you deserve it', icon: '✨' },
      { value: 'anniversary', label: 'Anniversary', description: 'Celebrating your love', icon: '💕' },
      { value: 'wedding', label: 'Wedding', description: 'For the big day', icon: '👰' },
    ],
  },
  {
    id: 'style',
    title: 'What style speaks to you?',
    subtitle: 'Choose the aesthetic that resonates',
    options: [
      { value: 'classic', label: 'Classic', description: 'Timeless elegance', icon: '👑' },
      { value: 'modern', label: 'Modern', description: 'Clean and contemporary', icon: '◆' },
      { value: 'vintage', label: 'Vintage', description: 'Old-world charm', icon: '🌹' },
      { value: 'minimalist', label: 'Minimalist', description: 'Less is more', icon: '○' },
      { value: 'bold', label: 'Bold', description: 'Make a statement', icon: '⚡' },
    ],
  },
  {
    id: 'metal',
    title: 'Which metal do you prefer?',
    subtitle: 'Each metal tells a different story',
    options: [
      { value: 'yellow-gold', label: 'Yellow Gold', description: 'Warm & traditional', icon: '🌟' },
      { value: 'rose-gold', label: 'Rose Gold', description: 'Romantic & unique', icon: '🌸' },
      { value: 'white-gold', label: 'White Gold', description: 'Modern & versatile', icon: '❄️' },
      { value: 'platinum', label: 'Platinum', description: 'Rare & enduring', icon: '💎' },
    ],
  },
  {
    id: 'budget',
    title: 'What\'s your budget range?',
    subtitle: 'We\'ll find beautiful options at every price',
    options: [
      { value: 'under-1k', label: 'Under 100K', description: 'Elegant essentials' },
      { value: '1k-3k', label: '100K - 300K', description: 'Popular range' },
      { value: '3k-5k', label: '300K - 500K', description: 'Premium selection' },
      { value: '5k-10k', label: '500K - 1,000K', description: 'Luxury pieces' },
      { value: 'over-10k', label: 'Over 1,000K', description: 'Exceptional treasures' },
    ],
  },
  {
    id: 'gemstone',
    title: 'Any gemstone preference?',
    subtitle: 'Feel free to skip if you\'re unsure',
    options: [
      { value: 'diamond', label: 'Diamond', description: 'Forever brilliant', icon: '💎' },
      { value: 'sapphire', label: 'Sapphire', description: 'Royal blue beauty', icon: '💙' },
      { value: 'ruby', label: 'Ruby', description: 'Passionate red', icon: '❤️' },
      { value: 'emerald', label: 'Emerald', description: 'Lush green', icon: '💚' },
      { value: 'pearl', label: 'Pearl', description: 'Classic elegance', icon: '🤍' },
      { value: 'no-preference', label: 'Surprise Me', description: 'Open to all' },
    ],
    skippable: true,
  },
  {
    id: 'timeline',
    title: 'When do you need it?',
    subtitle: 'We\'ll ensure timely delivery',
    options: [
      { value: 'asap', label: 'As Soon as Possible', description: 'Rush order' },
      { value: '1-month', label: 'Within 1 Month', description: 'Standard timing' },
      { value: '3-months', label: '1-3 Months', description: 'Room to customize' },
      { value: '6-months', label: '3-6 Months', description: 'Planning ahead' },
      { value: 'no-rush', label: 'No Rush', description: 'Just browsing' },
    ],
  },
];
