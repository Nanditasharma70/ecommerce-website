"use client";

import Image from "next/image";

export default function TodayDeal() {
    return (
        <div className="bg-white  w-full">
            <div className="bg-[url('/images/2424x917-section3.avif')] bg-cover bg-center w-[94%] mx-auto min-h-[380px] flex items-center justify-center px-8 py-6">
                <div className="w-full max-w-7xl flex flex-col gap-6 text-white">
                    {/* Left and Right Content */}
                    <div className="flex flex-col md:flex-row justify-between items-start gap-10">
                        {/* Left */}
                        <div className="flex flex-col justify-between gap-4">
                            <div className="text-4xl font-semibold">
                                CITIZEN <span className="text-orange-500">Business</span>
                            </div>
                            <div className="flex flex-wrap gap-4 text-sm">
                                <span>🧾 Tax exemptions</span>
                                <span>💳 Express Payments</span>
                                <span>💰 Financial Support</span>
                            </div>
                            <button className="bg-white text-black px-6 py-2 rounded font-semibold w-max">
                                Shop now
                            </button>
                        </div>

                        {/* Right */}
                        <div className="grid grid-cols-2 gap-8 text-sm">
                            <div className="flex items-start gap-4">
                                {/* Vertical Gray Line */}
                                <div className="w-[4px] h-full bg-gray-300"></div>

                                {/* Content */}
                                <div className="flex flex-col items-start">
                                    <div className="text-2xl font-bold">5M+</div>
                                    <div>Factory direct supply</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                {/* Vertical Gray Line */}
                                <div className="w-[4px] h-full bg-gray-300"></div>
                                <div className="flex flex-col items-start">
                                    <div className="text-2xl font-bold">20M+</div>
                                    <div>Value dropshipping items</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                {/* Vertical Gray Line */}
                                <div className="w-[4px] h-full bg-gray-300"></div>
                                <div className="flex flex-col items-start">
                                    <div className="text-2xl font-bold">10</div>
                                    <div>Local warehouses worldwide</div>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                {/* Vertical Gray Line */}
                                <div className="w-[4px] h-full bg-gray-300"></div>
                                <div className="flex flex-col items-start">
                                    <div className="text-2xl font-bold">24H</div>
                                    <div>Personalized sourcing service</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product Cards Section */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 z-10 relative">
                        {/* Card 1 */}
                        <div className="bg-white rounded shadow p-2 text-center text-black">
                            <h2 className="font-bold text-lg my-2">Bulk Server Hub</h2>
                            <div className="grid grid-cols-2 gap-2">
                                <div className="bg-white shadow-xs pb-4 group overflow-hidden">
                                    <Image
                                        src="/images/watch-1.jpeg"
                                        alt="product"
                                        className="w-full transform transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="font-bold">
                                        $0.99 <span className="line-through text-gray-500 p-2">$2.70</span>
                                    </div>
                                </div>
                                <div className="bg-white shadow-xs pb-4 group overflow-hidden">
                                    <Image
                                        src="/images/watch-2.jpeg"
                                        alt="product"
                                        className="w-full transform transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="font-bold">
                                        $3.74 <span className="line-through text-gray-500 p-2">$10.74</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="bg-white rounded shadow p-2 text-center text-black">
                            <h2 className="font-bold text-lg my-2">Fast delivery</h2>
                            <div className="grid grid-cols-2 gap-2">
                                <div className="bg-white shadow-xs pb-4 group overflow-hidden">
                                    <Image
                                        src="/images/watch-4.jpeg"
                                        alt="product"
                                        className="w-full transform transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="font-bold">
                                        $0.99 <span className="line-through text-gray-500 p-2">$2.70</span>
                                        <div className="text-blue-600 text-xs">Ships in 2 days</div>
                                    </div>
                                </div>
                                <div className="bg-white shadow-xs pb-4 group overflow-hidden">
                                    <Image
                                        src="/images/watch-3.jpeg"
                                        alt="product"
                                        className="w-full transform transition-transform duration-300 group-hover:scale-105"
                                    />          <div className="font-bold">
                                        $3.74 <span className="line-through text-gray-500 p-2">$10.74</span>
                                        <div className="text-blue-600 text-xs">Ships in 2 days</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="bg-white rounded shadow p-2 text-center text-black">
                            <h2 className="font-bold text-lg my-2">Buy Again</h2>
                            <div className="grid grid-cols-2 gap-2">
                                <div className="bg-white shadow-xs pb-4 group overflow-hidden">
                                    <Image
                                        src="/images/watch-1.jpeg"
                                        alt="product"
                                        className="w-full transform transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="font-bold">
                                        $0.99 <span className="line-through text-gray-500 p-2">$2.70</span>
                                        <div className="text-blue-600 text-xs">Popular Picks</div>
                                    </div>
                                </div>
                                <div className="bg-white shadow-xs pb-4 group overflow-hidden">
                                    <Image
                                        src="/images/watch-2.jpeg"
                                        alt="product"
                                        className="w-full transform transition-transform duration-300 group-hover:scale-105"
                                    />          <div className="font-bold">
                                        $3.74 <span className="line-through text-gray-500 p-2">$10.74</span>
                                        <div className="text-blue-600 text-xs">Popular Picks</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



        </div>
    );
}
