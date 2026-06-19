import { motion } from 'framer-motion';

const images = [
  "https://images.unsplash.com/photo-1556910103-1c02745a872e?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1558005530-fa25d3fa9e10?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1534398079543-7ae6d016b86a?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1541123356219-284ebe98ae3b?auto=format&fit=crop&w=800&q=80",
];

export default function Gallery() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 70, damping: 15 }
    }
  };

  return (
    <section className="py-24 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#F97316] bg-[#FFF7ED] border border-[#FDBA74] px-4 py-1.5 rounded-full shadow-sm mb-4">
            Our Showroom
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0A2540]">
            Experience Premium Quality
          </h2>
          <p className="mt-4 text-[#4B5563] max-w-2xl mx-auto text-lg">
            Take a glimpse into our state-of-the-art facility featuring modern architectural hardware, smart locks, and modular kitchens.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 group"
        >
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              className="relative overflow-hidden rounded-2xl break-inside-avoid mb-6 shadow-[0_8px_30px_rgb(10,37,64,0.08)] cursor-pointer"
            >
              {/* Dimming effect on siblings: when group is hovered, everything dims except the hovered item */}
              <div className="absolute inset-0 bg-[#0A2540]/0 group-hover:bg-[#0A2540]/30 transition-colors duration-500 z-10 hover:!bg-transparent" />
              
              <motion.img
                src={src}
                alt={`Showroom image ${idx + 1}`}
                className="w-full h-auto object-cover transform transition-transform duration-700 ease-out"
                whileHover={{ scale: 1.05 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
