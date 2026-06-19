import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact({ prefilledCategory }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'General Inquiry',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Sync prefilled product category selection using render-phase state adjustment
  const [prevCategory, setPrevCategory] = useState(prefilledCategory);
  if (prefilledCategory !== prevCategory) {
    setPrevCategory(prefilledCategory);
    if (prefilledCategory) {
      setFormData(prev => ({ ...prev, category: prefilledCategory }));
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        category: 'General Inquiry',
        message: ''
      });
      
      setTimeout(() => setSubmitted(false), 5000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-[#F3F4F6] relative overflow-hidden">
      {/* Decorative gradient overlay */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gray-300/40 rounded-full blur-3xl pointer-events-none translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ type: 'spring', stiffness: 80, damping: 15 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#F97316] bg-[#FFF7ED] border border-[#FDBA74] px-4 py-1.5 rounded-full inline-block mb-3 shadow-sm">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#1F2937] tracking-tight mb-4">
            We are Here to Help
          </h2>
          <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
            Need pricing details, custom glass specifications, or smart lock consultations? Write to us or call our studio directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Information Cards */}
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ type: 'spring', stiffness: 70, damping: 15 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            
            {/* Main Info Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.03)] space-y-6 flex-grow flex flex-col justify-center">
              
              {/* Owner Detail */}
              <div className="border-b border-gray-100 pb-5">
                <span className="text-xs uppercase tracking-wider text-[#9CA3AF] font-bold">Proprietor</span>
                <h3 className="text-xl font-bold text-[#1F2937] flex items-center mt-1">
                  <User className="h-5 w-5 text-[#F97316] mr-2 animate-pulse" />
                  BNI P. Gopinath B.Sc.
                </h3>
              </div>

              {/* Contact Details List */}
              <div className="space-y-4">
                
                {/* Mobile Call Dial */}
                <motion.a 
                  href="tel:9003344556" 
                  whileHover={{ scale: 1.01, x: 4 }}
                  className="flex items-start group p-2 hover:bg-gray-50 rounded-2xl transition-colors duration-300"
                >
                  <div className="p-3 bg-[#F3F4F6] border border-gray-200 group-hover:bg-[#F97316] group-hover:text-white rounded-xl text-[#F97316] mr-4 transition-all duration-300 shadow-sm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#9CA3AF] font-bold block uppercase tracking-wide">Mobile (WhatsApp)</span>
                    <span className="text-base font-extrabold text-[#1F2937] group-hover:text-[#F97316] transition-colors">90033 44556</span>
                  </div>
                </motion.a>

                {/* Landline Call Dial */}
                <motion.a 
                  href="tel:04524378880" 
                  whileHover={{ scale: 1.01, x: 4 }}
                  className="flex items-start group p-2 hover:bg-gray-50 rounded-2xl transition-colors duration-300"
                >
                  <div className="p-3 bg-[#F3F4F6] border border-gray-200 group-hover:bg-[#F97316] group-hover:text-white rounded-xl text-[#F97316] mr-4 transition-all duration-300 shadow-sm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#9CA3AF] font-bold block uppercase tracking-wide">Landline Phone</span>
                    <span className="text-base font-extrabold text-[#1F2937] group-hover:text-[#F97316] transition-colors">0452 - 4378880</span>
                  </div>
                </motion.a>

                {/* Email Link */}
                <motion.a 
                  href="mailto:srirenukahardware@gmail.com" 
                  whileHover={{ scale: 1.01, x: 4 }}
                  className="flex items-start group p-2 hover:bg-gray-50 rounded-2xl transition-colors duration-300"
                >
                  <div className="p-3 bg-[#F3F4F6] border border-gray-200 group-hover:bg-[#F97316] group-hover:text-white rounded-xl text-[#F97316] mr-4 transition-all duration-300 shadow-sm">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] text-[#9CA3AF] font-bold block uppercase tracking-wide">Email Address</span>
                    <span className="text-base font-extrabold text-[#1F2937] group-hover:text-[#F97316] transition-colors break-all">srirenukahardware@gmail.com</span>
                  </div>
                </motion.a>

                {/* Address Link */}
                <div className="flex items-start p-2 rounded-2xl">
                  <div className="p-3 bg-[#F3F4F6] border border-gray-200 rounded-xl text-[#F97316] mr-4 shadow-sm">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#9CA3AF] font-bold block uppercase tracking-wide">Studio Address</span>
                    <address className="text-sm font-semibold text-[#4B5563] not-italic leading-relaxed">
                      78, South Masi Street,<br />
                      Madurai - 625001, Tamil Nadu.
                    </address>
                  </div>
                </div>

                {/* Showroom Hours */}
                <div className="flex items-start p-2 rounded-2xl border-t border-gray-100 pt-4">
                  <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-[#6B7280] mr-4 shadow-sm">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#9CA3AF] font-bold block uppercase tracking-wide">Showroom Hours</span>
                    <span className="text-sm font-bold text-[#1F2937] block">Mon - Sat: 9:30 AM - 8:30 PM</span>
                    <span className="text-xs text-rose-600 font-medium mt-0.5 block">Sunday: Holiday</span>
                  </div>
                </div>

              </div>
            </div>
            
          </motion.div>

          {/* Interactive Inquiry Form */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ type: 'spring', stiffness: 70, damping: 15 }}
            className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-[0_8px_30px_rgb(0,0,0,0.03)] flex flex-col justify-between"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <h3 className="text-xl sm:text-2xl font-bold text-[#1F2937] border-b border-gray-100 pb-4">
                Send Product Inquiry
              </h3>
              
              {submitted && (
                <div className="flex items-center space-x-3 bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                  <span className="text-sm font-semibold">Thank you! Your inquiry was sent successfully. We will call you back shortly.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-[10px] font-extrabold uppercase tracking-widest text-[#9CA3AF] mb-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#F3F4F6] border border-gray-200 text-[#1F2937] rounded-xl text-sm focus:outline-none focus:border-[#F97316] focus:bg-white focus:ring-2 focus:ring-[#F97316]/10 transition-all duration-300"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-[10px] font-extrabold uppercase tracking-widest text-[#9CA3AF] mb-1">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#F3F4F6] border border-gray-200 text-[#1F2937] rounded-xl text-sm focus:outline-none focus:border-[#F97316] focus:bg-white focus:ring-2 focus:ring-[#F97316]/10 transition-all duration-300"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-[10px] font-extrabold uppercase tracking-widest text-[#9CA3AF] mb-1">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F3F4F6] border border-gray-200 text-[#1F2937] rounded-xl text-sm focus:outline-none focus:border-[#F97316] focus:bg-white focus:ring-2 focus:ring-[#F97316]/10 transition-all duration-300"
                />
              </div>

              {/* Subject Category Select */}
              <div>
                <label htmlFor="category" className="block text-[10px] font-extrabold uppercase tracking-widest text-[#9CA3AF] mb-1">Hardware Category of Interest</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F3F4F6] border border-gray-200 text-[#4B5563] rounded-xl text-sm focus:outline-none focus:border-[#F97316] focus:bg-white focus:ring-2 focus:ring-[#F97316]/10 transition-all duration-300 cursor-pointer"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Smart Biometric Locks">Smart Biometric Locks</option>
                  <option value="Pivot & Glass Fittings">Pivot & Glass Fittings</option>
                  <option value="Entrance & Bedroom Doors">Entrance & Bedroom Doors Fittings</option>
                  <option value="Sliding Systems & Partitioning">Sliding Systems & Partitioning</option>
                  <option value="Shower Enclosures & Bath Fittings">Shower Enclosures & Bath Fittings</option>
                  <option value="High-End Kitchen Hardware">High-End Kitchen Hardware</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-[10px] font-extrabold uppercase tracking-widest text-[#9CA3AF] mb-1">Your Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="4"
                  placeholder="Specify sizes, glass thicknesses, layouts, or quantities needed..."
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F3F4F6] border border-gray-200 text-[#1F2937] rounded-xl text-sm focus:outline-none focus:border-[#F97316] focus:bg-white focus:ring-2 focus:ring-[#F97316]/10 transition-all duration-300 resize-none"
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full inline-flex items-center justify-center px-6 py-4 bg-[#F97316] text-white hover:bg-[#EA580C] font-extrabold rounded-xl transition-all duration-300 shadow-md shadow-[#F97316]/10 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2" />
                    Sending Inquiry...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Submit Inquiry
                  </>
                )}
              </motion.button>

            </form>
          </motion.div>

        </div>

        {/* Google Map Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mt-12 overflow-hidden bg-white border border-gray-200 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] h-96 relative"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3930.123285743452!2d78.11320397503023!3d9.923640290178495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c58611111111%3A0x1111111111111111!2sSambandha%20Moorthy%20Lane%2C%20West%20Masi%20Street%2C%20Madurai!5e0!3m2!1sen!2sin!4v1718712345678!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Sri Renuka Hardware Location Map"
            className="w-full h-full opacity-90 hover:opacity-100 transition-opacity"
          />
        </motion.div>

      </div>
    </section>
  );
}
