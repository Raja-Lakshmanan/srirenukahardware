import { Calendar, Users, Award, BadgeCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import Counter from './Counter';

export default function AboutUs() {
  const stats = [
    {
      icon: Calendar,
      value: '18+',
      label: 'Years Legacy',
      desc: 'Crafting bespoke glass & smart fittings in Madurai since 2008.'
    },
    {
      icon: Users,
      value: '10k+',
      label: 'Projects Completed',
      desc: 'Supplying corporate facades, modern villas, and luxury spaces.'
    },
    {
      icon: Award,
      value: '50+',
      label: 'Premium Brand Partners',
      desc: 'Distributing certified global and national components.'
    },
    {
      icon: BadgeCheck,
      value: '100%',
      label: 'Precision Engineered',
      desc: 'Tested rigorously for smooth motion and optical clarity.'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 90, damping: 15 } 
    }
  };

  return (
    <section id="about" className="py-24 bg-transparent relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-gray-200/50 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-20">
          
          {/* Left Column: Image with Reveal Mask */}
          <div className="lg:col-span-5 relative">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
              {/* Base image */}
              <motion.img 
                initial={{ scale: 1.2 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                viewport={{ once: true }}
                src="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=800&q=80" 
                alt="ArchiFrost Legacy" 
                className="w-full h-full object-cover"
              />
              {/* Animated reveal mask */}
              <motion.div 
                initial={{ y: "0%" }}
                whileInView={{ y: "-100%" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
                className="absolute inset-0 bg-[#0A2540] z-10"
              />
              {/* Secondary decorative mask (Orange accent) */}
              <motion.div 
                initial={{ y: "0%" }}
                whileInView={{ y: "-100%" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 bg-[#F97316] z-20"
              />
            </div>
          </div>

          {/* Right Column: Text & Legacy Information */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ type: 'spring', stiffness: 70, damping: 16, delay: 0.4 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Pill-shaped Legacy Badge */}
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#F97316] bg-[#FFF7ED] border border-[#FDBA74] px-4 py-1.5 rounded-full shadow-sm">
              Our Legacy
            </span>
            
            {/* Stacked Headline */}
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-[#0A2540]">
              ArchiFrost Labs <br />
              <span className="text-[#F97316] font-bold block mt-1">18 Years of Excellence</span>
            </h2>

            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Based in the historic temple city of Madurai, **ArchiFrost Labs** (அர்ச்சிஃப்ராஸ்ட் லேப்ஸ்) has been a symbol of quality, reliability, and trust for the past 18 years. We specialize in engineering premium glass systems, sliding assemblies, and smart biometric locks.
            </p>

            {/* Sister Company Call-out Card */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-[#FFFFFF]/90 backdrop-blur-md shadow-sm border border-gray-200/50 p-5 rounded-2xl border-l-4 border-l-[#F97316] text-left max-w-xl mx-auto lg:mx-0"
            >
              <div className="flex items-start">
                <div className="bg-[#FFF7ED] border border-[#FDBA74] p-2.5 rounded-lg text-[#F97316] mr-4 mt-0.5">
                  <Award className="h-5 w-5 text-[#F97316]" />
                </div>
                <div>
                  <h4 className="font-extrabold text-[#0A2540] text-base">Material Partner</h4>
                  <p className="text-sm text-[#4B5563] mt-1 leading-relaxed">
                    We work hand-in-hand with our reputed sister concern,{' '}
                    <strong className="text-[#0A2540] font-bold">Jai Sri Renuka Plywoods</strong>, a household name in Madurai for quality plywoods, veneers, and solid core wood doors to structure our partitions.
                  </p>
                </div>
              </div>
            </motion.div>

            <p className="text-sm text-[#6B7280] italic pt-2">
              * Visit our physical showroom at West Masi Street to experience our interactive touch-and-feel displays for digital locks and soft-closing kitchen runners.
            </p>
          </motion.div>
        </div>

        {/* Bottom Row: Stats Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={index} 
                variants={itemVariants}
                whileHover={{ y: -4, borderColor: 'rgba(249, 115, 22, 0.4)' }}
                className="bg-[#FFFFFF]/90 backdrop-blur-md border border-gray-200/50 rounded-2xl shadow-sm p-6 transition-all duration-300 group"
              >
                <div className="p-3 bg-[#F3F4F6] text-[#F97316] rounded-2xl w-fit group-hover:bg-[#F97316] group-hover:text-white transition-all duration-300 mb-5 border border-gray-200 shadow-sm">
                  <Icon className="h-6 w-6" />
                </div>
                {/* Dynamic Counting Stats */}
                <div className="text-3xl sm:text-4xl font-extrabold text-[#0A2540] mb-1.5 group-hover:text-[#F97316] transition-colors duration-300">
                  <Counter value={stat.value} />
                </div>
                <div className="font-extrabold text-[#0A2540] text-sm mb-1">
                  {stat.label}
                </div>
                <p className="text-xs text-[#6B7280] leading-relaxed">
                  {stat.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
