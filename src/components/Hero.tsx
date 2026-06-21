import React from 'react';

interface HeroProps {
  version: 'v1-broken' | 'v2-fixed';
}

const Hero: React.FC<HeroProps> = ({ version }) => {
  const heroImageSrc = version === 'v1-broken'
    ? "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2" // Large PNG-like URL
    : "https://images.pexels.com/photos/1103970/pexels-photo-1103970.jpeg?auto=compress&cs=tinysrgb&w=1200&h=675&dpr=2&fm=webp"; // Optimized WebP-like URL

  return (
    <section className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden rounded-3xl shadow-2xl mb-12">
      <img
        src={heroImageSrc}
        alt="Abstract tech background"
        className="absolute inset-0 w-full h-full object-cover object-center"
        {...(version === 'v1-broken'
          ? { loading: 'lazy' } // Anti-pattern: lazy loading above the fold, no width/height
          : {
              width: 1200, // Fix: explicit width
              height: 675, // Fix: explicit height
              fetchpriority: 'high', // Fix: high priority for LCP
              decoding: 'async', // Fix: async decoding
            })}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8 md:p-16">
        <div className="max-w-3xl text-white">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4 drop-shadow-lg">
            Unveiling Tomorrow's Headlines, Today.
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-6 drop-shadow-md">
            Dive deep into the stories shaping our future, from cutting-edge tech to global insights.
          </p>
          <button className="px-8 py-3 bg-[#9E7FFF] text-white font-semibold rounded-full shadow-lg hover:bg-[#8a6ce0] transition-all duration-300 ease-in-out transform hover:scale-105">
            Explore Latest News
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
