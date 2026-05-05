import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const backgroundImages = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2946&auto=format&fit=crop",
  "/images/locations/ella.jpg",
  "/images/locations/kitulgala.webp",
  "/images/locations/nuwara-eliya.webp"
];

export function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-white">

      {/* Background Image Slider */}
      <div className="absolute inset-0 z-0 bg-black">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImage}
            src={backgroundImages[currentImage]}
            alt="Beautiful Sri Lanka Background"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.6, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="w-full h-full object-cover absolute inset-0"
          />
        </AnimatePresence>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center mt-20">
        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.2
          }}>

          <p className="text-white/90 font-playfair text-lg md:text-xl italic drop-shadow-md max-w-3xl mx-auto mb-4">
            "Turn every mile to a memory - explore paradise with Vista - the partner who makes it unforgettable."
          </p>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 font-medium tracking-[0.3em] uppercase text-sm md:text-base mb-6 block drop-shadow-md">
            Welcome to Sri Lanka
          </span>
        </motion.div>

        <motion.h1
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.4
          }}
          className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold text-white mb-6 leading-tight drop-shadow-lg">

          We are a premier <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 italic pr-4 drop-shadow-md">
            tour operator
          </span>
          <br className="md:hidden" /> in Sri Lanka
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.6
          }}
          className="text-lg md:text-2xl text-white max-w-3xl mx-auto mb-10 font-light leading-relaxed drop-shadow-md">

          Private Tours. Unique Experiences. Timeless Memories.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.8
          }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4">

          <Link
            to="/packages"
            className="px-8 py-4 bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600 bg-[length:200%_auto] hover:bg-right text-navy-900 font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,168,83,0.5)] hover:-translate-y-1 w-full sm:w-auto">

            Explore Trips
          </Link>
          <Link
            to="/about"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold rounded-full transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto">

            About Us
          </Link>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          duration: 1,
          delay: 1.5
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">

        <span className="text-xs text-white/80 uppercase tracking-widest drop-shadow-md">
          Scroll
        </span>
        <motion.div
          animate={{
            y: [0, 10, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="w-8 h-12 rounded-full border border-white/30 flex justify-center p-2 backdrop-blur-md bg-white/10">

          <motion.div className="w-1 h-3 bg-gradient-to-r from-brand-400 to-brand-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}