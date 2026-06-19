import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from './ProductCard';
import { Cpu, DoorClosed, Grid, Move, ShowerHead, ChefHat, Search, SlidersHorizontal } from 'lucide-react';

const CATEGORIES_DATA = [
  {
    id: 1,
    title: 'Smart Biometric Locks',
    description: 'Bespoke security locks, face-recognition hardware, and bluetooth deadbolts designed for architectural styling and top safety.',
    items: ['Digital Pull Handles', 'Facial Recognition Latches', 'RFID Keypad Deadbolts'],
    finishes: ['Brushed Copper', 'Satin Chrome', 'Matt Black'],
    brands: ['Yale', 'Godrej', 'Faber', 'Ozone'],
    icon: Cpu,
    group: 'security'
  },
  {
    id: 2,
    title: 'Pivot & Glass Fittings',
    description: 'High structural components, heavy-duty floor springs, and frameless glass connector patches for office partitions and villas.',
    items: ['Hydraulic Patch Fittings', 'Architectural Connectors', 'Glass Hinge Assemblies'],
    finishes: ['Satin Stainless', 'Polished Chrome', 'Brushed Brass'],
    brands: ['Dorma', 'Hafele', 'Ozone', 'R-Rank'],
    icon: Grid,
    group: 'glass'
  },
  {
    id: 3,
    title: 'Entrance & Bedroom Doors',
    description: 'Heavy duty architectural door hardware. Superior materials designed for long-lasting security and premium style.',
    items: ['Solid Brass Hinges', 'Premium Pull Handles', 'Architectural Lever Sets'],
    finishes: ['Brass', 'Stainless Steel', 'Antique Copper', 'Rose Gold'],
    brands: ['Dorset', 'Ozone', 'Quba', 'Link'],
    icon: DoorClosed,
    group: 'fittings'
  },
  {
    id: 4,
    title: 'Sliding Systems & Partitioning',
    description: 'Soft-closing sliding door tracks, pocket-door frames, and luxury wardrobe organizers maximizing accessibility.',
    items: ['Synchronized Sliding Tracks', 'Soft-Close Wardrobe Runners', 'Pocket Door Hardware'],
    finishes: ['Satin Nickel', 'Rose Gold', 'Matt Black'],
    brands: ['Ebco', 'Sleek', 'Hettich'],
    icon: Move,
    group: 'fittings'
  },
  {
    id: 5,
    title: 'Shower Enclosures & Bath Fittings',
    description: 'Rust-free shower connector hinges, glass stabilizers, and designer bathroom organizers.',
    items: ['Glass-to-Glass Hinges', 'Shower Stabilizing Bars', 'Designer Towel Rails'],
    finishes: ['Chrome Plated', 'Antique Gold', 'Bronze Finish'],
    brands: ['Ebco', 'Sleek'],
    icon: ShowerHead,
    group: 'others'
  },
  {
    id: 6,
    title: 'High-End Kitchen Hardware',
    description: 'Authorized dealer of premium modular kitchen baskets, soft-close cargo pullouts, and heavy load drawer runners.',
    items: ['Soft-Close Wire Baskets', 'Corner Storage Carousel', 'Modular Cargo Pullouts'],
    finishes: ['Stainless Steel 304', 'Electroplated Wire', 'Wood & Acrylic Drawers'],
    brands: ['Olive', 'Ebco', 'Sleek', 'Hettich'],
    icon: ChefHat,
    group: 'kitchen'
  }
];

export default function Products({ onInquire }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filterTabs = [
    { id: 'all', name: 'All Products' },
    { id: 'security', name: 'Locks & Security' },
    { id: 'glass', name: 'Smart Glass' },
    { id: 'fittings', name: 'Fittings & Handles' },
    { id: 'kitchen', name: 'Kitchen Hardware' },
  ];

  // Filtering Logic
  const filteredProducts = CATEGORIES_DATA.filter((product) => {
    const matchesSearch = 
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.items.some(item => item.toLowerCase().includes(searchTerm.toLowerCase())) ||
      product.brands.some(brand => brand.toLowerCase().includes(searchTerm.toLowerCase()));
      
    let matchesTab = false;
    if (selectedCategory === 'all') {
      matchesTab = true;
    } else if (selectedCategory === 'security') {
      matchesTab = product.group === 'security';
    } else if (selectedCategory === 'glass') {
      matchesTab = product.group === 'glass';
    } else if (selectedCategory === 'fittings') {
      matchesTab = product.group === 'fittings' || product.group === 'others';
    } else if (selectedCategory === 'kitchen') {
      matchesTab = product.group === 'kitchen';
    }

    return matchesSearch && matchesTab;
  });

  // Framer Motion Staggered Grid Variants
  const gridVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const cardWrapperVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: 'spring', stiffness: 100, damping: 18 } 
    }
  };

  return (
    <section id="products" className="py-24 bg-transparent relative overflow-hidden">
      {/* Decorative Background blur orbs */}
      <div className="absolute top-1/4 left-0 w-85 h-85 bg-[#F97316]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-90 h-90 bg-gray-300/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#F97316] bg-[#FFF7ED] border border-[#FDBA74] px-4 py-1.5 rounded-full inline-block mb-3 shadow-sm">
            Product Showcase
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1F2937] tracking-tight mb-4">
            Bespoke Architectural Solutions
          </h2>
          <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
            Discover precision structural glass connectors, high-capacity slide hardware, and biometric locks engineered for luxury projects.
          </p>
        </motion.div>

        {/* Filters and Search Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="bg-[#FFFFFF]/90 backdrop-blur-md shadow-sm border border-gray-200/50 p-4 sm:p-6 rounded-3xl mb-12"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            
            {/* Filter Tabs with Sliding Highlight */}
            <div className="flex flex-wrap gap-2 order-2 md:order-1 relative">
              {filterTabs.map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`relative px-4 py-2.5 rounded-xl text-sm font-bold transition-colors duration-300 focus:outline-none cursor-pointer z-10 select-none flex items-center ${
                      isActive 
                        ? 'text-white' 
                        : 'text-[#4B5563] hover:text-[#1F2937] hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-product-tab"
                        className="absolute inset-0 bg-[#F97316] rounded-xl -z-10 shadow-md shadow-[#F97316]/15"
                        transition={{ type: 'spring', stiffness: 350, damping: 26 }}
                      />
                    )}
                    <span>{tab.name}</span>
                    {/* Dot inside active filter tab */}
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-white ml-1.5 shrink-0 inline-block shadow-sm" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:max-w-xs order-1 md:order-2">
              <input
                type="text"
                placeholder="Search products or brands..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#F3F4F6] border border-gray-200 text-[#1F2937] rounded-xl text-sm focus:outline-none focus:border-[#F97316] focus:ring-2 focus:ring-[#F97316]/10 focus:bg-white transition-all duration-300 shadow-inner"
              />
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-[#9CA3AF]" />
            </div>

          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="relative min-h-[400px] w-full">
          <motion.div 
            variants={gridVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 items-start relative w-full"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredProducts.map((product) => (
                <motion.div
                  layout
                  key={product.id}
                  variants={cardWrapperVariants}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  className="w-full"
                >
                  <ProductCard
                    id={product.id}
                    title={product.title}
                    description={product.description}
                    items={product.items}
                    finishes={product.finishes}
                    brands={product.brands}
                    icon={product.icon}
                    onInquire={onInquire}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          <AnimatePresence>
            {filteredProducts.length === 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="text-center py-20 bg-[#FFFFFF]/90 backdrop-blur-md shadow-sm border border-gray-200/50 rounded-3xl mt-6"
              >
                <SlidersHorizontal className="h-12 w-12 text-[#9CA3AF] mx-auto mb-4" />
                <h3 className="text-lg font-bold text-[#1F2937] mb-1">No products found</h3>
                <p className="text-sm text-[#6B7280]">Try adjusting your search terms or filter selection.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
