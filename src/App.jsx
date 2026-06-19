import { useState, lazy, Suspense } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Gallery from './components/Gallery';
import Products from './components/Products';
import Brands from './components/Brands';
import SisterConcern from './components/SisterConcern';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingContacts from './components/FloatingContacts';

// Lazy-load the heavy 3D scene for faster initial paint
const Scene = lazy(() => import('./components/Scene'));

function App() {
  const [inquiryCategory, setInquiryCategory] = useState('');

  // Framer Motion Scroll Progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Pre-fill the contact inquiry form category and trigger scroll to contact section
  const handleInquire = (categoryName) => {
    setInquiryCategory(categoryName);
    
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      
      // Focus the name input field in the contact form
      setTimeout(() => {
        const nameInput = document.getElementById('name');
        if (nameInput) {
          nameInput.focus();
        }
      }, 800);
    }
  };

  return (
    <div className="relative min-h-screen text-[#1F2937] overflow-x-hidden">

      {/* Ambient Layer 1: Slow-Drifting Organic Blobs */}
      <div className="fixed inset-0 -z-20 overflow-hidden bg-[#F3F4F6]">
        <div className="absolute top-[10%] left-[10%] w-[50vw] h-[50vw] max-w-[800px] max-h-[800px] rounded-full bg-[#0A2540]/4 blur-[120px] animate-float-blob" />
        <div className="absolute bottom-[10%] right-[10%] w-[60vw] h-[60vw] max-w-[1000px] max-h-[1000px] rounded-full bg-[#F97316]/3 blur-[120px] animate-float-blob-reverse" />
        <div className="absolute top-[40%] left-[30%] w-[40vw] h-[40vw] max-w-[600px] max-h-[600px] rounded-full bg-gray-400/5 blur-[120px] animate-float-blob" style={{ animationDelay: '-10s' }} />
      </div>

      {/* Immersive 3D Ambient Background Canvas (fixed behind everything) */}
      <Suspense fallback={null}>
        <Scene />
      </Suspense>

      {/* Scroll Progress Bar at the top */}
      <motion.div 
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#F97316] to-[#EA580C] origin-left z-50 shadow-sm"
      />

      {/* Sticky Header Navigation */}
      <Navbar />
      
      {/* Main Sections */}
      <main className="relative z-10">
        {/* Automatic fading image background slider */}
        <Hero />
        
        {/* Legacy & History Section */}
        <AboutUs />
        
        {/* Dynamic Masonry Gallery */}
        <Gallery />
        
        {/* Interactive 3D Product Catalog Grid */}
        <Products onInquire={handleInquire} />
        
        {/* Infinite Scrolling Brands Section */}
        <Brands />

        {/* Sister Plywood Concern Banner Section */}
        <SisterConcern />
        
        {/* Address Timings & Inquiry Form */}
        <Contact prefilledCategory={inquiryCategory} />
      </main>
      
      {/* Footer Navigation & Social Links */}
      <Footer />

      {/* Fixed quick contacts vertical stack (WhatsApp, Instagram, Gmail) */}
      <FloatingContacts />
    </div>
  );
}

export default App;
