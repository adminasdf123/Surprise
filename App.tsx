
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Stars, Sparkles, ChevronDown } from 'lucide-react';
import FloralBackground from './components/FloralBackground';
import PhotoSection from './components/PhotoSection';
import { SlideContent, ProposalStep } from './types';

// --- IMAGE SOURCES SECTION ---
// Replace the placeholder text inside quotes with your actual image links.
const PHOTOS: SlideContent[] = [
  {
    id: 1,
    imageUrl: "https://raw.githubusercontent.com/fostermartin/img-host/main/cemira1.jpg", // img 1
    title: "Elegance",
    description: "The way you carry yourself with such effortless grace... it's like a masterpiece in motion. Simply mesmerizing, Cemira.",
    bgClass: ""
  },
  {
    id: 2,
    imageUrl: "https://raw.githubusercontent.com/fostermartin/img-host/main/cemira2.jpg", // img 2
    title: "Radiance",
    description: "Your smile doesn't just brighten a room, it warms the soul. You are the celebration itself.",
    bgClass: ""
  },
  {
    id: 3,
    imageUrl: "https://raw.githubusercontent.com/fostermartin/img-host/main/cemira3.jpg", // img 3
    title: "Vibrance",
    description: "There is an energy in your presence that makes every moment feel more alive. You are pure magic.",
    bgClass: ""
  },
  {
    id: 4,
    imageUrl: "https://raw.githubusercontent.com/fostermartin/img-host/main/cemira4.jpg", // img 4
    title: "Nature",
    description: "Amongst the beauty of the world, you stand out as the most rare and precious creation.",
    bgClass: ""
  },
  {
    id: 5,
    imageUrl: "https://raw.githubusercontent.com/fostermartin/img-host/main/cemira5.jpg", // img 5
    title: "Grace",
    description: "Your kindness and depth of heart are what I admire most. You are truly one of a kind.",
    bgClass: ""
  }
];

const App: React.FC = () => {
  const [step, setStep] = useState<ProposalStep>(ProposalStep.STORY);
  const [noCount, setNoCount] = useState(0);
  const [isSecretRevealed, setIsSecretRevealed] = useState(false);

  const noPhrases = [
    "No",
    "Are you sure?",
    "Think again, Cemira...",
    "Wait, really?",
    "Give it another thought?",
    "But we'd be so good together!",
    "Is that your final answer?",
    "You're breaking my heart! 💔",
    "Please say yes? 🥺",
    "I'll be very sad...",
    "Just one yes?",
    "Pretty please?",
    "Okay, I'll ask again...",
    "Still no?",
    "Cemira, please? ❤️"
  ];

  const handleNoClick = () => {
    setNoCount(prev => (prev + 1) % noPhrases.length);
  };

  return (
    <div className="relative bg-black">
      <FloralBackground />

      {/* Hero Section */}
      <section className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#2a0a0a_0%,_#000_100%)] opacity-80"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-center z-10 px-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1.2 }}
          >
            <Sparkles className="w-8 h-8 text-amber-200 mx-auto mb-4 opacity-40" />
            <h1 className="text-5xl md:text-8xl font-cinzel font-black text-gold-shimmer mb-4 leading-none tracking-widest uppercase">
              Cemira
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            <h2 className="text-xl md:text-3xl font-serif text-rose-300 font-light mb-6 italic tracking-wide">
              Happy 20th Birthday
            </h2>
            <p className="text-[10px] md:text-xs font-light text-slate-500 max-w-xl mx-auto tracking-[0.6em] uppercase mb-12">
              A Journey of Twenty Beautiful Years
            </p>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 opacity-50"
          >
            <span className="text-gold/30 text-[9px] tracking-[0.3em] uppercase">Scroll Down</span>
            <ChevronDown className="w-5 h-5 text-gold/40" />
          </motion.div>
        </motion.div>
      </section>

      {/* Story Sections */}
      <div className="relative z-10">
        {PHOTOS.map((photo) => (
          <PhotoSection 
            key={photo.id}
            imageUrl={photo.imageUrl}
            title={photo.title}
            description={photo.description}
          />
        ))}
      </div>

      {/* Proposal Block */}
      <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-black relative">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-[#1a0505]"></div>
        
        <AnimatePresence mode="wait">
          {!isSecretRevealed ? (
            <motion.div 
              key="reveal-button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center z-10 space-y-10"
            >
              <h3 className="text-2xl md:text-4xl font-cinzel text-gold italic opacity-80">I've been keeping a secret...</h3>
              <button 
                onClick={() => setIsSecretRevealed(true)}
                className="group relative px-10 py-4 bg-transparent overflow-hidden rounded-full font-bold text-base tracking-[0.2em] transition-all hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#6b0f1a] to-[#d4af37] opacity-80 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative z-10 flex items-center gap-3 text-white uppercase">
                  <Stars className="w-4 h-4" /> Reveal Secret
                </span>
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="proposal-content"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="max-w-5xl text-center space-y-10 z-10 p-10 md:p-14 glass-card rounded-[3rem] border border-gold/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
            >
              <div className="space-y-6">
                <motion.h2 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-3xl md:text-5xl font-cinzel text-gold-shimmer font-bold"
                >
                  Dear Cemira,
                </motion.h2>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="text-base md:text-lg text-slate-200 font-light leading-relaxed font-serif italic px-2 md:px-12"
                >
                  "I have always liked you more than just a friend. To me, you are the calm in every storm and the joy in every moment. On your 20th birthday, I finally found the courage to tell you that my world is more beautiful simply because you are in it."
                </motion.p>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.8, duration: 1 }}
                  className="pt-6 flex flex-col items-center gap-3"
                >
                  <p className="text-xl md:text-3xl font-serif text-gold-shimmer italic font-medium leading-relaxed max-w-2xl tracking-wide">
                    Can we spend our remaining life together with good memories?
                  </p>
                  <div className="w-10 h-[1px] bg-gold/20"></div>
                </motion.div>
              </div>

              {step === ProposalStep.SUCCESS ? (
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="py-8 bg-white/5 rounded-[2rem] border border-rose-500/10"
                >
                  <div className="flex justify-center gap-6 mb-6">
                    <Heart className="w-8 h-8 text-rose-500 fill-rose-500 animate-pulse" />
                    <Heart className="w-10 h-10 text-rose-600 fill-rose-600 animate-bounce" />
                    <Heart className="w-8 h-8 text-rose-500 fill-rose-500 animate-pulse" />
                  </div>
                  <h4 className="text-4xl md:text-5xl font-serif italic text-gold-shimmer">She said YES! ❤️</h4>
                  <p className="mt-4 text-sm text-slate-500 tracking-[0.4em] uppercase font-light">- Forever Yours, Jeevaa -</p>
                </motion.div>
              ) : (
                <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-2">
                  <motion.button 
                    whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(212,175,55,0.2)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setStep(ProposalStep.SUCCESS)}
                    className="px-10 py-3.5 bg-gradient-to-r from-rose-700 to-amber-600 text-white rounded-[1rem] font-bold text-lg shadow-2xl transition-all flex items-center gap-2 min-w-[140px] justify-center"
                  >
                    YES <Heart className="w-4 h-4 fill-white" />
                  </motion.button>

                  <motion.button 
                    onClick={handleNoClick}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-3.5 border border-slate-800 text-slate-400 rounded-[1rem] font-semibold text-base hover:bg-white/5 hover:text-white transition-all min-w-[160px] max-w-[300px]"
                  >
                    {noPhrases[noCount]}
                  </motion.button>
                </div>
              )}
              
              <div className="mt-4 text-gold/10 text-[7px] tracking-[1em] uppercase font-bold">
                Jeevaa & Cemira
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <footer className="h-[12vh] bg-[#1a0505] flex flex-col items-center justify-center border-t border-white/5">
        <div className="text-slate-800 text-[9px] tracking-[1.2em] uppercase italic">
          Designed with love by Jeevaa
        </div>
      </footer>
    </div>
  );
};

export default App;
