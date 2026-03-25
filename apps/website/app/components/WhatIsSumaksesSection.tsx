"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function WhatIsSumaksesSection({ text }: { text: string }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex flex-col gap-4 text-xs text-gray-800 sm:text-base md:text-lg lg:text-lg">
      <h1 className="border-l-4 border-color1 pl-3 text-lg font-bold text-color1 sm:text-xl lg:text-2xl">
        What is i-SUMAKSES
      </h1>

      <div className="relative">
        <div 
          className={`overflow-hidden transition-all duration-500 ease-in-out ${
            isExpanded ? 'max-h-[1000px]' : 'max-h-32 sm:max-h-40 lg:max-h-none'
          }`}
        >
          <p className="whitespace-pre-wrap text-xs sm:text-base">
            {text}
          </p>
        </div>
        
        {!isExpanded && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent sm:h-20 lg:hidden" />
        )}
      </div>

      <div className="flex justify-end lg:hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-2 flex items-center gap-2 rounded-lg bg-color2/10 px-4 py-2 text-sm font-semibold text-color2 transition-all hover:bg-color2/20 active:scale-95"
        >
          {isExpanded ? 'Read Less' : 'Read More'}
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
    </div>
  );
}
