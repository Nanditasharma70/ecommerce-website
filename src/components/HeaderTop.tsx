'use client';

import { FiUser } from 'react-icons/fi';
import { FaSearch } from 'react-icons/fa';
import { BsQrCodeScan } from 'react-icons/bs';
import Image from 'next/image';

const HeaderTop = () => {
  return (
    <div className="w-full flex justify-between items-center px-4 py-2 border-b bg-white">
      {/* Logo */}
      <div className="flex items-center gap-1 text-2xl font-bold text-black">
        <span className="text-orange-500">CITI</span>ZEN
      </div>

      {/* Search bar */}
      <div className="flex items-center flex-1 max-w-2xl mx-6">
        <input
          type="text"
          placeholder="labubu real"
          className="w-full px-4 py-2 border border-gray-300 rounded-l-full text-sm focus:outline-none"
        />
        <button className="bg-black text-white px-4 py-[10px] rounded-r-full border border-black">
          <FaSearch />
        </button>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6 text-sm">
        {/* App Download */}
        <div className="flex items-center gap-1 text-gray-700 hover:text-black cursor-pointer">
          <BsQrCodeScan className="text-lg" />
          <div className="flex flex-col leading-tight">
            <span>Download the</span>
            <span className="font-semibold">CITIZEN app</span>
          </div>
        </div>

        {/* Language / Currency */}
        <div className="flex items-center gap-1 cursor-pointer">
          <Image src="/us.svg" alt="flag" width={18} height={18} />
          <span>Other/EN/</span>
          <span className="font-bold">USD ▼</span>
        </div>

        {/* Sign in */}
        <div className="flex items-center gap-1 text-gray-700 hover:text-black cursor-pointer">
          <FiUser className="text-lg" />
          <div className="leading-tight">
            <span>Welcome</span>
            <div className="font-semibold">Sign in / Register</div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HeaderTop;
