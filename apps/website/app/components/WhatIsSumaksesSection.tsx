"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function WhatIsSumaksesSection({ bodyA, bodyB }: { bodyA: string; bodyB: string }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex flex-col gap-4 text-sm text-gray-800 sm:text-base md:text-lg lg:text-lg">
      <h1 className="border-l-4 border-color1 pl-3 text-lg font-bold text-color1 sm:text-xl lg:text-3xl">
        What is i-SUMAKSES
      </h1>

      {/* Collapsed view on mobile */}
      <div className="block lg:hidden">
        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isExpanded ? 'max-h-none' : 'max-h-32 sm:max-h-40'}`}>
          <p className="mb-3">{bodyA}</p>
          {isExpanded && <p>{bodyB}</p>}
        </div>
        {!isExpanded && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent sm:h-20" />
        )}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 flex items-center gap-2 rounded-lg bg-color2/10 px-4 py-2.5 text-sm font-semibold justify-end text-color2 transition-colors hover:bg-color2/20 sm:text-base"
        >
          {isExpanded ? 'Read Less' : 'Read More'}
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>
      </div>

      {/* Full view on desktop */}
      <div className="hidden lg:block">
        <p className="mb-3">{bodyA}</p>
        <p>{bodyB}</p>
      </div>
    </div>
  );
}
