import { Product } from '@/types/quiz';
import ring1 from '@/assets/ring-1.jpg';
import ring2 from '@/assets/ring-2.jpg';
import bracelet1 from '@/assets/bracelet-1.jpg';
import necklace1 from '@/assets/necklace-1.jpg';
import earrings1 from '@/assets/earrings-1.jpg';

export const products: Product[] = [
  {
    id: '1',
    name: 'Eternal Solitaire Ring',
    price: 4250,
    image: ring1,
    metal: 'Rose Gold',
    style: 'Classic',
    gemstone: 'Diamond',
    matchReason: 'Perfect for your timeless engagement moment with brilliant cut diamond',
    matchScore: 98,
  },
  {
    id: '2',
    name: 'Royal Sapphire Halo Ring',
    price: 5800,
    image: ring2,
    metal: 'Rose Gold',
    style: 'Vintage',
    gemstone: 'Sapphire',
    matchReason: 'A vintage-inspired piece that matches your romantic style preference',
    matchScore: 95,
  },
  {
    id: '3',
    name: 'Diamond Tennis Bracelet',
    price: 3200,
    image: bracelet1,
    metal: 'Yellow Gold',
    style: 'Classic',
    gemstone: 'Diamond',
    matchReason: 'An elegant complement to your collection with stunning brilliance',
    matchScore: 92,
  },
  {
    id: '4',
    name: 'Floating Diamond Pendant',
    price: 2100,
    image: necklace1,
    metal: 'White Gold',
    style: 'Minimalist',
    gemstone: 'Diamond',
    matchReason: 'Clean and modern design perfect for everyday elegance',
    matchScore: 88,
  },
  {
    id: '5',
    name: 'Classic Diamond Studs',
    price: 1850,
    image: earrings1,
    metal: 'Platinum',
    style: 'Classic',
    gemstone: 'Diamond',
    matchReason: 'Versatile earrings that pair beautifully with any look',
    matchScore: 85,
  },
];
