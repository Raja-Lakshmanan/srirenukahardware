import { useState } from 'react';
import { motion } from 'framer-motion';
import BrandLogo from './BrandLogo';
import { Shield } from 'lucide-react';

const LOCK_BRANDS = [
  'Bonus', 'Europa', 'Konark', 'Guide', 'Vinayak', 
  'Dorset', 'Link', 'KENT', 'Yale', 'Quba', 'Godrej'
];

const HARDWARE_BRANDS = [
  'Ebco', 'Sleek', 'Hettich', 'Faber', 'Dorma', 
  'Hafele', 'Ozone', 'R-Rank'
];

const ALL_BRANDS = [...LOCK_BRANDS, ...HARDWARE_BRANDS];

const BRANDS_LOGOS = [
  { name: 'Godrej', url: 'https://logo.clearbit.com/godrej.com' },
  { name: 'Yale', url: 'https://logo.clearbit.com/yalehome.com' },
  { name: 'Ebco', url: 'https://logo.clearbit.com/ebco.in' },
  { name: 'Hettich', url: 'https://logo.clearbit.com/hettich.com' },
  { name: 'Dorma', url: 'https://logo.clearbit.com/dormakaba.com' },
  { name: 'Sleek', url: 'https://logo.clearbit.com/sleekworkspaces.com' },
  { name: 'Europa', url: 'https://logo.clearbit.com/europalocks.com' },
  { name: 'Bonus', url: 'https://logo.clearbit.com/bonus.com' },
];

export default function Brands() {
  const [activeTab, setActiveTab] = useState('all');

  const getFilteredBrands = () => {
    if (activeTab === 'locks') {
      return LOCK_BRANDS.map(name => ({ name, category: 'Locks & Security' }));
    }
    if (activeTab === 'hardware') {
      return HARDWARE_BRANDS.map(name => ({ name, category: 'Hardware & Kitchen' }));
    }
    return [
      ...LOCK_BRANDS.map(name => ({ name, category: 'Locks & Security' })),
      ...HARDWARE_BRANDS.map(name => ({ name, category: 'Hardware & Kitchen' }))
    ];
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 95, damping: 15 } 
    }
  };

  return (
    <section id="brands" className="py-24 bg-transparent relative overflow-hidden">
      {/* Background radial gradient overlay */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gray-300/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F97316]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#F97316] bg-[#FFF7ED] border border-[#FDBA74] px-4 py-1.5 rounded-full inline-block mb-3 shadow-sm">
            Official Dealer
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1F2937] tracking-tight mb-4">
            Brands You Can Trust
          </h2>
          <p className="text-base sm:text-lg text-[#6B7280] leading-relaxed">
            We partner with industry-leading manufacturers to guarantee you get certified, highly durable, and original products for your dream home or project.
          </p>
        </motion.div>

        {/* Scrolling Marquee Slider */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="relative w-full overflow-hidden bg-[#FFFFFF]/90 backdrop-blur-md shadow-sm border border-gray-200/50 py-8 rounded-3xl mb-16"
        >
          <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="animate-marquee gap-12 items-center flex">
            {BRANDS_LOGOS.map((brand, index) => (
              <div 
                key={`m1-${index}`} 
                className="flex-shrink-0 w-32 sm:w-40 h-16 sm:h-20 flex items-center justify-center"
              >
                <img 
                  src={brand.url} 
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all duration-300"
                />
              </div>
            ))}
            {BRANDS_LOGOS.map((brand, index) => (
              <div 
                key={`m2-${index}`} 
                className="flex-shrink-0 w-32 sm:w-40 h-16 sm:h-20 flex items-center justify-center"
              >
                <img 
                  src={brand.url} 
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 hover:scale-110 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </motion.div>

        {/* Brand tabs / Grid */}
        <div className="flex justify-center space-x-2 mb-12 relative">
          {[
            { id: 'all', name: 'All Brands' },
            { id: 'locks', name: 'Locks & Security' },
            { id: 'hardware', name: 'Hardware & Kitchen' }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-colors duration-300 focus:outline-none cursor-pointer z-10 select-none ${
                  isActive
                    ? 'text-white'
                    : 'bg-white text-[#4B5563] border border-gray-200 hover:bg-gray-50 hover:text-[#1F2937] shadow-sm'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="active-brand-tab"
                    className="absolute inset-0 bg-[#F97316] rounded-xl -z-10 shadow-md shadow-[#F97316]/15"
                    transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                  />
                )}
                {tab.name}
              </button>
            );
          })}
        </div>

        {/* Brands Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
        >
          {getFilteredBrands().map((brand, index) => (
            <motion.div key={index} variants={itemVariants}>
              <BrandLogo name={brand.name} category={brand.category} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
