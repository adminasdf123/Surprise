
import React from 'react';
import { motion } from 'framer-motion';

interface PhotoSectionProps {
  imageUrl: string;
  title: string;
  description: string;
}

const PhotoSection: React.FC<PhotoSectionProps> = ({ imageUrl, title, description }) => {
  return (
    <section className="min-h-screen w-full flex items-center justify-center relative py-24 px-6 md:px-12 bg-black overflow-hidden">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          className="relative group rounded-[2.5rem] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.8)] border border-white/5"
        >
          <motion.img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-[65vh] md:h-[75vh] object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 1.5 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>
        </motion.div>
        
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-cinzel text-gold-shimmer font-bold leading-tight mb-4">
              {title}
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#d4af37] to-transparent"></div>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-slate-300 font-light leading-relaxed italic font-serif"
          >
            "{description}"
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default PhotoSection;
