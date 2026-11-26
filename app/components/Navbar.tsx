'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="sticky top-0 left-0 right-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-neutral-200/80 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">
          {/* Logo and Brand */}
          <Link
            href="/"
            className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer group select-none min-w-0"
          >
            <div className="relative w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0 transition-transform duration-300 group-hover:scale-105 rounded-full overflow-hidden shadow-xs ring-1 ring-neutral-200">
              <Image
                src="/nm-logo.jpg"
                alt="N&M Phones Shop Logo"
                fill
                sizes="(max-width: 640px) 36px, 44px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col truncate">
              <span className="text-base sm:text-lg md:text-xl font-bold text-neutral-900 font-poppins tracking-tight leading-snug group-hover:text-orange-600 transition-colors truncate">
                N&M Phones Shop
              </span>
              <span className="text-[10px] text-neutral-500 font-medium tracking-wide uppercase hidden sm:block">
                Premium Phones & Gadgets
              </span>
            </div>
          </Link>

          {/* Cart Icon */}
          <div className="flex items-center">
            <Link
              href="/#products"
              aria-label="Shopping Cart"
              className="p-2 text-neutral-800 hover:text-[#F97316] transition-colors duration-200 cursor-pointer hover:scale-105 active:scale-95"
            >
              <svg
                className="w-6 h-6 sm:w-6.5 sm:h-6.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
