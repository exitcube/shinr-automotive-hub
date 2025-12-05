import React from 'react';
import smileyIcon from '@/assets/smiley.png';
import thumbsUpIcon from '@/assets/thumbs-up.png';
import mapIcon from '@/assets/map.png';
import trophyIcon from '@/assets/success.png';
import celebratingIcon from '@/assets/people-celebrating.png';

const ShinrStory = () => {
  return (
    <section className="relative py-12 md:py-20 bg-white overflow-hidden">
      <div className=" px-4 sm:px-6 relative z-10">
        
        {/* Decorative Icons - Desktop */}
        <div className="hidden lg:block absolute left-0 top-16 w-28 xl:w-36 animate-bounce-slow">
          <img src={trophyIcon} alt="Achievement" className="w-full h-auto object-contain" />
        </div>
        <div className="hidden lg:block absolute right-6 top-4 w-28 xl:w-36 animate-pulse-slow">
          <img src={celebratingIcon} alt="Community" className="w-full h-auto object-contain" />
        </div>

        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16 relative">
          
           {/* Decorative Icons - Mobile */}
           <div className="lg:hidden absolute -left-4 top-48 w-12 opacity-90">
            <img src={trophyIcon} alt="Achievement" className="w-full h-auto object-contain" />
          </div>
          <div className="lg:hidden absolute -right-2 -top-12 w-12 opacity-90">
            <img src={celebratingIcon} alt="Community" className="w-full h-auto object-contain" />
          </div>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0F172A] mb-6 px-8 md:px-0 leading-tight">
            The Shinr Story <br className="md:hidden" />
            by the <span className="text-[#00A878]">Numbers</span>
          </h2>
          <p className="text-gray-600 text-sm md:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto px-2">
            Every number tells a story of growth, trust, and satisfied customers across India. From
            hundreds of partner car wash centers to thousands of happy car owners,
          </p>
        </div>

        {/* Stats Card */}
        <div className="bg-[#F8F9FA] rounded-[2rem] p-8 md:p-12 shadow-sm max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between divide-y md:divide-y-0 md:divide-x divide-gray-300">
            
            {/* Stat 1 */}
            <div className="flex flex-row items-center w-full md:w-1/3 py-6 md:py-0 px-4 justify-start md:justify-center gap-6">
              <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
                <img src={smileyIcon} alt="Smiles" className="w-full h-full object-contain" />
              </div>
              <div className="text-left">
                <h3 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-1">50k+</h3>
                <p className="text-gray-600 font-medium text-sm md:text-base">Smiles Delivered</p>
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-row items-center w-full md:w-1/3 py-6 md:py-0 px-4 justify-start md:justify-center gap-6">
              <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
                <img src={thumbsUpIcon} alt="Partnered Centers" className="w-full h-full object-contain" />
              </div>
              <div className="text-left">
                <h3 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-1">500</h3>
                <p className="text-gray-600 font-medium text-sm md:text-base">Partnered Centers</p>
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-row items-center w-full md:w-1/3 py-6 md:py-0 px-4 justify-start md:justify-center gap-6">
               <div className="w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
                <img src={mapIcon} alt="Cities Served" className="w-full h-full object-contain" />
              </div>
              <div className="text-left">
                <h3 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-1">24</h3>
                <p className="text-gray-600 font-medium text-sm md:text-base">Cities We Serve</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ShinrStory;

