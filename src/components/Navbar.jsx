import { useState, useEffect } from 'react';
import { PhoneCall, Menu, X, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activePath, setActivePath] = useState('#home');
  const [hoveredPath, setHoveredPath] = useState(null);

  const { scrollY } = useScroll();

  // Scroll listener to toggle transparent background vs solid navy header
  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (latest > 20) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Products', href: '#products' },
    { name: 'Brands', href: '#brands' },
    { name: 'About Us', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  // Scroll-Spying Intersection Observer to auto-update active navigation path
  useEffect(() => {
    const sections = ['home', 'products', 'brands', 'about', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActivePath(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleLinkClick = (href) => {
    setActivePath(href);
    setIsOpen(false);
  };

  // Determine current path indicator position and matching highlight color
  const currentIndicatorPath = hoveredPath || activePath;
  const indicatorColor = hoveredPath ? 'bg-[#FDBA74]' : 'bg-[#F97316]';

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 100, damping: 18 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#0A2540] shadow-lg shadow-[#0A2540]/20 py-3' 
          : 'bg-[#0A2540]/90 backdrop-blur-md py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Section */}
          <a href="#home" onClick={() => handleLinkClick('#home')} className="flex items-center space-x-3 group select-none">
            <motion.div 
              whileHover={{ rotate: 8 }}
              className="bg-[#F97316] p-2.5 rounded-2xl text-white shadow-md shadow-[#F97316]/20 group-hover:bg-[#EA580C] transition-colors duration-300"
            >
              <ShieldCheck className="h-6 w-6 stroke-[2.5]" />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#F97316] transition-colors duration-300 leading-none">
                Sri Renuka Hardware
              </span>
              <span className="text-xs text-gray-400 font-semibold tracking-wide mt-1 select-none">
                Engineering Transparency
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isIndicatorTarget = link.href === currentIndicatorPath;
              const isHighlightText = activePath === link.href || hoveredPath === link.href;
              const isActiveResting = activePath === link.href && !hoveredPath;
              
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleLinkClick(link.href)}
                  onMouseEnter={() => setHoveredPath(link.href)}
                  onMouseLeave={() => setHoveredPath(null)}
                  className={`relative py-2 text-sm font-bold transition-colors duration-300 select-none ${
                    isHighlightText ? 'text-[#F97316]' : 'text-gray-300'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {isIndicatorTarget && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full ${indicatorColor}`}
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    >
                      {/* Microscopic dot in center of active resting indicator */}
                      {isActiveResting && (
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white shadow-sm" />
                      )}
                    </motion.div>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Call CTA Button */}
          <div className="hidden md:block">
            <motion.a
              href="tel:9003344556"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative overflow-hidden inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold shadow-lg shadow-[#F97316]/20 hover:shadow-[#F97316]/35 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer text-sm"
            >
              <PhoneCall className="h-4.5 w-4.5 mr-2 stroke-[2.5]" />
              <span>90033 44556</span>
            </motion.a>
          </div>

          {/* Mobile menu toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white hover:bg-white/10 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu using AnimatePresence */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
            />

            {/* Sidebar drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className="md:hidden fixed inset-y-0 right-0 max-w-xs w-full bg-white shadow-2xl border-l border-gray-200 z-50 flex flex-col h-full"
            >
              <div className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                  <div className="flex items-center space-x-2">
                    <ShieldCheck className="h-6 w-6 text-[#F97316]" />
                    <div className="flex flex-col">
                      <span className="text-lg font-bold text-[#1F2937] leading-tight">ArchiFrost Labs</span>
                      <span className="text-xs text-[#F97316] font-semibold tracking-wide">Engineering Transparency</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="rounded-md p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col space-y-4 flex-grow">
                  {navLinks.map((link, idx) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.08 }}
                      onClick={() => handleLinkClick(link.href)}
                      className={`text-lg font-bold py-2 border-b border-gray-50 transition-colors ${
                        activePath === link.href ? 'text-[#F97316]' : 'text-[#1F2937] hover:text-[#EA580C]'
                      }`}
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </nav>

                <div className="mt-auto border-t border-gray-100 pt-6">
                  <motion.a
                    href="tel:9003344556"
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center w-full px-5 py-3.5 rounded-xl bg-[#F97316] text-white font-extrabold shadow-lg shadow-[#F97316]/20 text-center"
                  >
                    <PhoneCall className="h-5 w-5 mr-2 stroke-[2.5]" />
                    <span>90033 44556</span>
                  </motion.a>
                  <div className="mt-4 text-center text-xs text-gray-400 font-extrabold uppercase tracking-widest">
                    Engineering Transparency · Perfecting Motion
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
