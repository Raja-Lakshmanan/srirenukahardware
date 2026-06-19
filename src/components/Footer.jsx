import { useEffect, useState } from 'react';
import { ArrowUp, Facebook, Instagram, Phone, ShieldCheck } from 'lucide-react';

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A2540] text-gray-300 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Logo & Intro Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <a href="#home" className="flex items-center space-x-3 text-white group">
              <div className="bg-[#F97316] p-2.5 rounded-lg text-white transition-transform duration-300 group-hover:scale-105 shadow-md shadow-[#F97316]/20">
                <ShieldCheck className="h-6 w-6 stroke-[2.5]" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-[#F97316] transition-colors">
                  ArchiFrost Labs
                </span>
                <span className="text-xs text-gray-400 font-medium">
                  அர்ச்சிஃப்ராஸ்ட் லேப்ஸ்
                </span>
              </div>
            </a>
            
            <p className="text-sm leading-relaxed text-gray-400">
              Certified distributors of premium partition glass systems, floor springs, patch connectors, luxury sliding systems, and biometric security locks. Serving corporate and residential clients for 18 years.
            </p>
            
            {/* Social media icons */}
            <div className="flex space-x-3 pt-2">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#F97316] hover:text-white hover:border-[#F97316] transition-all duration-300 shadow-sm"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-[#F97316] hover:text-white hover:border-[#F97316] transition-all duration-300 shadow-sm"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="https://wa.me/919003344556" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-emerald-600 hover:text-white hover:border-emerald-500 transition-all duration-300 shadow-sm"
                aria-label="WhatsApp"
              >
                <Phone className="h-5 w-5 rotate-90" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Quick Navigation</h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Home', href: '#home' },
                { name: 'Product Categories', href: '#products' },
                { name: 'Trusted Brands', href: '#brands' },
                { name: 'About Us', href: '#about' },
                { name: 'Contact Store', href: '#contact' },
              ].map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={link.href} 
                    className="hover:text-[#F97316] transition-colors duration-300 flex items-center"
                  >
                    <span className="mr-1.5 font-bold text-[#F97316]">·</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sister Company / Info Column */}
          <div className="lg:col-span-4 space-y-5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Our Partnership</h4>
            <p className="text-sm leading-relaxed text-gray-400">
              We operate in close collaboration with our sister concern,{' '}
              <strong className="text-white">Jai Sri Renuka Plywoods</strong> in Madurai, to supply top-shelf plywoods and solid wood doors to frame our glass panels.
            </p>
            <div className="border border-white/10 p-4 rounded-2xl bg-white/5">
              <span className="text-xs block font-bold text-gray-500 uppercase">Proprietor</span>
              <span className="text-sm font-bold text-white block mt-0.5">BNI P. Gopinath B.Sc.</span>
              <span className="text-[11px] text-gray-400 block">Madurai, Tamil Nadu</span>
            </div>
          </div>

        </div>

        {/* Copyright divider */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} ArchiFrost Labs. All rights reserved.</p>
          <p>
            Designed with excellence · Partnered with <span className="text-white font-semibold">Jai Sri Renuka Plywoods</span>
          </p>
        </div>

      </div>

      {/* Floating Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-22 p-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-bold shadow-lg transition-all duration-300 transform hover:-translate-y-1 z-40 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5 stroke-[2.5]" />
      </button>
    </footer>
  );
}
