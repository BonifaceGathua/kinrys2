import { Truck, HardHat, Award, CheckCircle2 } from 'lucide-react';
import React from 'react';

export interface Product {
  name: string;
  category: string;
  price: string;
  image: string;
  description?: string;
}

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const PRODUCTS: Product[] = [
  // Boards
  { name: 'Gypsum Board (9mm Standard)', category: 'Boards', price: 'Ksh 950', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400' },
  { name: 'Gypsum Board (12mm Standard)', category: 'Boards', price: 'Ksh 1,200', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400' },
  { name: 'Moisture Resistant Board (9mm)', category: 'Boards', price: 'Ksh 1,450', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400' },
  { name: 'Fire Rated Gypsum Board (12mm)', category: 'Boards', price: 'Ksh 1,850', image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=400' },
  
  // Metal Systems
  { name: 'Metal Studs (75mm x 3m)', category: 'Metal Systems', price: 'Ksh 450', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400' },
  { name: 'Metal Studs (50mm x 3m)', category: 'Metal Systems', price: 'Ksh 400', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400' },
  { name: 'U-Track (75mm)', category: 'Metal Systems', price: 'Ksh 420', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400' },
  { name: 'Furring Channel', category: 'Metal Systems', price: 'Ksh 380', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400' },
  { name: 'Main Channel', category: 'Metal Systems', price: 'Ksh 450', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400' },
  { name: 'Wall Angle', category: 'Metal Systems', price: 'Ksh 250', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=400' },

  // Tiles
  { name: 'PVC Ceiling Tiles (600x600)', category: 'Tiles', price: 'Ksh 1,500/box', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400' },
  { name: 'Gypsum Vinyl Tiles', category: 'Tiles', price: 'Ksh 1,800/box', image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=400' },

  // Decorative
  { name: 'Decorative Cornice (C-01)', category: 'Decorative', price: 'Ksh 250/pc', image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=400' },
  { name: 'Ceiling Medallion (Large)', category: 'Decorative', price: 'Ksh 1,200/pc', image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=400' },
  { name: 'Wall Beading', category: 'Decorative', price: 'Ksh 150/pc', image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=400' },
  { name: 'Corner Flower', category: 'Decorative', price: 'Ksh 350/set', image: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80&w=400' },

  // Materials
  { name: 'Wall Skimming Filler (25kg)', category: 'Materials', price: 'Ksh 1,800/bag', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400' },
  { name: 'Plaster of Paris (POP) 25kg', category: 'Materials', price: 'Ksh 1,400/bag', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400' },
  { name: 'Tile Adhesive (Standard)', category: 'Materials', price: 'Ksh 850/bag', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400' },
  { name: 'Waterproof Cement', category: 'Materials', price: 'Ksh 2,200/bag', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400' },
  { name: 'Wall Master (Textured Paint)', category: 'Materials', price: 'Ksh 3,500/bucket', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400' },
  { name: 'Nyati Mortar Mixed Cement', category: 'Materials', price: 'Ksh 1,100/bag', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400' },

  // Accessories
  { name: 'Gypsum Screws (1 inch)', category: 'Accessories', price: 'Ksh 800/pkt', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400' },
  { name: 'Fiber Tape (90m)', category: 'Accessories', price: 'Ksh 450/roll', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400' },
  { name: 'Corner Tape (Metal)', category: 'Accessories', price: 'Ksh 1,200/roll', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400' },
  { name: 'Joint Compound (5kg)', category: 'Accessories', price: 'Ksh 650/tub', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=400' },
];

export const SERVICES: Service[] = [
  { 
    title: 'Gypsum Material Supply', 
    description: 'Leading supplier of high-quality gypsum boards, metal studs, and drywall systems across Kenya.',
    icon: <Truck className="w-8 h-8" />
  },
  { 
    title: 'Professional Installation', 
    description: 'Expert fixing of gypsum ceilings, dry lining systems, and dropped ceilings for modern interiors.',
    icon: <HardHat className="w-8 h-8" />
  },
  { 
    title: 'Custom Interior Decor', 
    description: 'Bespoke decorative solutions including cornices, medallions, and wall master applications.',
    icon: <Award className="w-8 h-8" />
  },
  { 
    title: 'Technical Consultation', 
    description: 'Supporting contractors and homeowners with reliable ceiling solutions and material estimates.',
    icon: <CheckCircle2 className="w-8 h-8" />
  },
];
