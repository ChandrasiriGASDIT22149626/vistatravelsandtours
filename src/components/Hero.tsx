import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
export function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-white">

      {/* Background Image with Parallax feel */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2946&auto=format&fit=crop"
          alt="Beautiful Beach Background"
          className="w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]" />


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

          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-500 font-medium tracking-[0.3em] uppercase text-sm md:text-base mb-6 block">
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
          className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold text-navy-900 mb-6 leading-tight">

          Experience The <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600 italic pr-4">
            New Adventure
          </span>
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
          className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto mb-10 font-light leading-relaxed">

          Discover the pearl of the Indian Ocean. From pristine beaches to
          ancient ruins, let us curate your perfect luxury getaway.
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
            className="px-8 py-4 bg-gradient-to-r from-brand-400 via-brand-500 to-brand-600 bg-[length:200%_auto] hover:bg-right text-navy-900 font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,168,83,0.3)] hover:-translate-y-1 w-full sm:w-auto">

            Explore Trips
          </Link>
          <Link
            to="/about"
            className="px-8 py-4 bg-black/5 hover:bg-black/10 backdrop-blur-md border border-black/10 text-navy-900 font-semibold rounded-full transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto">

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

        <span className="text-xs text-gray-500 uppercase tracking-widest">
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
          className="w-8 h-12 rounded-full border border-black/20 flex justify-center p-2 backdrop-blur-md bg-white/30">

          <motion.div className="w-1 h-3 bg-gradient-to-r from-brand-400 to-brand-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>);

}