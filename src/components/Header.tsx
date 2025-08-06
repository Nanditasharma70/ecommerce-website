'use client';

import { FaBars } from 'react-icons/fa';
import { IoIosArrowDown } from 'react-icons/io';
import { IoCartOutline } from 'react-icons/io5';


const Header = () => {
  return (
    <div className="w-full bg-black text-white">
      <div className="max-w-7xl mx-auto flex items-center gap-8 px-8 py-3 text-sm font-medium">
        {/* All Categories Button */}
        <div className="relative group">
          <div className="flex items-center bg-gray-100 text-black px-6 py-2 rounded-full cursor-pointer">
            <FaBars className="mr-2" />
            <span>All Categories</span>
            <IoIosArrowDown className="ml-2 text-gray-600" />
          </div>

          {/* Dropdown */}
          <div className="absolute left-0 mt-2 w-56 bg-white text-black rounded-lg shadow-lg hidden group-hover:block z-50">
            <ul className="py-2 text-sm">
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Satellite Wave GPS</li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Series 8</li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Zenshin</li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Promaster</li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Citizen L</li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Eco-Drive</li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Mechanical</li>
              <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Quartz</li>
            </ul>
          </div>
        </div>


        {/* Menu Items */}
        <nav className="flex gap-8 text-white">
          <a href="#" className="text-red-500 font-semibold hover:underline">
            About CITIZEN</a>
          <a href="#" className="hover:text-black hover:bg-orange-100 rounded-full py-1 px-4">Technology</a>
          <a href="#" className="hover:text-black hover:bg-orange-100 rounded-full py-1 px-4">News</a>
          <a href="#" className="hover:text-black hover:bg-orange-100 rounded-full py-1 px-4">
            Support</a>
          <a href="#" className="hover:text-black hover:bg-orange-100 rounded-full py-1 px-4">Store Location</a>
          <div className="flex items-center cursor-pointer hover:text-gray-300">
            More <IoIosArrowDown className="ml-1" />
          </div>
           {/* Cart */}
                  <div className="relative flex items-center cursor-pointer">
                    <IoCartOutline className="text-2xl text-red-500 " />
                    <span className="absolute -top-2 -right-2 bg-black text-green-500 text-[10px] rounded-full px-1">
                      0
                    </span>
                    <span className="ml-1 text-sm text-red-500 font-semibold hover:underline">Online Store</span>
                  </div>
        </nav>
      </div>
    </div>

  );
};

export default Header;
