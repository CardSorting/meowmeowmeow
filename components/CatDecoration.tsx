import React from 'react';

export const CatDecoration: React.FC = () => {
  return (
    <>
      {/* Cat Ear Left */}
      <div className="hidden md:block absolute -top-8 left-10 w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[50px] border-b-white transform -rotate-12 filter drop-shadow-md z-10"></div>
      <div className="hidden md:block absolute -top-4 left-14 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[30px] border-b-pink-200 transform -rotate-12 z-20"></div>

      {/* Cat Ear Right */}
      <div className="hidden md:block absolute -top-8 right-10 w-0 h-0 border-l-[30px] border-l-transparent border-r-[30px] border-r-transparent border-b-[50px] border-b-white transform rotate-12 filter drop-shadow-md z-10"></div>
      <div className="hidden md:block absolute -top-4 right-14 w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[30px] border-b-pink-200 transform rotate-12 z-20"></div>
    </>
  );
};
