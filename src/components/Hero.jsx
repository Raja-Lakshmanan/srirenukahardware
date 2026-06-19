import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, MessageSquare, ShieldCheck, Key, Settings, ChefHat } from 'lucide-react';

import heroBg from '../assets/hero_bg.png';
import carousel1 from '../assets/hero_carousel_1.png';
import carousel2 from '../assets/hero_carousel_2.png';

const CAROUSEL_IMAGES = [heroBg, carousel1, carousel2];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroRef = useRef(null);

  // Cycle slideshow slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CAROUSEL_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  // Scroll transforms for cinematic parallax offsets
  const textY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const sliderScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 90, damping: 16 } 
    }
  };

  return (
    <section 
      ref={heroRef}
      id="home" 
      className="relative pt-28 lg:pt-36 pb-20 lg:pb-28 overflow-hidden min-h-screen flex items-center bg-[#0A2540]"
    >
      {/* Immersive fading background carousel */}
      <motion.div 
        style={{ scale: sliderScale }}
        className="absolute inset-0 w-full h-full z-0 overflow-hidden"
      >
        <AnimatePresence initial={false}>
          <motion.img
            key={currentSlide}
            src={CAROUSEL_IMAGES[currentSlide]}
            alt="Hardware Showroom Slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>
        
        {/* Dark-to-transparent gradient mask overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A2540]/80 via-[#0A2540]/50 to-transparent z-10 pointer-events-none" />
      </motion.div>

      {/* Floating 3D geometries */}
      <div className="absolute inset-0 pointer-events-none z-15 hidden sm:block">
        <div className="absolute top-1/4 right-[35%] w-8 h-8 rounded-full border-2 border-white/10 animate-float-slow" />
        <div className="absolute bottom-1/4 left-20 w-6 h-6 border-2 border-white/10 rotate-45 animate-float-medium" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="max-w-3xl text-center md:text-left">
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            style={{ y: textY, opacity: textOpacity }}
            className="space-y-6"
          >
            {/* Trust Badge */}
            <motion.div 
              variants={itemVariants}
              className="inline-flex items-center space-x-2 bg-[#F97316]/15 border border-[#F97316]/30 px-4 py-2 rounded-full text-[#FDBA74] shadow-sm"
            >
              <ShieldCheck className="h-5 w-5 text-[#F97316] shrink-0" />
              <span className="text-xs sm:text-sm font-extrabold tracking-wider uppercase">
                18+ Years Legacy
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              variants={itemVariants}
              className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-none"
            >
              Sri Renuka Hardware
            </motion.h1>

            {/* Subheadline */}
            <motion.p 
              variants={itemVariants}
              className="text-lg sm:text-xl font-bold text-[#F97316] tracking-wide"
            >
              Engineering Transparency. Perfecting Motion.
            </motion.p>

            {/* Additional Text */}
            <motion.p 
              variants={itemVariants}
              className="text-sm sm:text-base text-gray-300 max-w-xl leading-relaxed font-normal"
            >
              Discover elite architectural glass systems, smart biometric security locks, and custom hardware. We are Madurai's premier studio, partnering with our sister plywood supplier.
            </motion.p>

            {/* Core Offerings Icons Bar */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-2 text-xs font-bold text-gray-200"
            >
              <div className="flex items-center space-x-1.5 bg-white/5 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-white/10 shadow-sm">
                <Key className="h-4.5 w-4.5 text-[#F97316]" />
                <span>Biometric Locks</span>
              </div>
              <div className="flex items-center space-x-1.5 bg-white/5 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-white/10 shadow-sm">
                <ChefHat className="h-4.5 w-4.5 text-[#F97316]" />
                <span>Smart Glass Systems</span>
              </div>
              <div className="flex items-center space-x-1.5 bg-white/5 backdrop-blur-sm px-3.5 py-2 rounded-xl border border-white/10 shadow-sm">
                <Settings className="h-4.5 w-4.5 text-[#F97316]" />
                <span>Architectural Hardware</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4"
            >
              <motion.a
                href="#products"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-[#F97316] text-white font-extrabold rounded-xl hover:bg-[#EA580C] transition-colors duration-300 shadow-lg shadow-[#F97316]/20 cursor-pointer"
              >
                <span>View Products</span>
                <ArrowRight className="h-5 w-5 ml-2 stroke-[2.5]" />
              </motion.a>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-extrabold rounded-xl border border-white/20 backdrop-blur-sm transition-all duration-300"
              >
                <MessageSquare className="h-5 w-5 mr-2 text-gray-300" />
                <span>Contact Us</span>
              </motion.a>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
