import React from 'react';
import { Calendar } from 'lucide-react';

const Logo = ({ size = 'md', lightText = false, className = '' }) => {
  const boxSize = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const iconSize = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';
  const textSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-3xl' : 'text-2xl';

  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      <div className={`${boxSize} rounded-xl bg-[#0B1F3A] flex items-center justify-center text-[#C6A664] shadow-md group-hover:scale-105 transition-transform duration-200 shrink-0 border border-[#C6A664]/30`}>
        <Calendar className={iconSize} />
      </div>
      <div className="flex flex-col leading-none">
        <span className={`font-serif-heading ${textSize} font-bold tracking-tight ${lightText ? 'text-white' : 'text-[#0B1F3A]'}`}>
          E<span className="text-[#C6A664]">manager</span>
        </span>
        <span className={`text-[10px] uppercase tracking-widest font-semibold mt-0.5 ${lightText ? 'text-[#A9B0BE]' : 'text-[#5B6478]'}`}>
          Event Management
        </span>
      </div>
    </div>
  );
};

export default Logo;
