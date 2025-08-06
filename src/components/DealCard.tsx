'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// ✅ Types
type Product = {
  title: string;
  image: string;
  price: string;
  oldPrice: string;
  discount?: string;
  tag?: string;
  savings?: string;
};

type Deal = {
  title: string;
  badge: string;
  badgeColor: string;
  products: Product[];
};

// ✅ Sample Data
const deals: Deal[] = [
  {
    title: 'Dollar Express',
    badge: '3 from $0.99',
    badgeColor: 'bg-green-100 text-green-700',
    products: [
      {
        title: 'Dodge Challenger Hellcat Toy Car for ...',
        image: '/images/watch-1.jpeg',
        price: '$10.33',
        oldPrice: '$28.82',
        tag: 'New shoppers only',
      },
      {
        title: '4/6/8pcs Moisturizing Lip...',
        image: '/images/watch-2.jpeg',
        price: '$1.33',
        oldPrice: '$4.63',
        tag: 'New shoppers only',
      },
       {
        title: 'Dodge Challenger Hellcat Toy Car for ...',
        image: '/images/watch-1.jpeg',
        price: '$10.33',
        oldPrice: '$28.82',
        tag: 'New shoppers only',
      },
      {
        title: '4/6/8pcs Moisturizing Lip...',
        image: '/images/watch-2.jpeg',
        price: '$1.33',
        oldPrice: '$4.63',
        tag: 'New shoppers only',
      },
    ],
  },
  {
    title: 'SuperDeals',
    badge: 'Ends in: 13:11:02',
    badgeColor: 'text-red-600',
    products: [
      {
        title: '2025 2000X25 HD Monocular...',
        image: '/images/watch-3.jpeg',
        price: '$0.99',
        oldPrice: '$6.74',
        discount: '-85%',
      },
      {
        title: 'Industrial Endoscope Camera 8mm...',
        image: '/images/watch-4.jpeg',
        price: '$25.37',
        oldPrice: '$52.85',
        discount: '-52%',
      },
      {
        title: '2025 2000X25 HD Monocular...',
        image: '/images/watch-3.jpeg',
        price: '$0.99',
        oldPrice: '$6.74',
        discount: '-85%',
      },
      {
        title: 'Industrial Endoscope Camera 8mm...',
        image: '/images/watch-4.jpeg',
        price: '$25.37',
        oldPrice: '$52.85',
        discount: '-52%',
      },
    ],
  },
  {
    title: 'Big Save',
    badge: '500+ Brands',
    badgeColor: 'text-red-600',
    products: [
      {
        title: 'ADDIESDIVE Stainless Steel Wat...',
        image: '/images/watch-5.jpeg',
        price: '$42.81',
        oldPrice: '$89.19',
        savings: '$46.38',
      },
      {
        title: 'NYXI Wizard Wireless Joy-pad fo...',
        image: '/images/watch-6.jpeg',
        price: '$66.34',
        oldPrice: '$138.22',
        savings: '$71.88',
      },
      {
        title: 'ADDIESDIVE Stainless Steel Wat...',
        image: '/images/watch-5.jpeg',
        price: '$42.81',
        oldPrice: '$89.19',
        savings: '$46.38',
      },
      {
        title: 'NYXI Wizard Wireless Joy-pad fo...',
        image: '/images/watch-6.jpeg',
        price: '$66.34',
        oldPrice: '$138.22',
        savings: '$71.88',
      },
    ],
  },
];

// ✅ Single DealCard Component
const DealCard = ({ deal }: { deal: Deal }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === 'left' ? -200 : 200,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="bg-white rounded-lg p-4 shadow group relative overflow-hidden">
      <h3 className="text-xl font-semibold text-center text-gray-800">{deal.title}</h3>

      <p className={`text-sm mt-1 text-center font-medium ${deal.badgeColor}`}>
        {deal.badge}
      </p>

      {/* Arrows */}
      <button
        onClick={() => scroll('left')}
        className="absolute top-1/2 -translate-y-1/2 left-2 z-10 bg-white p-2 rounded-full shadow hidden group-hover:block"
      >
        <FaChevronLeft />
      </button>
      <button
        onClick={() => scroll('right')}
        className="absolute top-1/2 -translate-y-1/2 right-2 z-10 bg-white p-2 rounded-full shadow hidden group-hover:block"
      >
        <FaChevronRight />
      </button>

      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-4 mt-4 pb-2 scroll-smooth scrollbar-hide"
      >
        {deal.products.map((product, idx) => (
          <div key={idx} className="min-w-[140px] flex-shrink-0">
            <div className="w-full h-32 relative rounded overflow-hidden bg-gray-100">
              <Image
                src={product.image}
                alt={product.title}
                fill
                className="object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150';
                }}
              />
            </div>
            <p className="text-sm mt-2">{product.title}</p>
            <p className="text-red-600 font-semibold">
              {product.price}{' '}
              <span className="text-gray-400 line-through text-sm">
                {product.oldPrice}
              </span>
            </p>

            {product.discount && (
              <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded">
                {product.discount}
              </span>
            )}
            {product.tag && (
              <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded block mt-1">
                {product.tag}
              </span>
            )}
            {product.savings && (
              <p className="text-sm text-red-600">You save {product.savings}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// ✅ Final Exported Page Component
export default function TodayDeal() {
  return (
    <div className="py-10 px-6">
      <h2 className="text-3xl font-bold mb-8 text-center">Today&apos;s deals</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {deals.map((deal, index) => (
          <DealCard key={index} deal={deal} />
        ))}
      </div>
    </div>
  );
}
