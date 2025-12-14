import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Import images
import donutImg from '@assets/generated_images/pink_frosted_donut_with_sprinkles.png';
import macaronImg from '@assets/generated_images/box_of_colorful_macarons.png';
import truffleImg from '@assets/generated_images/gourmet_chocolate_truffle.png';
import cupcakeImg from '@assets/generated_images/strawberry_cupcake_with_swirl_frosting.png';
import lemonTartImg from '@assets/generated_images/lemon_meringue_tart_with_toasted_peaks.png';
import eclairImg from '@assets/generated_images/classic_chocolate_eclair.png';
import lollipopImg from '@assets/generated_images/swirly_rainbow_lollipop.png';
import cheesecakeImg from '@assets/generated_images/new_york_cheesecake_slice.png';
import gummyBearImg from '@assets/generated_images/colorful_gummy_bear_mix.png';

export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  username: string;
  role: UserRole;
}

export interface Sweet {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  description: string;
  image: string;
}

interface SweetState {
  user: User | null;
  sweets: Sweet[];
  cart: { sweetId: string; quantity: number }[];
  
  // Auth Actions
  login: (username: string, role?: UserRole) => void;
  logout: () => void;
  
  // Sweet Actions
  addSweet: (sweet: Omit<Sweet, 'id'>) => void;
  updateSweet: (id: string, updates: Partial<Sweet>) => void;
  deleteSweet: (id: string) => void;
  purchaseSweet: (id: string) => void;
  restockSweet: (id: string, amount: number) => void;
  
  // Initialization
  resetStore: () => void;
}

const INITIAL_SWEETS: Sweet[] = [
  {
    id: '1',
    name: 'Strawberry Dream Cupcake',
    category: 'Cupcakes',
    price: 4.50,
    quantity: 12,
    description: 'Fluffy vanilla cake topped with fresh strawberry buttercream swirl.',
    image: cupcakeImg,
  },
  {
    id: '2',
    name: 'Galaxy Donut',
    category: 'Donuts',
    price: 3.00,
    quantity: 24,
    description: 'Classic yeast donut dipped in pink glaze and sprinkles.',
    image: donutImg,
  },
  {
    id: '3',
    name: 'Parisian Macarons (Box of 6)',
    category: 'Macarons',
    price: 15.00,
    quantity: 8,
    description: 'Assorted flavors including pistachio, raspberry, and lemon.',
    image: macaronImg,
  },
  {
    id: '4',
    name: 'Gold Leaf Truffle',
    category: 'Chocolates',
    price: 2.50,
    quantity: 50,
    description: 'Dark chocolate ganache rolled in cocoa and topped with edible gold.',
    image: truffleImg,
  },
  {
    id: '5',
    name: 'Zesty Lemon Tart',
    category: 'Tarts',
    price: 5.50,
    quantity: 10,
    description: 'Crisp pastry shell filled with tangy lemon curd and topped with toasted meringue.',
    image: lemonTartImg,
  },
  {
    id: '6',
    name: 'Classic Chocolate Éclair',
    category: 'Pastries',
    price: 4.00,
    quantity: 15,
    description: 'Choux pastry filled with vanilla pastry cream and topped with dark chocolate fondant.',
    image: eclairImg,
  },
  {
    id: '7',
    name: 'Rainbow Whirl Lollipop',
    category: 'Candy',
    price: 2.00,
    quantity: 100,
    description: 'Giant handmade swirly lollipop with mixed fruit flavors.',
    image: lollipopImg,
  },
  {
    id: '8',
    name: 'New York Berry Cheesecake',
    category: 'Cakes',
    price: 6.50,
    quantity: 8,
    description: 'Rich and creamy baked cheesecake topped with a fresh berry compote.',
    image: cheesecakeImg,
  },
  {
    id: '9',
    name: 'Gummy Bear Mix (200g)',
    category: 'Candy',
    price: 3.50,
    quantity: 30,
    description: 'A colorful mix of soft and chewy fruit-flavored gummy bears.',
    image: gummyBearImg,
  },
];

export const useSweetStore = create<SweetState>()(
  persist(
    (set, get) => ({
      user: null,
      sweets: INITIAL_SWEETS,
      cart: [],

      login: (username, role = 'user') => set({ 
        user: { id: 'user-1', username, role } 
      }),
      
      logout: () => set({ user: null }),

      addSweet: (sweet) => set((state) => ({
        sweets: [...state.sweets, { ...sweet, id: Math.random().toString(36).substr(2, 9) }]
      })),

      updateSweet: (id, updates) => set((state) => ({
        sweets: state.sweets.map((s) => s.id === id ? { ...s, ...updates } : s)
      })),

      deleteSweet: (id) => set((state) => ({
        sweets: state.sweets.filter((s) => s.id !== id)
      })),

      purchaseSweet: (id) => set((state) => {
        const sweetIndex = state.sweets.findIndex(s => s.id === id);
        if (sweetIndex === -1 || state.sweets[sweetIndex].quantity <= 0) return state;

        const newSweets = [...state.sweets];
        newSweets[sweetIndex].quantity -= 1;

        return { sweets: newSweets };
      }),

      restockSweet: (id, amount) => set((state) => {
        const sweetIndex = state.sweets.findIndex(s => s.id === id);
        if (sweetIndex === -1) return state;

        const newSweets = [...state.sweets];
        newSweets[sweetIndex].quantity += amount;

        return { sweets: newSweets };
      }),

      resetStore: () => set({ sweets: INITIAL_SWEETS, user: null, cart: [] })
    }),
    {
      name: 'sweet-shop-storage-v2', // Changed version to force update
    }
  )
);
