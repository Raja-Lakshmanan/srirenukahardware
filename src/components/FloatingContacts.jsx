import { motion } from 'framer-motion';
import { Mail, Instagram, MessageCircle } from 'lucide-react';

export default function FloatingContacts() {
  const contacts = [
    {
      id: 'whatsapp',
      name: 'WhatsApp Us',
      icon: MessageCircle,
      href: 'https://wa.me/919003344556',
      bgColor: 'bg-[#25D366]',
      hoverColor: 'hover:bg-[#20ba59]',
      shadowColor: 'shadow-[#25D366]/20'
    },
    {
      id: 'instagram',
      name: 'Follow Instagram',
      icon: Instagram,
      href: 'https://instagram.com', // Placeholder profile link
      bgColor: 'bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]',
      hoverColor: 'hover:brightness-110',
      shadowColor: 'shadow-[#ee2a7b]/20'
    },
    {
      id: 'gmail',
      name: 'Email Store',
      icon: Mail,
      href: 'mailto:srirenukahardware@gmail.com',
      bgColor: 'bg-[#EA4335]',
      hoverColor: 'hover:bg-[#d93025]',
      shadowColor: 'shadow-[#EA4335]/20'
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3.5 z-40 select-none">
      {contacts.map((contact, idx) => {
        const Icon = contact.icon;
        return (
          <motion.div
            key={contact.id}
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              type: 'spring', 
              stiffness: 260, 
              damping: 20, 
              delay: idx * 0.1 
            }}
            className="relative group"
          >
            {/* Tooltip */}
            <span className="absolute right-14 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[11px] font-bold py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-md">
              {contact.name}
            </span>

            {/* Floating button */}
            <motion.a
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, rotate: 5, y: -4 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center justify-center w-12 h-12 rounded-full text-white shadow-lg ${contact.bgColor} ${contact.hoverColor} ${contact.shadowColor} border border-white/10 transition-all duration-300`}
              aria-label={contact.name}
            >
              <Icon className="h-5.5 w-5.5 stroke-[2]" />
            </motion.a>

          </motion.div>
        );
      })}
    </div>
  );
}
