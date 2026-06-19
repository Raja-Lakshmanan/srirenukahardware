import { ChevronRight, ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

export default function ProductCard({ id, title, description, items, finishes, brands, icon: Icon, onInquire }) {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 120, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-10, 10]), springConfig);

  const glowX = useSpring(useTransform(mouseX, [0, 1], ['-20%', '120%']), springConfig);
  const glowY = useSpring(useTransform(mouseY, [0, 1], ['-20%', '120%']), springConfig);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const relativeX = (e.clientX - rect.left) / width;
    const relativeY = (e.clientY - rect.top) / height;

    mouseX.set(relativeX);
    mouseY.set(relativeY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div className="perspective-1000 w-full h-full">
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.015, translateZ: 10 }}
        className="relative h-full flex flex-col rounded-3xl bg-[#FFFFFF]/90 backdrop-blur-md border border-gray-200/50 shadow-sm overflow-hidden group transition-all duration-500 hover:border-[#F97316]/40 hover:shadow-[0_8px_30px_rgb(31,41,55,0.1)]"
      >
        {/* Subtle Glare reflection (Orange sheen overlay) */}
        <motion.div
          style={{
            background: `radial-gradient(circle 240px at ${glowX} ${glowY}, rgba(249, 115, 22, 0.04), transparent)`,
          }}
          className="absolute inset-0 pointer-events-none z-10"
        />

        {/* Decorative Top orange accent border */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#F97316]/30 to-transparent group-hover:via-[#EA580C]/50 transition-colors duration-300" />

        <div className="p-8 flex flex-col flex-grow z-20" style={{ transform: 'translateZ(25px)' }}>
          
          {/* Header Section */}
          <div className="flex items-start justify-between mb-6">
            <div className="p-3.5 bg-[#F3F4F6] text-[#F97316] rounded-2xl border border-gray-200 group-hover:bg-[#F97316] group-hover:text-white group-hover:border-[#EA580C] transition-all duration-300 transform group-hover:rotate-6">
              {Icon && <Icon className="h-6 w-6 stroke-[2]" />}
            </div>
            <span className="text-xs font-extrabold text-[#F97316] bg-[#FFF7ED] border border-[#FDBA74]/50 px-3.5 py-1 rounded-full uppercase tracking-widest shadow-sm">
              Cat. 0{id}
            </span>
          </div>

          {/* Title & Description */}
          <h3 className="text-xl sm:text-2xl font-extrabold text-[#1F2937] mb-2 group-hover:text-[#F97316] transition-colors duration-300">
            {title}
          </h3>
          <p className="text-sm text-[#6B7280] mb-6 leading-relaxed">
            {description}
          </p>

          {/* Items List */}
          <div className="mb-6 flex-grow">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF] mb-3">
              Key Solutions
            </h4>
            <ul className="space-y-2.5">
              {items.map((item, index) => (
                <li key={index} className="flex items-start text-sm text-[#1F2937] font-medium">
                  <ChevronRight className="h-4 w-4 text-[#F97316] mr-2 mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Finishes Panel */}
          {finishes && finishes.length > 0 && (
            <div className="mb-6 pt-4 border-t border-gray-100">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF] mb-2.5">
                Available Finishes
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {finishes.map((finish, index) => (
                  <span 
                    key={index}
                    className="text-xs font-bold text-[#F97316] bg-[#FFF7ED] border border-[#FDBA74]/40 px-2.5 py-1 rounded-md"
                  >
                    {finish}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Brands Panel */}
          {brands && brands.length > 0 && (
            <div className="mb-8 pt-4 border-t border-gray-100">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#9CA3AF] mb-2.5">
                Dealer Brands
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {brands.map((brand, index) => (
                  <span 
                    key={index} 
                    className="text-xs font-bold text-[#4B5563] bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Action Button */}
          <motion.button
            onClick={() => onInquire(title)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-auto w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold transition-colors duration-300 cursor-pointer shadow-md shadow-[#F97316]/15 hover:shadow-[#F97316]/25"
          >
            <span>Get Quote & Info</span>
            <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </motion.button>

        </div>
      </motion.div>
    </div>
  );
}
