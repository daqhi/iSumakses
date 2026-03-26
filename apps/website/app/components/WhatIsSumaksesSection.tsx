"use client";

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function WhatIsSumaksesSection({ text }: { text: string }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex flex-col gap-6 text-gray-800 animate-in fade-in slide-in-from-right-10 duration-1000">
      <div className="flex items-center gap-3">
        <div className="h-8 w-1.5 rounded-full bg-color1 sm:h-10" />
        <h2 className="text-2xl font-black text-color1 sm:text-3xl lg:text-4xl">
          What is i-SUMAKSES
        </h2>
      </div>

      <div className="relative">
        <div 
          className={`overflow-hidden transition-all duration-700 ease-in-out ${
            isExpanded ? 'max-h-[2000px]' : 'max-h-[240px] sm:max-h-[320px] lg:max-h-none'
          }`}
        >
          <p className="whitespace-pre-wrap text-base sm:leading-tight text-gray-600 sm:text-lg md:text-xl">
            {text}
          </p>
        </div>
        
        {!isExpanded && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent lg:hidden" />
        )}
      </div>

      <div className="flex justify-start lg:hidden">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="group flex items-center gap-2 rounded-2xl bg-color1 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-color1/20 transition-all hover:scale-105 active:scale-95"
        >
          <span>{isExpanded ? 'Show Less' : 'Full Story'}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-500 ${isExpanded ? 'rotate-180' : ''}`}
          />
        </button>
      </div>
    </div>
  );
}
