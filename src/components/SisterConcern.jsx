import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function SisterConcern() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Background image moves slightly slower than the scroll for parallax effect
  const yPos = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={ref} className="relative h-[60vh] min-h-[500px] overflow-hidden flex items-center justify-center bg-[#0A2540]">
      {/* Parallax Background Image */}
      <motion.div 
        style={{ y: yPos }}
        className="absolute inset-[-20%] w-[140%] h-[140%] z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=1920&q=80" 
          alt="Premium Plywoods and Kitchens"
          className="w-full h-full object-cover opacity-80"
        />
        {/* Dark Navy Overlay for readability */}
        <div className="absolute inset-0 bg-[#0A2540]/60" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          className="flex flex-col items-center"
        >
          <span className="text-sm font-extrabold uppercase tracking-widest text-[#F97316] mb-4 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-md border border-white/20">
            Sister Concern
          </span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-6 drop-shadow-md">
            Premium Plywood & Solid Core Doors
          </h2>
          <p className="text-lg text-gray-200 max-w-2xl mb-10 leading-relaxed drop-shadow">
            Visit our sister concern, <strong className="text-white">Jai Sri Renuka Plywoods</strong>, for top-quality plywoods, veneers, laminates, and solid core doors designed to perfectly complement ArchiFrost Labs glass systems.
          </p>
          
          <motion.a
            href="https://www.jaisrirenukaplywoods.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative inline-flex items-center justify-center px-8 py-4 bg-[#F97316] text-white font-extrabold rounded-xl transition-all duration-300 overflow-hidden shadow-[0_8px_30px_rgb(249,115,22,0.3)] hover:shadow-[#F97316]/60"
          >
            <span className="relative z-10 flex items-center">
              Visit jaisrirenukaplywoods.com
              <ArrowUpRight className="h-5 w-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-[#EA580C] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out z-0" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
