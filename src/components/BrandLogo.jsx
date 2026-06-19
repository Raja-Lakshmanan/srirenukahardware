import { Award } from 'lucide-react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

export default function BrandLogo({ name, category }) {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), springConfig);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    mouseX.set((e.clientX - rect.left) / width);
    mouseY.set((e.clientY - rect.top) / height);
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
        whileHover={{ scale: 1.03, translateZ: 5 }}
        className="relative group flex flex-col items-center justify-center p-5 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-[0_8px_30px_rgb(31,41,55,0.06)] hover:border-[#F97316]/40 transition-colors duration-500 overflow-hidden cursor-default"
      >
        <div className="absolute inset-0 bg-[#F97316]/[0.005] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        
        {/* Orange border line reveal on hover */}
        <div className="absolute top-0 left-0 w-0 h-[2px] bg-[#F97316] group-hover:w-full transition-all duration-300" />
        
        {/* Brand Icon */}
        <div className="mb-2 text-[#F97316]/70 group-hover:text-[#F97316] group-hover:scale-110 transition-all duration-300">
          <Award className="h-5 w-5" />
        </div>

        {/* Brand Name */}
        <span className="text-base sm:text-lg font-bold tracking-wider uppercase text-center text-[#1F2937] group-hover:text-[#1F2937] transition-colors duration-300">
          {name}
        </span>
        
        {/* Category Tag */}
        {category && (
          <span className="mt-1.5 text-[9px] uppercase font-bold tracking-widest text-[#9CA3AF] group-hover:text-[#F97316] transition-colors duration-300">
            {category}
          </span>
        )}
      </motion.div>
    </div>
  );
}
