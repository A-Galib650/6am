'use client';

import { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function Banner() {
  const [searchTerm, setSearchTerm] = useState('');

  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

 
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      performSearch();
    }
  };

  
  const performSearch = () => {
    alert(`Searching for: ${searchTerm}`);
    
  };

  return (
    <section
      className="relative w-full bg-[#cdebe2] bg-cover bg-no-repeat bg-center overflow-hidden px-4 h-70 py-20 dark:bg-[#0A2B25] dark:text-white"
      style={{
        backgroundImage: "url('/images/banner.webp')",
      }}
    >
      <div className="max-w-2xl mx-auto text-center z-10 relative ">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-2  dark:text-[#E8EAEC]">
          Fresh Item That Deserve To Eat
        </h1>
        <p className="text-gray-500 text-sm md:text-lg mb-6 dark:text-[#E8EAEC]">
          Get your groceries items delivered in less than an hour
        </p>

        <div className="relative">
          <Input
            type="text"
            placeholder="Search for grocery or store..."
            className="pl-5 pr-10 py-6 rounded-md text-sm md:text-base dark:bg-gray-900"
            value={searchTerm}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
          />
          <Search
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 dark:text-white cursor-pointer"
            onClick={performSearch}
            
          />
        </div>
      </div>
    </section>
  );
}
