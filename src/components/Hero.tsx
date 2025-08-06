'use client';

import Image from 'next/image';
import { FaShippingFast, FaUndoAlt, FaTags } from 'react-icons/fa';
import { MdLocalShipping } from 'react-icons/md';

const HeroSection = () => {
  return (
    <div className="w-full">
      {/* Top Banner Section */}
      <div className="flex bg-orange-400 w-[96%] flex-col md:flex-row items-center justify-center py-10 px-4 gap-6 mx-auto">
        {/* Left Product */}
        <div className="relative w-56 h-64 flex items-end justify-center transform hover:rotate-8 transition duration-500 ease-in-out">
          {/* Product Image */}
          <Image
            src="/images/product1.jpg"
            alt="Product 1"
            width={240}
            height={240}
            className="rounded-lg rotate-12"
          />



          {/* Top Left Price Tag with Rotate Animation */}
          <div className="absolute rotate-10 top-2 left-2 bg-white text-black text-xs px-3 py-2 font-bold rounded animate-rotateLeft">
            $5.57
          </div>

          {/* Top Right Discount Badge with Rotate Animation */}
          <div className="absolute rotate-10 top-4 -right-10 bg-white text-red-600 font-bold text-lg rounded-full px-3 py-5 animate-rotateRight">
            -67%
          </div>
        </div>


        {/* Center Content */}
        <div className="text-center mx-6">
          <h2 className="text-2xl font-bold text-black">Welcome deal</h2>
          <p className="text-sm text-gray-700 mt-1">New shopper special</p>
          <button className="mt-4 bg-black text-white px-6 py-2 text-sm rounded hover:opacity-90">
            Shop now
          </button>
        </div>

        {/* Right Products */}
        <div className="flex items-center">
          <div className="relative w-48 -mr-14  transform hover:rotate-8 transition duration-500 ease-in-out">
            <Image
              src="/images/product2.jpg"
              alt="Smart Watch"
              width={120}
              height={120}
              className="rounded-lg rotate-12"
            />
            <div className="absolute rotate-12 -top-2 left-1 bg-white text-black text-xs px-2 py-1 font-bold rounded">
              $3.66
            </div>
          </div>
          <div className="relative w-28  transform hover:rotate-8 transition duration-500 ease-in-out">
            <Image
              src="/images/product3.jpg"
              alt="Insoles"
              width={100}
              height={100}
              className="rounded-lg -rotate-12"
            />
            <div className="absolute -rotate-12 top-1 -left-2 bg-white text-black text-xs px-2 py-1 font-bold rounded">
              $1.54
            </div>
          </div>
        </div>


      </div>

      {/* Feature Section */}
      <div className="flex justify-center items-center text-xs sm:text-sm gap-6 py-4 bg-gray-100">
        <div className="flex items-center gap-2 text-red-800 font-semibold">
          <FaShippingFast /> Free shipping
        </div>
        <div className="flex items-center gap-2 text-red-800 font-semibold">
          <MdLocalShipping /> Fast delivery
        </div>
        <div className="flex items-center gap-2 text-red-800 font-semibold">
          <FaUndoAlt /> Free returns
        </div>
        <div className="flex items-center gap-2 text-red-800 font-semibold">
          <FaTags /> Price drop
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
